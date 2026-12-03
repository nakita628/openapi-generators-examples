import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArticlesListSchema = z.object({
  articles: z
    .array(
      z.object({
        bite: z.string().exactOptional(),
        categories: z.array(z.array(z.string())).exactOptional(),
        content: z.string().exactOptional(),
        date: z.string().exactOptional(),
        excerpt: z.string().exactOptional(),
        featured: z.boolean().exactOptional(),
        id: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        layout: z.string().exactOptional(),
        'meta-description': z.string().exactOptional(),
        'meta-title': z.string().exactOptional(),
        path: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
        related: z.array(z.array(z.string())).exactOptional(),
        'seo-keywords': z.string().exactOptional(),
        sort: z.number().exactOptional(),
        tags: z.array(z.array(z.any())).exactOptional(),
        title: z.string().exactOptional(),
        'title-short': z.string().exactOptional(),
        topics: z.array(z.array(z.string())).exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ArticlesList = z.infer<typeof ArticlesListSchema>

export const BlogListSchema = z.object({
  blog: z
    .array(
      z.array(
        z.object({
          categories: z.array(z.array(z.string())).exactOptional(),
          content: z.string().exactOptional(),
          date: z.string().exactOptional(),
          lang: z.string().exactOptional(),
          layout: z.string().exactOptional(),
          'meta-description': z.string().exactOptional(),
          'meta-title': z.string().exactOptional(),
          published: z.boolean().exactOptional(),
          'seo-keywords': z.string().exactOptional(),
          sort: z.number().exactOptional(),
          tags: z.array(z.array(z.any())).exactOptional(),
          title: z.string().exactOptional(),
          topics: z.array(z.array(z.string())).exactOptional(),
          url: z.string().exactOptional(),
        }),
      ),
    )
    .exactOptional(),
})

export type BlogList = z.infer<typeof BlogListSchema>

export const BlogPageSchema = z.object({
  categories: z.array(z.array(z.string())).exactOptional(),
  content: z.string().exactOptional(),
  date: z.string().exactOptional(),
  excerpt: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lang: z.string().exactOptional(),
  layout: z.string().exactOptional(),
  'meta-description': z.string().exactOptional(),
  'meta-title': z.string().exactOptional(),
  path: z.string().exactOptional(),
  published: z.boolean().exactOptional(),
  'seo-keywords': z.string().exactOptional(),
  sort: z.number().exactOptional(),
  tags: z.array(z.array(z.any())).exactOptional(),
  title: z.string().exactOptional(),
  topics: z.array(z.array(z.string())).exactOptional(),
  url: z.string().exactOptional(),
})

export type BlogPage = z.infer<typeof BlogPageSchema>

export const GlossaryListSchema = z.object({
  glossary: z
    .array(
      z.object({
        categories: z.array(z.string()).exactOptional(),
        content: z.string().exactOptional(),
        date: z.string().exactOptional(),
        excerpt: z.string().exactOptional(),
        id: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        layout: z.string().exactOptional(),
        path: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
        sort: z.number().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        title: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type GlossaryList = z.infer<typeof GlossaryListSchema>

export const GlossaryPageSchema = z.object({
  categories: z.array(z.string()).exactOptional(),
  content: z.string().exactOptional(),
  date: z.string().exactOptional(),
  excerpt: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lang: z.string().exactOptional(),
  layout: z.string().exactOptional(),
  path: z.string().exactOptional(),
  published: z.boolean().exactOptional(),
  sort: z.number().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type GlossaryPage = z.infer<typeof GlossaryPageSchema>

export const PageSchema = z.object({
  categories: z.array(z.array(z.any())).exactOptional(),
  content: z.string().exactOptional(),
  date: z.string().exactOptional(),
  excerpt: z.string().exactOptional(),
  experience: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lang: z.string().exactOptional(),
  layout: z.string().exactOptional(),
  path: z.string().exactOptional(),
  published: z.boolean().exactOptional(),
  sort: z.number().exactOptional(),
  tags: z.array(z.array(z.any())).exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Page = z.infer<typeof PageSchema>

export const QuestionPageSchema = z.object({
  categories: z.array(z.string()).exactOptional(),
  content: z.string().exactOptional(),
  date: z.string().exactOptional(),
  excerpt: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lang: z.string().exactOptional(),
  path: z.string().exactOptional(),
  published: z.boolean().exactOptional(),
  sort: z.number().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type QuestionPage = z.infer<typeof QuestionPageSchema>

export const QuestionsListSchema = z.object({
  questions: z
    .array(
      z.object({
        categories: z.array(z.string()).exactOptional(),
        content: z.string().exactOptional(),
        date: z.string().exactOptional(),
        excerpt: z.string().exactOptional(),
        id: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        path: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
        sort: z.number().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        title: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type QuestionsList = z.infer<typeof QuestionsListSchema>

export const StatePageSchema = z.object({
  categories: z.array(z.array(z.any())).exactOptional(),
  content: z.string().exactOptional(),
  date: z.string().exactOptional(),
  excerpt: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lang: z.string().exactOptional(),
  path: z.string().exactOptional(),
  sort: z.number().exactOptional(),
  stateurl: z.string().exactOptional(),
  tags: z.array(z.array(z.string())).exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type StatePage = z.infer<typeof StatePageSchema>

export const StatesListSchema = z.object({
  states: z
    .array(
      z.array(
        z.object({
          categories: z.array(z.array(z.any())).exactOptional(),
          content: z.string().exactOptional(),
          date: z.string().exactOptional(),
          excerpt: z.string().exactOptional(),
          id: z.string().exactOptional(),
          lang: z.string().exactOptional(),
          path: z.string().exactOptional(),
          sort: z.number().exactOptional(),
          stateurl: z.string().exactOptional(),
          tags: z.array(z.array(z.string())).exactOptional(),
          title: z.string().exactOptional(),
          url: z.string().exactOptional(),
        }),
      ),
    )
    .exactOptional(),
})

export type StatesList = z.infer<typeof StatesListSchema>

export const TopicsListSchema = z.object({
  topics: z
    .array(
      z.object({
        articleorder: z.array(z.array(z.string())).exactOptional(),
        categories: z.array(z.array(z.any())).exactOptional(),
        content: z.string().exactOptional(),
        date: z.string().exactOptional(),
        excerpt: z.string().exactOptional(),
        id: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        layout: z.string().exactOptional(),
        'meta-description': z.string().exactOptional(),
        'meta-title': z.string().exactOptional(),
        order: z.number().exactOptional(),
        path: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
        sort: z.number().exactOptional(),
        tags: z.array(z.array(z.string())).exactOptional(),
        title: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TopicsList = z.infer<typeof TopicsListSchema>

export const getApiArticlesMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getApiBlogMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getApiGlossaryMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getApiQuestionsMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getApiStatesMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getApiTopicsMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json') }),
})

export const getBlogPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getEsBlogPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getEsGlossaryPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getEsQuestionPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getEsPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getEsStateNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }),
})

export const getGlossaryPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getQuestionPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getPageNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }),
})

export const getStateNameMediaTypeExtensionHandler = defineHandler({
  param: z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }),
})
