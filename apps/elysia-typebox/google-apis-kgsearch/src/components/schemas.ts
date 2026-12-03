import { t } from 'elysia'

export const SearchResponseSchema = t.Object(
  {
    '@context': t.Optional(t.Unknown()),
    '@type': t.Optional(t.Unknown()),
    itemListElement: t.Optional(
      t.Array(t.Unknown(), { description: 'The item list of search results.' }),
    ),
  },
  {
    description:
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  },
)
