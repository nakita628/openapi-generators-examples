import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ArticlesListSchema = Schema.Struct({
  articles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        bite: Schema.optionalKey(Schema.String),
        categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
        content: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        excerpt: Schema.optionalKey(Schema.String),
        featured: Schema.optionalKey(Schema.Boolean),
        id: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        layout: Schema.optionalKey(Schema.String),
        'meta-description': Schema.optionalKey(Schema.String),
        'meta-title': Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(Schema.String),
        published: Schema.optionalKey(Schema.Boolean),
        related: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
        'seo-keywords': Schema.optionalKey(Schema.String),
        sort: Schema.optionalKey(Schema.Number),
        tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
        title: Schema.optionalKey(Schema.String),
        'title-short': Schema.optionalKey(Schema.String),
        topics: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type ArticlesList = Schema.Schema.Type<typeof ArticlesListSchema>

export const BlogListSchema = Schema.Struct({
  blog: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
          content: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          layout: Schema.optionalKey(Schema.String),
          'meta-description': Schema.optionalKey(Schema.String),
          'meta-title': Schema.optionalKey(Schema.String),
          published: Schema.optionalKey(Schema.Boolean),
          'seo-keywords': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Number),
          tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
          title: Schema.optionalKey(Schema.String),
          topics: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
  ),
})

export type BlogList = Schema.Schema.Type<typeof BlogListSchema>

export const BlogPageSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(Schema.String),
  excerpt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lang: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.String),
  'meta-description': Schema.optionalKey(Schema.String),
  'meta-title': Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  published: Schema.optionalKey(Schema.Boolean),
  'seo-keywords': Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.Number),
  tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
  title: Schema.optionalKey(Schema.String),
  topics: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  url: Schema.optionalKey(Schema.String),
})

export type BlogPage = Schema.Schema.Type<typeof BlogPageSchema>

export const GlossaryListSchema = Schema.Struct({
  glossary: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        categories: Schema.optionalKey(Schema.Array(Schema.String)),
        content: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        excerpt: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        layout: Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(Schema.String),
        published: Schema.optionalKey(Schema.Boolean),
        sort: Schema.optionalKey(Schema.Number),
        tags: Schema.optionalKey(Schema.Array(Schema.String)),
        title: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type GlossaryList = Schema.Schema.Type<typeof GlossaryListSchema>

export const GlossaryPageSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(Schema.String),
  excerpt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lang: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  published: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(Schema.Number),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type GlossaryPage = Schema.Schema.Type<typeof GlossaryPageSchema>

export const PageSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(Schema.String),
  excerpt: Schema.optionalKey(Schema.String),
  experience: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lang: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  published: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(Schema.Number),
  tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Page = Schema.Schema.Type<typeof PageSchema>

export const QuestionPageSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(Schema.String),
  excerpt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lang: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  published: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(Schema.Number),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type QuestionPage = Schema.Schema.Type<typeof QuestionPageSchema>

export const QuestionsListSchema = Schema.Struct({
  questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        categories: Schema.optionalKey(Schema.Array(Schema.String)),
        content: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        excerpt: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(Schema.String),
        published: Schema.optionalKey(Schema.Boolean),
        sort: Schema.optionalKey(Schema.Number),
        tags: Schema.optionalKey(Schema.Array(Schema.String)),
        title: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type QuestionsList = Schema.Schema.Type<typeof QuestionsListSchema>

export const StatePageSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(Schema.String),
  excerpt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lang: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.Number),
  stateurl: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type StatePage = Schema.Schema.Type<typeof StatePageSchema>

export const StatesListSchema = Schema.Struct({
  states: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
          content: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          excerpt: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Number),
          stateurl: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
          title: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
  ),
})

export type StatesList = Schema.Schema.Type<typeof StatesListSchema>

export const TopicsListSchema = Schema.Struct({
  topics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        articleorder: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
        categories: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Unknown))),
        content: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        excerpt: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        layout: Schema.optionalKey(Schema.String),
        'meta-description': Schema.optionalKey(Schema.String),
        'meta-title': Schema.optionalKey(Schema.String),
        order: Schema.optionalKey(Schema.Number),
        path: Schema.optionalKey(Schema.String),
        published: Schema.optionalKey(Schema.Boolean),
        sort: Schema.optionalKey(Schema.Number),
        tags: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
        title: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type TopicsList = Schema.Schema.Type<typeof TopicsListSchema>

export const getApiArticlesMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getApiBlogMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getApiGlossaryMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getApiQuestionsMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getApiStatesMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getApiTopicsMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
})

export const getBlogPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getEsBlogPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getEsGlossaryPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getEsQuestionPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getEsPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getEsStateNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
  ),
})

export const getGlossaryPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getQuestionPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getPageNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
  ),
})

export const getStateNameMediaTypeExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
  ),
})
