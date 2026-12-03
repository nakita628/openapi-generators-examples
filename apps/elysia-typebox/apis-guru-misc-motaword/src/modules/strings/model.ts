import { t, type UnwrapSchema } from 'elysia'

export const StringsModel = {
  getStringsQuery: t.Object({
    source_language: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  packageUserTranslationMemoryParams: t.Object({ languageCode: t.String() }),
  packageUserTranslationMemoryQuery: t.Object({
    async: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    email: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
  }),
  packageUserTranslationMemoryForLanguageStatusParams: t.Object({ languageCode: t.String() }),
  packageUserTranslationMemoryForLanguageStatusQuery: t.Object({ async_request_key: t.String() }),
} as const

export type StringsModel = {
  [k in keyof typeof StringsModel]: UnwrapSchema<(typeof StringsModel)[k]>
}
