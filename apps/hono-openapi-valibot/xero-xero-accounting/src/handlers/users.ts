import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/Users',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getUsers',
      summary: 'Retrieves users',
      responses: {
        '200': {
          description: 'Success - return response of type Users array of all User',
          content: {
            'application/json': {
              schema: resolver(UsersSchema),
              example: {
                Id: '17932a4e-4948-4d50-8672-4ef0e1dd90c5',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553880796393)/',
                Users: [
                  {
                    UserID: '3c37ef1d-cd49-4589-9787-3c418ed8b6ac',
                    EmailAddress: 'test@email.com',
                    FirstName: 'Test',
                    LastName: 'Xero',
                    UpdatedDateUTC: '/Date(1508523261613+0000)/',
                    IsSubscriber: false,
                    OrganisationRole: 'FINANCIALADVISER',
                  },
                  {
                    UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                    EmailAddress: 'api@xero.com',
                    FirstName: 'API ',
                    LastName: 'Team',
                    UpdatedDateUTC: '/Date(1511957179217+0000)/',
                    IsSubscriber: true,
                    OrganisationRole: 'FINANCIALADVISER',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ where: v.string(), order: v.string() }))),
    validator(
      'header',
      v.object({
        'xero-tenant-id': v.string(),
        'if-modified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:UserID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getUser',
      summary: 'Retrieves a specific user',
      responses: {
        '200': {
          description: 'Success - return response of type Users array of specified User',
          content: {
            'application/json': {
              schema: resolver(UsersSchema),
              example: {
                Id: '51250ce8-1b35-4ba4-b404-dc94ff75bd87',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553880796732)/',
                Users: [
                  {
                    UserID: '3c37ef1d-cd49-4589-9787-3c418ed8b6ac',
                    EmailAddress: 'test@email.com',
                    FirstName: 'Test',
                    LastName: 'Xero',
                    UpdatedDateUTC: '/Date(1508523261613+0000)/',
                    IsSubscriber: false,
                    OrganisationRole: 'FINANCIALADVISER',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        UserID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
