import { t, type UnwrapSchema } from 'elysia'

export const DocsModel = {
  docs_schema_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'yaml'], { default: undefined })),
    lang: t.Optional(
      t.UnionEnum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'], {
        default: undefined,
      }),
    ),
  }),
} as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
