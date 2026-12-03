import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAWireTransferParametersSchema,
  ErrorSchema,
  WireTransferSchema,
  WireTransferListSchema,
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

export const wireTransfersHandler = new Hono()
  .get(
    '/wire_transfers',
    describeRoute({
      operationId: 'list_wire_transfers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireTransferListSchema)) },
          },
          description: 'Wire Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Wire Transfers',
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
              description: 'Filter Wire Transfers to those belonging to the specified Account.',
            }),
          ),
          external_account_id: Type.Optional(
            Type.String({
              description: 'Filter Wire Transfers to those made to the specified External Account.',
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
    '/wire_transfers',
    describeRoute({
      operationId: 'create_a_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a Wire Transfer',
    }),
    validator('json', toStandardSchemaV1(CreateAWireTransferParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_transfers/:wire_transfer_id',
    describeRoute({
      operationId: 'retrieve_a_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Wire Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          wire_transfer_id: Type.String({ description: 'The identifier of the Wire Transfer.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/approve',
    describeRoute({
      operationId: 'approve_a_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Approve a Wire Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          wire_transfer_id: Type.String({
            description: 'The identifier of the Wire Transfer to approve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_a_pending_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Cancel a pending Wire Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          wire_transfer_id: Type.String({
            description: 'The identifier of the pending Wire Transfer to cancel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
