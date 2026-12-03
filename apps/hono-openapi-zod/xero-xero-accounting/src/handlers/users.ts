import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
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
    validator('param', z.object({ UserID: z.uuid() })),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
