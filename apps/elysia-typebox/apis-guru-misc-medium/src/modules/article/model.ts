import { t, type UnwrapSchema } from 'elysia'

export const ArticleModel = {
  getArticleByArticle_idParams: t.Object({ article_id: t.String({ example: 'f06086080568' }) }),
  getArticleByArticle_idResponse200: t.Object({
    author: t.Optional(t.String({ example: '1985b61817c3' })),
    claps: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 53 }),
    ),
    id: t.Optional(t.String({ example: 'f06086080568' })),
    image_url: t.Optional(
      t.String({ example: 'https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png' }),
    ),
    is_locked: t.Optional(t.Boolean({ example: true })),
    is_series: t.Optional(t.Boolean({ example: false })),
    lang: t.Optional(t.String({ example: 'en' })),
    last_modified_at: t.Optional(t.String({ example: '2021-05-28 04:22:48' })),
    publication_id: t.Optional(t.String({ example: 'e7040e67514c' })),
    published_at: t.Optional(t.String({ example: '2020-08-25 11:08:18' })),
    reading_time: t.Optional(t.Number({ example: 3.5720125786164 })),
    responses_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
    ),
    subtitle: t.Optional(
      t.String({ example: 'Re-energize your relationship in the midst of a crisis' }),
    ),
    tags: t.Optional(t.Array(t.String({ example: 'relationships' }))),
    title: t.Optional(t.String({ example: '4 Tips to Strengthen Your Bonds — Now' })),
    topics: t.Optional(t.Array(t.String({ example: 'mental-health' }))),
    url: t.Optional(
      t.String({
        example:
          'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
      }),
    ),
    voters: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 3 }),
    ),
    word_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 845 }),
    ),
  }),
  getArticleByArticle_idContentParams: t.Object({
    article_id: t.String({ example: '562c5821b5f0' }),
  }),
  getArticleByArticle_idContentResponse200: t.Object({
    content: t.Optional(
      t.String({ example: 'Article title\nArticle Subtitle\nArticle Content ....\n' }),
    ),
  }),
  getArticleByArticle_idFansParams: t.Object({ article_id: t.String({ example: '67fa62fc1971' }) }),
  getArticleByArticle_idFansResponse200: t.Object({
    article_id: t.Optional(t.String({ example: '67fa62fc1971' })),
    count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 145 }),
    ),
    voters: t.Optional(t.Array(t.String({ example: 'fa40650a485' }))),
  }),
  getArticleByArticle_idMarkdownParams: t.Object({
    article_id: t.String({ example: '67fa62fc1971' }),
  }),
  getArticleByArticle_idMarkdownResponse200: t.Object({
    markdown: t.Optional(
      t.String({
        example:
          '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
      }),
    ),
  }),
  getArticleByArticle_idRelatedParams: t.Object({
    article_id: t.String({ example: '67fa62fc1971' }),
  }),
  getArticleByArticle_idRelatedResponse200: t.Object({
    id: t.Optional(t.String({ example: '67fa62fc1971' })),
    related_articles: t.Optional(t.Array(t.String({ example: 'f393206c6626' }))),
  }),
  getArticleByArticle_idResponsesParams: t.Object({
    article_id: t.String({ example: '67fa62fc1971' }),
  }),
  getArticleByArticle_idResponsesResponse200: t.Object({
    id: t.Optional(t.String({ example: '67fa62fc1971' })),
    responses: t.Optional(t.Array(t.String({ example: 'a9bbc22aa1e6' }))),
  }),
} as const

export type ArticleModel = {
  [k in keyof typeof ArticleModel]: UnwrapSchema<(typeof ArticleModel)[k]>
}
