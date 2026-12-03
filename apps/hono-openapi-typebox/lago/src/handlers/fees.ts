import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CurrencySchema,
  FeesPaginatedSchema,
  FeeSchema,
  FeeUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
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

export const feesHandler = new Hono()
  .get(
    '/fees',
    describeRoute({
      tags: ['fees'],
      summary: 'List all fees',
      description:
        'This endpoint is used for retrieving all fees that have been issued. Fees are returned from the oldest to the most recent.',
      operationId: 'findAllFees',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FeesPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          external_subscription_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          event_transaction_id: Type.Optional(Type.String({ examples: ['et_12345678'] })),
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
          ),
          fee_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('charge'),
                Type.Literal('fixed_charge'),
                Type.Literal('add_on'),
                Type.Literal('subscription'),
                Type.Literal('credit'),
                Type.Literal('commitment'),
              ],
              { examples: ['charge'] },
            ),
          ),
          billable_metric_code: Type.Optional(Type.String({ examples: ['bm_code'] })),
          payment_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('succeeded'),
                Type.Literal('failed'),
                Type.Literal('refunded'),
              ],
              { examples: ['succeeded'] },
            ),
          ),
          created_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          created_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          succeeded_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          succeeded_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          failed_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          failed_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          refunded_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
          refunded_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-03-28T12:21:51Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Retrieve a specific fee',
      description: 'This endpoint is used for retrieving a specific fee that has been issued.',
      operationId: 'findFee',
      responses: {
        '200': {
          description: 'Fee',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeeSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Update a fee',
      description:
        'This endpoint is used for updating the payment status of a specific fee. Only a fee that is not attached to an invoice can be updated; once the fee is on an invoice, its payment status follows the invoice and the endpoint returns a `405` error.',
      operationId: 'updateFee',
      responses: {
        '200': {
          description: 'Fee updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeeSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FeeUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Delete a fee',
      description:
        'This endpoint is used for deleting a specific fee that has not yet been invoiced',
      operationId: 'deleteFee',
      responses: {
        '200': {
          description: 'Fee deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeeSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
