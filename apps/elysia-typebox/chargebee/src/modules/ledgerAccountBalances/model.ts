import { t, type UnwrapSchema } from 'elysia'
import { LedgerAccountBalanceSchema } from '../../components/schemas'

export const LedgerAccountBalancesModel = {
  update_overdraft_limitHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  update_overdraft_limitBody: t.Object(
    {
      subscription_id: t.String({
        maxLength: 50,
        example: null,
        description:
          'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit is being changed.\n',
        deprecated: false,
      }),
      unit_id: t.String({
        maxLength: 50,
        example: null,
        description:
          'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. For example, a credit unit id such as `ai_credits`.  \n**Prerequisites**\n\nAn [overdraft balance](/docs/api/ledger_account_balances#overdraft_balance) must already exist for this `(subscription_id, unit_id)` pair.\n',
        deprecated: false,
      }),
      is_unlimited: t.BooleanString({
        example: null,
        description:
          'Whether the overdraft limit for this credit unit is unlimited.  \n**Behavior**\n\n* When `true`, requests unlimited overdraft and [`limit`](#limit) must not be passed.\n* When `false`, requests a finite overdraft and [`limit`](#limit) is required.\n',
        deprecated: false,
      }),
      limit: t.Optional(
        t.String({
          maxLength: 36,
          example: null,
          description:
            'The new maximum overdraft allowed for this credit unit.\nPass this value as a decimal string.  \n**Required if**\n\n[`is_unlimited`](#is_unlimited) is `false`.  \n**Constraints**\n\n* Must not be passed when [`is_unlimited`](#is_unlimited) is `true`.\n* Must be zero or a positive value; negative values are not allowed.\n* Maximum supported value: `9999999999999999999999999.9999999999` (up to 25 digits before the decimal and up to 10 digits after).\n* Must be greater than or equal to the sum of `used_amount` and `hold_amount` on the active [overdraft balance](/docs/api/ledger_account_balances#overdraft_balance). Any limit that would drop below the already committed amount is rejected.\n',
          deprecated: false,
        }),
      ),
      change_reason: t.Optional(
        t.String({
          maxLength: 255,
          example: null,
          description:
            'The reason for this overdraft limit change, for your reference. Recorded for audit purposes.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  update_overdraft_limitResponse200: t.Object(
    {
      subscription_id: t.String({
        maxLength: 50,
        example: null,
        description:
          'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit was changed. Echoes the value passed in the request.\n',
        deprecated: false,
      }),
      unit_id: t.String({
        maxLength: 50,
        example: null,
        description:
          'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. Echoes the value passed in the request.\n',
        deprecated: false,
      }),
      change_reason: t.Optional(
        t.String({
          maxLength: 255,
          example: null,
          description:
            'The reason for this overdraft limit change. Echoes the value passed in the request. This field is omitted from the response when the request does not include it.\n',
          deprecated: false,
        }),
      ),
      overdraft_balance: t.Object(
        {},
        {
          example: null,
          description:
            'The resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) for the subscription and credit unit, reflecting the newly applied limit.\n',
          deprecated: false,
        },
      ),
    },
    { example: null },
  ),
  list_ledger_account_balancesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    subscription_id: t.ObjectString(
      { is: t.Optional(t.String({ minLength: 1, example: null })) },
      { example: null, deprecated: false },
    ),
    unit_id: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.String({ minLength: 1, example: null })) },
        { example: null, deprecated: false },
      ),
    ),
  }),
  list_ledger_account_balancesHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  list_ledger_account_balancesResponse200: t.Object(
    {
      list: t.Array(
        t.Object({ ledger_account_balance: LedgerAccountBalanceSchema }, { example: null }),
        { example: null },
      ),
      next_offset: t.Optional(
        t.String({
          maxLength: 1000,
          example: null,
          description:
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        }),
      ),
    },
    { example: null },
  ),
} as const

export type LedgerAccountBalancesModel = {
  [k in keyof typeof LedgerAccountBalancesModel]: UnwrapSchema<
    (typeof LedgerAccountBalancesModel)[k]
  >
}
