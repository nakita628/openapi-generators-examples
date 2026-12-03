import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description:
        'Returns metadata about the authenticated User, including a list of vendors for which the user has provided credentials.',
      operationId: 'getMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'linkedVendors?': type(
                    type({
                      'isValid?': type('boolean').describe(
                        'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                      ),
                      'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: [] }],
      summary: 'Get My User',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/vendors/:vendor',
    describeRoute({
      description:
        "Disconnect a single Vendor from the User's account.\n\nAll stored data about their Vendor account will be deleted, and any vehicles that were provided by that Vendor will disappear from the system.",
      operationId: 'disconnectVendor',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: [] }],
      summary: 'Disconnect Vendor',
      tags: ['Me'],
    }),
    validator(
      'param',
      type({
        vendor: type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe('Vendor ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
