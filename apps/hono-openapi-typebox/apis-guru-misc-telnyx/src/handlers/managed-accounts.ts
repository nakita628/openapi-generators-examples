import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateManagedAccountRequestSchema,
  ListManagedAccountsResponseResponse,
  ManagedAccountResponseResponse,
  UnauthorizedResponseResponse,
  UnprocessableManagedAccountEntityResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[email][contains]': Type.Optional(Type.String({ default: 'null' })),
          'filter[email][eq]': Type.Optional(Type.String({ default: 'null' })),
          sort: Type.Optional(
            Type.Union([Type.Literal('created_at'), Type.Literal('email')], {
              examples: ['email'],
              default: 'created_at',
            }),
          ),
        }),
      ),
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
    validator('json', toStandardSchemaV1(CreateManagedAccountRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
