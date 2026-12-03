import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountListSchema,
  CreateAnAccountParametersSchema,
  ErrorSchema,
  UpdateAnAccountParametersSchema,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'list_accounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountListSchema)) },
          },
          description: 'Account List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Accounts',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          entity_id: Type.Optional(
            Type.String({
              description: 'Filter Accounts for those belonging to the specified Entity.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('closed')], {
              description: 'Filter Accounts for those with the specified status.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'create_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account',
    }),
    validator('json', toStandardSchemaV1(CreateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'retrieve_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ description: 'The identifier of the Account to retrieve.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'update_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Update an Account',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ description: 'The identifier of the Account to update.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    describeRoute({
      operationId: 'close_an_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Close an Account',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ description: 'The identifier of the Account to close.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
