import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  getAnythingNumbersQuery: t.Object({
    'id-exclusive-required': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v4': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
