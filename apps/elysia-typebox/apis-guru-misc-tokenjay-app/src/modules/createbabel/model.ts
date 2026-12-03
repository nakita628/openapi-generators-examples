import { t, type UnwrapSchema } from 'elysia'

export const CreatebabelModel = {
  ergoPayCreateBabelBoxParams: t.Object({ address: t.String() }),
  ergoPayCreateBabelBoxQuery: t.Object({
    tokenId: t.String(),
    ergAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tokenAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type CreatebabelModel = {
  [k in keyof typeof CreatebabelModel]: UnwrapSchema<(typeof CreatebabelModel)[k]>
}
