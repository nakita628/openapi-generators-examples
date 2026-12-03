import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateManagedAccountRequestSchema,
  ListManagedAccountsResponseResponse,
  ManagedAccountResponseResponse,
  UnauthorizedResponseResponse,
  UnprocessableManagedAccountEntityResponse,
} from '../components'

export const managedAccountsHandler = new Hono()
  .get(
    '/managed_accounts',
    describeRoute({
      description:
        'Lists the accounts managed by the current user. Users need to be explictly approved by Telnyx in order to become manager accounts.',
      operationId: 'listManagedAccounts',
      responses: {
        '200': ListManagedAccountsResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
      summary: 'Lists accounts managed by the current user.',
      tags: ['Managed Accounts'],
    }),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[email][contains]': z.string().default('null').exactOptional(),
        'filter[email][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'email'])
          .default('created_at')
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts',
    describeRoute({
      description:
        'Create a new managed account owned by the authenticated user. You need to be explictly approved by Telnyx in order to become a manager account.',
      operationId: 'createManagedAccount',
      responses: {
        '200': ManagedAccountResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableManagedAccountEntityResponse,
      },
      summary: 'Create a new managed account.',
      tags: ['Managed Accounts'],
    }),
    validator('json', CreateManagedAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed_accounts/:id',
    describeRoute({
      description: 'Retrieves the details of a single managed account.',
      operationId: 'retrieveManagedAccount',
      responses: {
        '200': ManagedAccountResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
      },
      summary: 'Retrieve a managed account',
      tags: ['Managed Accounts'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts/:id/actions/disable',
    describeRoute({
      description:
        'Disables a managed account, forbidding it to use Telnyx services, including sending or receiving phone calls and SMS messages. Ongoing phone calls will not be affected. The managed account and its sub-users will still be able to log in via the mission control portal.',
      operationId: 'disableManagedAccount',
      responses: {
        '200': ManagedAccountResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
        '422': UnprocessableManagedAccountEntityResponse,
      },
      summary: 'Disables a managed account',
      tags: ['Managed Accounts'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts/:id/actions/enable',
    describeRoute({
      description: 'Enables a managed account and its sub-users to use Telnyx services.',
      operationId: 'enableManagedAccount',
      responses: {
        '200': ManagedAccountResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
        '422': UnprocessableManagedAccountEntityResponse,
      },
      summary: 'Enables a managed account',
      tags: ['Managed Accounts'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
