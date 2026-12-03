import { t, type UnwrapSchema } from 'elysia'
import { BalanceSchema } from '../../components/schemas'

export const StromkontoModel = {
  stromkontoBalancesQuery: t.Object({ account: t.Optional(t.String()) }),
  stromkontoBalancesResponse200: t.Array(BalanceSchema),
  stromkontoChoicesQuery: t.Object({ account: t.Optional(t.String()) }),
  stromkontoChoicesResponse200: t.Array(BalanceSchema),
  stromkontoLoginBody: t.Object({ email: t.Optional(t.String()) }),
  stromkontoLoginResponse200: t.Object({
    status: t.Optional(
      t.UnionEnum(['registered', 'unregistered'], {
        description:
          'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
        default: undefined,
      }),
    ),
  }),
  prepareTransactionBody: t.Object({
    account: t.Optional(t.String({ description: 'Stromkonto account address of sender' })),
    signature: t.Optional(
      t.String({
        description: 'Signature per Stromkonto setting (might be simple email confirmation link)',
      }),
    ),
    to: t.Optional(t.String({ description: 'Stromkonto account address of reciever' })),
    value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
      }),
    ),
    variation: t.Optional(
      t.UnionEnum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume'], { default: undefined }),
    ),
  }),
  stromkontoRegisterBody: t.Object({
    email: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
    zipcode: t.Optional(t.String()),
  }),
} as const

export type StromkontoModel = {
  [k in keyof typeof StromkontoModel]: UnwrapSchema<(typeof StromkontoModel)[k]>
}
