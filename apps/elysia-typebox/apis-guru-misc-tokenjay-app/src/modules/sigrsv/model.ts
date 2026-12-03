import { t, type UnwrapSchema } from 'elysia'

export const SigrsvModel = {
  doSigmaRsvExchangeQuery: t.Object({
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    address: t.String(),
    checkRate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    executionFee: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  calcSigmaRsvExchangeParams: t.Object({
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type SigrsvModel = { [k in keyof typeof SigrsvModel]: UnwrapSchema<(typeof SigrsvModel)[k]> }
