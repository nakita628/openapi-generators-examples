import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, EventSchema, EventListSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'list_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'Event List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Events',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'category.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'account.created',
                'account.updated',
                'account_number.created',
                'account_number.updated',
                'account_statement.created',
                'account_transfer.created',
                'account_transfer.updated',
                'ach_prenotification.created',
                'ach_prenotification.updated',
                'ach_transfer.created',
                'ach_transfer.updated',
                'card.created',
                'card.updated',
                'card_dispute.created',
                'card_dispute.updated',
                'check_deposit.created',
                'check_deposit.updated',
                'check_transfer.created',
                'check_transfer.updated',
                'declined_transaction.created',
                'digital_wallet_token.created',
                'digital_wallet_token.updated',
                'document.created',
                'entity.created',
                'entity.updated',
                'external_account.created',
                'file.created',
                'group.updated',
                'group.heartbeat',
                'inbound_ach_transfer_return.created',
                'inbound_ach_transfer_return.updated',
                'inbound_wire_drawdown_request.created',
                'oauth_connection.created',
                'oauth_connection.deactivated',
                'pending_transaction.created',
                'pending_transaction.updated',
                'real_time_decision.card_authorization_requested',
                'real_time_decision.digital_wallet_token_requested',
                'real_time_decision.digital_wallet_authentication_requested',
                'real_time_payments_transfer.created',
                'real_time_payments_transfer.updated',
                'real_time_payments_request_for_payment.created',
                'real_time_payments_request_for_payment.updated',
                'transaction.created',
                'wire_drawdown_request.created',
                'wire_drawdown_request.updated',
                'wire_transfer.created',
                'wire_transfer.updated',
              ]),
            ),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
        associated_object_id: z
          .string()
          .meta({
            description:
              'Filter Events to those belonging to the object with the provided identifier.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    describeRoute({
      operationId: 'retrieve_an_event',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Event',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Event',
    }),
    validator(
      'param',
      z.object({ event_id: z.string().meta({ description: 'The identifier of the Event.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
