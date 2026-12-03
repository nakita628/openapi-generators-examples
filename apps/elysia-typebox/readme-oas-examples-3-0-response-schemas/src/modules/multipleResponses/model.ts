import { t, type UnwrapSchema } from 'elysia'

export const MultipleResponsesModel = {
  getMultipleResponsesObjectResponse200: t.Object({
    hello: t.Optional(t.String()),
    there: t.Optional(t.String()),
  }),
  getMultipleResponsesObjectResponse400: t.Object({
    obi: t.Optional(t.String()),
    wan: t.Optional(t.String()),
  }),
} as const

export type MultipleResponsesModel = {
  [k in keyof typeof MultipleResponsesModel]: UnwrapSchema<(typeof MultipleResponsesModel)[k]>
}
