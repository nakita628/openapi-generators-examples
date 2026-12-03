import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, EventSchema, EventListSchema } from '../components'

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

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'list_events',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventListSchema)) },
          },
          description: 'Event List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Events',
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
          'category.in': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('account.created'),
                Type.Literal('account.updated'),
                Type.Literal('account_number.created'),
                Type.Literal('account_number.updated'),
                Type.Literal('account_statement.created'),
                Type.Literal('account_transfer.created'),
                Type.Literal('account_transfer.updated'),
                Type.Literal('ach_prenotification.created'),
                Type.Literal('ach_prenotification.updated'),
                Type.Literal('ach_transfer.created'),
                Type.Literal('ach_transfer.updated'),
                Type.Literal('card.created'),
                Type.Literal('card.updated'),
                Type.Literal('card_dispute.created'),
                Type.Literal('card_dispute.updated'),
                Type.Literal('check_deposit.created'),
                Type.Literal('check_deposit.updated'),
                Type.Literal('check_transfer.created'),
                Type.Literal('check_transfer.updated'),
                Type.Literal('declined_transaction.created'),
                Type.Literal('digital_wallet_token.created'),
                Type.Literal('digital_wallet_token.updated'),
                Type.Literal('document.created'),
                Type.Literal('entity.created'),
                Type.Literal('entity.updated'),
                Type.Literal('external_account.created'),
                Type.Literal('file.created'),
                Type.Literal('group.updated'),
                Type.Literal('group.heartbeat'),
                Type.Literal('inbound_ach_transfer_return.created'),
                Type.Literal('inbound_ach_transfer_return.updated'),
                Type.Literal('inbound_wire_drawdown_request.created'),
                Type.Literal('oauth_connection.created'),
                Type.Literal('oauth_connection.deactivated'),
                Type.Literal('pending_transaction.created'),
                Type.Literal('pending_transaction.updated'),
                Type.Literal('real_time_decision.card_authorization_requested'),
                Type.Literal('real_time_decision.digital_wallet_token_requested'),
                Type.Literal('real_time_decision.digital_wallet_authentication_requested'),
                Type.Literal('real_time_payments_transfer.created'),
                Type.Literal('real_time_payments_transfer.updated'),
                Type.Literal('real_time_payments_request_for_payment.created'),
                Type.Literal('real_time_payments_request_for_payment.updated'),
                Type.Literal('transaction.created'),
                Type.Literal('wire_drawdown_request.created'),
                Type.Literal('wire_drawdown_request.updated'),
                Type.Literal('wire_transfer.created'),
                Type.Literal('wire_transfer.updated'),
              ]),
              {
                description:
                  'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
              },
            ),
          ),
          associated_object_id: Type.Optional(
            Type.String({
              description:
                'Filter Events to those belonging to the object with the provided identifier.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    describeRoute({
      operationId: 'retrieve_an_event',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'Event',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Event',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ event_id: Type.String({ description: 'The identifier of the Event.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
