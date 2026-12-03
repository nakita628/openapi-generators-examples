import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  CrawlParams: t.Object({ query: t.String({ title: 'Query' }) }),
  CrawlResponse200: t.Object({
    answer: t.Optional(t.String()),
    results: t.Optional(t.Array(t.String())),
    total: t.Optional(t.String()),
  }),
  ImagesParams: t.Object({ query: t.String({ title: 'Query' }) }),
  ImagesResponse200: t.Object({
    answers: t.Optional(t.Array(t.String())),
    image_results: t.Optional(
      t.Array(
        t.Object({
          image: t.Optional(t.Object({ alt: t.Optional(t.String()), src: t.Optional(t.String()) })),
          link: t.Optional(
            t.Object({
              domain: t.Optional(t.String()),
              href: t.Optional(t.String()),
              title: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    results: t.Optional(t.Array(t.Object({}))),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  NewsParams: t.Object({ query: t.String() }),
  NewsResponse200: t.Object({
    entries: t.Optional(
      t.Array(
        t.Object({
          guidislink: t.Optional(t.String()),
          id: t.Optional(t.String()),
          link: t.Optional(t.String()),
          links: t.Optional(t.String()),
          published: t.Optional(t.String()),
          published_parsed: t.Optional(t.String()),
          source: t.Optional(t.String()),
          sub_articles: t.Optional(t.String()),
          summary: t.Optional(t.String()),
          summary_detail: t.Optional(t.String()),
          title: t.Optional(t.String()),
          title_detail: t.Optional(t.String()),
        }),
      ),
    ),
    feed: t.Optional(
      t.Object({
        generator: t.Optional(t.String()),
        generator_detail: t.Optional(t.String()),
        language: t.Optional(t.String()),
        link: t.Optional(t.String()),
        links: t.Optional(t.String()),
        publisher: t.Optional(t.String()),
        publisher_detail: t.Optional(t.String()),
        rights: t.Optional(t.String()),
        rights_detail: t.Optional(t.String()),
        subtitle: t.Optional(t.String()),
        subtitle_detail: t.Optional(t.String()),
        title: t.Optional(t.String()),
        updated: t.Optional(t.String()),
        updated_parsed: t.Optional(t.String()),
      }),
    ),
  }),
  SearchParams: t.Object({ query: t.String({ title: 'Query' }) }),
  SearchResponse200: t.Object(
    {
      answer: t.Optional(t.String()),
      results: t.Optional(
        t.Array(
          t.Object({
            description: t.Optional(t.String()),
            link: t.Optional(t.String()),
            title: t.Optional(t.String()),
          }),
        ),
      ),
      total: t.Optional(t.String()),
    },
    { description: 'results' },
  ),
  serpResponse200: t.Object({
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
    searched_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    website: t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
