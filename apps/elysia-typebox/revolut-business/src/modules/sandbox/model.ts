import { t, type UnwrapSchema } from 'elysia'
import { CurrencySchema } from '../../components/schemas'

export const SandboxModel = {
  simulateTransferStateUpdateParams: t.Object({
    id: t.String({ format: 'uuid' }),
    action: t.UnionEnum(['complete', 'revert', 'decline', 'fail'], {
      description:
        'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      default: undefined,
    }),
  }),
  simulateTransferStateUpdateHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  simulateTransferStateUpdateResponse200: t.Object({
    id: t.String({
      format: 'uuid',
      description: 'The ID of the transfer whose state was updated.',
    }),
    state: t.UnionEnum(['completed', 'reverted', 'declined', 'failed'], {
      description:
        'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      default: undefined,
    }),
    created_at: t.Date({
      description:
        'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    completed_at: t.Optional(
      t.Date({
        description:
          'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
  }),
  simulateTopUpHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  simulateTopUpBody: t.Object({
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account that you want to top up.',
    }),
    amount: t.Number({
      format: 'double',
      maximum: 10000,
      description: 'The amount with which you want to top up the account.',
    }),
    currency: CurrencySchema,
    reference: t.Optional(
      t.String({ description: 'A short description for your top up.', default: 'Test Top-up' }),
    ),
    state: t.Optional(
      t.UnionEnum(['pending', 'completed', 'reverted', 'failed'], {
        description: 'The state to which you want to set the top-up transaction.',
        default: 'completed',
      }),
    ),
  }),
  simulateTopUpResponse200: t.Object({
    id: t.String({ format: 'uuid', description: 'The ID of the account that was topped up.' }),
    state: t.UnionEnum(['pending', 'completed', 'reverted', 'failed'], {
      description: 'The state of the top-up transaction.',
      default: undefined,
    }),
    created_at: t.Date({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    completed_at: t.Optional(
      t.Date({
        description:
          'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
  }),
} as const

export type SandboxModel = {
  [k in keyof typeof SandboxModel]: UnwrapSchema<(typeof SandboxModel)[k]>
}
