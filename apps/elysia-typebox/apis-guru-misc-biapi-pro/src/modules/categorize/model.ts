import { t, type UnwrapSchema } from 'elysia'

export const CategorizeModel = {
  postCategorizeBody: t.Form({
    type: t.String({ description: 'type of the transaction (default: unknown)' }),
    value: t.Integer({ maximum: 9007199254740991, description: 'value of the transaction' }),
    wording: t.String({ description: 'label of the transaction' }),
  }),
  postCategorizeResponse200: t.Object({}),
} as const

export type CategorizeModel = {
  [k in keyof typeof CategorizeModel]: UnwrapSchema<(typeof CategorizeModel)[k]>
}
