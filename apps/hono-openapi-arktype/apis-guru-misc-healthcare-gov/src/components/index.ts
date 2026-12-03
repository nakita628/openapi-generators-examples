import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArticlesListSchema = type({
  'articles?': type(
    type({
      'bite?': 'string',
      'categories?': 'string[][]',
      'content?': 'string',
      'date?': 'string',
      'excerpt?': 'string',
      'featured?': 'boolean',
      'id?': 'string',
      'lang?': 'string',
      'layout?': 'string',
      'meta-description?': 'string',
      'meta-title?': 'string',
      'path?': 'string',
      'published?': 'boolean',
      'related?': 'string[][]',
      'seo-keywords?': 'string',
      'sort?': 'number',
      'tags?': 'unknown[][]',
      'title?': 'string',
      'title-short?': 'string',
      'topics?': 'string[][]',
      'url?': 'string',
    }),
  ).array(),
}).configure({ ref: 'articlesList' })

export type ArticlesList = typeof ArticlesListSchema.infer

export const BlogListSchema = type({
  'blog?': type(
    type(
      type({
        'categories?': 'string[][]',
        'content?': 'string',
        'date?': 'string',
        'lang?': 'string',
        'layout?': 'string',
        'meta-description?': 'string',
        'meta-title?': 'string',
        'published?': 'boolean',
        'seo-keywords?': 'string',
        'sort?': 'number',
        'tags?': 'unknown[][]',
        'title?': 'string',
        'topics?': 'string[][]',
        'url?': 'string',
      }),
    ).array(),
  ).array(),
}).configure({ ref: 'blogList' })

export type BlogList = typeof BlogListSchema.infer

export const BlogPageSchema = type({
  'categories?': 'string[][]',
  'content?': 'string',
  'date?': 'string',
  'excerpt?': 'string',
  'id?': 'string',
  'lang?': 'string',
  'layout?': 'string',
  'meta-description?': 'string',
  'meta-title?': 'string',
  'path?': 'string',
  'published?': 'boolean',
  'seo-keywords?': 'string',
  'sort?': 'number',
  'tags?': 'unknown[][]',
  'title?': 'string',
  'topics?': 'string[][]',
  'url?': 'string',
}).configure({ ref: 'blogPage' })

export type BlogPage = typeof BlogPageSchema.infer

export const GlossaryListSchema = type({
  'glossary?': type(
    type({
      'categories?': 'string[]',
      'content?': 'string',
      'date?': 'string',
      'excerpt?': 'string',
      'id?': 'string',
      'lang?': 'string',
      'layout?': 'string',
      'path?': 'string',
      'published?': 'boolean',
      'sort?': 'number',
      'tags?': 'string[]',
      'title?': 'string',
      'url?': 'string',
    }),
  ).array(),
}).configure({ ref: 'glossaryList' })

export type GlossaryList = typeof GlossaryListSchema.infer

export const GlossaryPageSchema = type({
  'categories?': 'string[]',
  'content?': 'string',
  'date?': 'string',
  'excerpt?': 'string',
  'id?': 'string',
  'lang?': 'string',
  'layout?': 'string',
  'path?': 'string',
  'published?': 'boolean',
  'sort?': 'number',
  'tags?': 'string[]',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'glossaryPage' })

export type GlossaryPage = typeof GlossaryPageSchema.infer

export const PageSchema = type({
  'categories?': 'unknown[][]',
  'content?': 'string',
  'date?': 'string',
  'excerpt?': 'string',
  'experience?': 'string',
  'id?': 'string',
  'lang?': 'string',
  'layout?': 'string',
  'path?': 'string',
  'published?': 'boolean',
  'sort?': 'number',
  'tags?': 'unknown[][]',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'page' })

export type Page = typeof PageSchema.infer

export const QuestionPageSchema = type({
  'categories?': 'string[]',
  'content?': 'string',
  'date?': 'string',
  'excerpt?': 'string',
  'id?': 'string',
  'lang?': 'string',
  'path?': 'string',
  'published?': 'boolean',
  'sort?': 'number',
  'tags?': 'string[]',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'questionPage' })

export type QuestionPage = typeof QuestionPageSchema.infer

export const QuestionsListSchema = type({
  'questions?': type(
    type({
      'categories?': 'string[]',
      'content?': 'string',
      'date?': 'string',
      'excerpt?': 'string',
      'id?': 'string',
      'lang?': 'string',
      'path?': 'string',
      'published?': 'boolean',
      'sort?': 'number',
      'tags?': 'string[]',
      'title?': 'string',
      'url?': 'string',
    }),
  ).array(),
}).configure({ ref: 'questionsList' })

export type QuestionsList = typeof QuestionsListSchema.infer

export const StatePageSchema = type({
  'categories?': 'unknown[][]',
  'content?': 'string',
  'date?': 'string',
  'excerpt?': 'string',
  'id?': 'string',
  'lang?': 'string',
  'path?': 'string',
  'sort?': 'number',
  'stateurl?': 'string',
  'tags?': 'string[][]',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'statePage' })

export type StatePage = typeof StatePageSchema.infer

export const StatesListSchema = type({
  'states?': type(
    type(
      type({
        'categories?': 'unknown[][]',
        'content?': 'string',
        'date?': 'string',
        'excerpt?': 'string',
        'id?': 'string',
        'lang?': 'string',
        'path?': 'string',
        'sort?': 'number',
        'stateurl?': 'string',
        'tags?': 'string[][]',
        'title?': 'string',
        'url?': 'string',
      }),
    ).array(),
  ).array(),
}).configure({ ref: 'statesList' })

export type StatesList = typeof StatesListSchema.infer

export const TopicsListSchema = type({
  'topics?': type(
    type({
      'articleorder?': 'string[][]',
      'categories?': 'unknown[][]',
      'content?': 'string',
      'date?': 'string',
      'excerpt?': 'string',
      'id?': 'string',
      'lang?': 'string',
      'layout?': 'string',
      'meta-description?': 'string',
      'meta-title?': 'string',
      'order?': 'number',
      'path?': 'string',
      'published?': 'boolean',
      'sort?': 'number',
      'tags?': 'string[][]',
      'title?': 'string',
      'url?': 'string',
    }),
  ).array(),
}).configure({ ref: 'topicsList' })

export type TopicsList = typeof TopicsListSchema.infer
