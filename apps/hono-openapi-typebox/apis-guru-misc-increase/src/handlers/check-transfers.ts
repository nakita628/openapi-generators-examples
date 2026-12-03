import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CheckTransferSchema,
  CheckTransferListSchema,
  CreateACheckTransferParametersSchema,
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

export const checkTransfersHandler = new Hono()
  .get(
    '/check_transfers',
    describeRoute({
      operationId: 'list_check_transfers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferListSchema)) },
          },
          description: 'Check Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Check Transfers',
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
                'Filter Check Transfers to those that originated from the specified Account.',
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
    '/check_transfers',
    describeRoute({
      operationId: 'create_a_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferSchema)) },
          },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a Check Transfer',
    }),
    validator('json', toStandardSchemaV1(CreateACheckTransferParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/check_transfers/:check_transfer_id',
    describeRoute({
      operationId: 'retrieve_a_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferSchema)) },
          },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Check Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          check_transfer_id: Type.String({ description: 'The identifier of the Check Transfer.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/approve',
    describeRoute({
      operationId: 'approve_a_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferSchema)) },
          },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Approve a Check Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          check_transfer_id: Type.String({
            description: 'The identifier of the Check Transfer to approve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_a_pending_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferSchema)) },
          },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Cancel a pending Check Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          check_transfer_id: Type.String({
            description: 'The identifier of the pending Check Transfer to cancel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/stop_payment',
    describeRoute({
      operationId: 'request_a_stop_payment_on_a_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CheckTransferSchema)) },
          },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Request a stop payment on a Check Transfer',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          check_transfer_id: Type.String({ description: 'The identifier of the Check Transfer.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
