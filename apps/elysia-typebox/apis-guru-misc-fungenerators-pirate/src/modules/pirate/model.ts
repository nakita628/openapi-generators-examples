import { t, type UnwrapSchema } from 'elysia'

export const PirateModel = {
  getPirateGenerateInsultQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getPirateGenerateLoremIpsumQuery: t.Object({
    type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getPirateGenerateNameQuery: t.Object({
    variation: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getPirateTranslateQuery: t.Object({ text: t.String() }),
} as const

export type PirateModel = { [k in keyof typeof PirateModel]: UnwrapSchema<(typeof PirateModel)[k]> }
