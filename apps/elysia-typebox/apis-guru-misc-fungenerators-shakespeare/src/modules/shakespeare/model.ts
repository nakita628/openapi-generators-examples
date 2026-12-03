import { t, type UnwrapSchema } from 'elysia'

export const ShakespeareModel = {
  getShakespeareGenerateInsultQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getShakespeareGenerateLoremIpsumQuery: t.Object({
    type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getShakespeareGenerateNameQuery: t.Object({
    variation: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getShakespeareTranslateQuery: t.Object({ text: t.String() }),
} as const

export type ShakespeareModel = {
  [k in keyof typeof ShakespeareModel]: UnwrapSchema<(typeof ShakespeareModel)[k]>
}
