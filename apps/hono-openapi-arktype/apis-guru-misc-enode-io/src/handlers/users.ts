import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .delete(
    '/users/:userId',
    describeRoute({
      description:
        'Deletes a User and all of their data permanently, and invalidates any associated sessions, authorization codes, and access/refresh tokens',
      operationId: 'deleteUsersUserid',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ ClientAccessToken: [] }],
      summary: 'Unlink User',
      tags: ['User Management'],
    }),
    validator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/authorization',
    describeRoute({
      description:
        "Deletes the User's stored vendor authorizations and credentials, invalidates any associated sessions, authorization codes, and access/refresh tokens.\n\nAll other User data is retained, and if the User is sent through the Link User flow in the future their account will be just as they left it.\n\nNo webhook events will be generated for a deauthorized user.",
      operationId: 'deleteUsersUseridAuthorization',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ ClientAccessToken: [] }],
      summary: 'Deauthorize User',
      tags: ['User Management'],
    }),
    validator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/link',
    describeRoute({
      description:
        'Creates an Enode Link session attached to the provided User ID. If this User does not exist, it will be created. The returned `linkState` gives the user short-lived access to Enode Link.',
      operationId: 'postUsersUseridLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'linkState?': 'string' })) } },
          description: 'Successful',
        },
      },
      security: [{ ClientAccessToken: [] }],
      summary: 'Link User',
      tags: ['User Management'],
    }),
    validator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'forceLanguage?': type('string').describe(
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
        ),
        'linkMultiple?': type('boolean').describe(
          'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
        ),
        'userImage?': type('string').describe(
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
        ),
        'userName?': type('string').describe(
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
        ),
        'vendor?': type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe(
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
