import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'created_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'category.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        'associated_object_id?': type('string').describe(
          'Filter Events to those belonging to the object with the provided identifier.',
        ),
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
    validator('param', type({ event_id: type('string').describe('The identifier of the Event.') })),
    (c) => { throw new Error('Not implemented') },
  )
