import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  list_eventsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    'created_at.after': t.Optional(
      t.Date({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.before': t.Optional(
      t.Date({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_after': t.Optional(
      t.Date({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_before': t.Optional(
      t.Date({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'category.in': t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        },
      ),
    ),
    associated_object_id: t.Optional(
      t.String({
        description: 'Filter Events to those belonging to the object with the provided identifier.',
      }),
    ),
  }),
  retrieve_an_eventParams: t.Object({
    event_id: t.String({ description: 'The identifier of the Event.' }),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
