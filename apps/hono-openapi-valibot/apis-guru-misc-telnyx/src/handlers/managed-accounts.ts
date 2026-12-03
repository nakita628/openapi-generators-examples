import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[email][contains]': v.optional(v.string(), 'null'),
        'filter[email][eq]': v.optional(v.string(), 'null'),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'email']), 'created_at'),
          v.metadata({ examples: ['email'] }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
