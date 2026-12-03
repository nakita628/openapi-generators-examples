import { t, type UnwrapSchema } from 'elysia'

export const SigusdModel = {
  doSigmaUsdExchangeQuery: t.Object({
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    address: t.String(),
    checkRate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    executionFee: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  calcSigmaUsdExchangeParams: t.Object({
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type SigusdModel = { [k in keyof typeof SigusdModel]: UnwrapSchema<(typeof SigusdModel)[k]> }
