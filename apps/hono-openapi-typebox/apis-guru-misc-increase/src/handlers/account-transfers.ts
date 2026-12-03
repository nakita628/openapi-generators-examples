import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountTransferSchema,
  AccountTransferListSchema,
  CreateAnAccountTransferParametersSchema,
  ErrorSchema,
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

export const accountTransfersHandler = new Hono()
  .get(
    '/account_transfers',
    describeRoute({
      operationId: 'list_account_transfers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountTransferListSchema)) },
          },
          description: 'Account Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Account Transfers',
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
          account_id: Type.Optional(
            Type.String({
              description:
                'Filter Account Transfers to those that originated from the specified Account.',
            }),
          ),
          'created_at.after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_transfers',
    describeRoute({
      operationId: 'create_an_account_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountTransferSchema)) },
          },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account Transfer',
    }),
    validator('json', toStandardSchemaV1(CreateAnAccountTransferParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_transfers/:account_transfer_id',
    describeRoute({
      operationId: 'retrieve_an_account_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountTransferSchema)) },
          },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_transfer_id: Type.String({
            description: 'The identifier of the Account Transfer.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_transfers/:account_transfer_id/approve',
    describeRoute({
      operationId: 'approve_an_account_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountTransferSchema)) },
          },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Approve an Account Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_transfer_id: Type.String({
            description: 'The identifier of the Account Transfer to approve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_transfers/:account_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_an_account_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountTransferSchema)) },
          },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Cancel an Account Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_transfer_id: Type.String({
            description: 'The identifier of the pending Account Transfer to cancel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
