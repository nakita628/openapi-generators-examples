import { t, type UnwrapSchema } from 'elysia'

export const DocsModel = {
  searchDocsQuery: t.Object({ query: t.String() }),
  searchDocsResponse200: t.Object({
    text: t.String({ description: 'Model-ready rendering of the results' }),
    results: t.Array(
      t.Object({
        url: t.String(),
        title: t.String(),
        score: t.Integer({ maximum: 9007199254740991 }),
        snippets: t.Array(t.String()),
      }),
    ),
  }),
  readDocsPageQuery: t.Object({ url: t.String(), section: t.Optional(t.String()) }),
  readDocsPageResponse200: t.Object({ text: t.String(), source_url: t.String() }),
} as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
