import { Type, type Static } from 'typebox'

export const ArticlesListSchema = Type.Object(
  {
    articles: Type.Optional(
      Type.Array(
        Type.Object({
          bite: Type.Optional(Type.String()),
          categories: Type.Optional(Type.Array(Type.Array(Type.String()))),
          content: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          excerpt: Type.Optional(Type.String()),
          featured: Type.Optional(Type.Boolean()),
          id: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
          layout: Type.Optional(Type.String()),
          'meta-description': Type.Optional(Type.String()),
          'meta-title': Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          published: Type.Optional(Type.Boolean()),
          related: Type.Optional(Type.Array(Type.Array(Type.String()))),
          'seo-keywords': Type.Optional(Type.String()),
          sort: Type.Optional(Type.Number()),
          tags: Type.Optional(Type.Array(Type.Array(Type.Any()))),
          title: Type.Optional(Type.String()),
          'title-short': Type.Optional(Type.String()),
          topics: Type.Optional(Type.Array(Type.Array(Type.String()))),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'articlesList' },
)

export type ArticlesList = Static<typeof ArticlesListSchema>

export const BlogListSchema = Type.Object(
  {
    blog: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object({
            categories: Type.Optional(Type.Array(Type.Array(Type.String()))),
            content: Type.Optional(Type.String()),
            date: Type.Optional(Type.String()),
            lang: Type.Optional(Type.String()),
            layout: Type.Optional(Type.String()),
            'meta-description': Type.Optional(Type.String()),
            'meta-title': Type.Optional(Type.String()),
            published: Type.Optional(Type.Boolean()),
            'seo-keywords': Type.Optional(Type.String()),
            sort: Type.Optional(Type.Number()),
            tags: Type.Optional(Type.Array(Type.Array(Type.Any()))),
            title: Type.Optional(Type.String()),
            topics: Type.Optional(Type.Array(Type.Array(Type.String()))),
            url: Type.Optional(Type.String()),
          }),
        ),
      ),
    ),
  },
  { ref: 'blogList' },
)

export type BlogList = Static<typeof BlogListSchema>

export const BlogPageSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.Array(Type.String()))),
    content: Type.Optional(Type.String()),
    date: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lang: Type.Optional(Type.String()),
    layout: Type.Optional(Type.String()),
    'meta-description': Type.Optional(Type.String()),
    'meta-title': Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    published: Type.Optional(Type.Boolean()),
    'seo-keywords': Type.Optional(Type.String()),
    sort: Type.Optional(Type.Number()),
    tags: Type.Optional(Type.Array(Type.Array(Type.Any()))),
    title: Type.Optional(Type.String()),
    topics: Type.Optional(Type.Array(Type.Array(Type.String()))),
    url: Type.Optional(Type.String()),
  },
  { ref: 'blogPage' },
)

export type BlogPage = Static<typeof BlogPageSchema>

export const GlossaryListSchema = Type.Object(
  {
    glossary: Type.Optional(
      Type.Array(
        Type.Object({
          categories: Type.Optional(Type.Array(Type.String())),
          content: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          excerpt: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
          layout: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          published: Type.Optional(Type.Boolean()),
          sort: Type.Optional(Type.Number()),
          tags: Type.Optional(Type.Array(Type.String())),
          title: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'glossaryList' },
)

export type GlossaryList = Static<typeof GlossaryListSchema>

export const GlossaryPageSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.String())),
    content: Type.Optional(Type.String()),
    date: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lang: Type.Optional(Type.String()),
    layout: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    published: Type.Optional(Type.Boolean()),
    sort: Type.Optional(Type.Number()),
    tags: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'glossaryPage' },
)

export type GlossaryPage = Static<typeof GlossaryPageSchema>

export const PageSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.Array(Type.Any()))),
    content: Type.Optional(Type.String()),
    date: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    experience: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lang: Type.Optional(Type.String()),
    layout: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    published: Type.Optional(Type.Boolean()),
    sort: Type.Optional(Type.Number()),
    tags: Type.Optional(Type.Array(Type.Array(Type.Any()))),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'page' },
)

export type Page = Static<typeof PageSchema>

export const QuestionPageSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.String())),
    content: Type.Optional(Type.String()),
    date: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lang: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    published: Type.Optional(Type.Boolean()),
    sort: Type.Optional(Type.Number()),
    tags: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'questionPage' },
)

export type QuestionPage = Static<typeof QuestionPageSchema>

export const QuestionsListSchema = Type.Object(
  {
    questions: Type.Optional(
      Type.Array(
        Type.Object({
          categories: Type.Optional(Type.Array(Type.String())),
          content: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          excerpt: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          published: Type.Optional(Type.Boolean()),
          sort: Type.Optional(Type.Number()),
          tags: Type.Optional(Type.Array(Type.String())),
          title: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'questionsList' },
)

export type QuestionsList = Static<typeof QuestionsListSchema>

export const StatePageSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.Array(Type.Any()))),
    content: Type.Optional(Type.String()),
    date: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lang: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    sort: Type.Optional(Type.Number()),
    stateurl: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.Array(Type.String()))),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'statePage' },
)

export type StatePage = Static<typeof StatePageSchema>

export const StatesListSchema = Type.Object(
  {
    states: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object({
            categories: Type.Optional(Type.Array(Type.Array(Type.Any()))),
            content: Type.Optional(Type.String()),
            date: Type.Optional(Type.String()),
            excerpt: Type.Optional(Type.String()),
            id: Type.Optional(Type.String()),
            lang: Type.Optional(Type.String()),
            path: Type.Optional(Type.String()),
            sort: Type.Optional(Type.Number()),
            stateurl: Type.Optional(Type.String()),
            tags: Type.Optional(Type.Array(Type.Array(Type.String()))),
            title: Type.Optional(Type.String()),
            url: Type.Optional(Type.String()),
          }),
        ),
      ),
    ),
  },
  { ref: 'statesList' },
)

export type StatesList = Static<typeof StatesListSchema>

export const TopicsListSchema = Type.Object(
  {
    topics: Type.Optional(
      Type.Array(
        Type.Object({
          articleorder: Type.Optional(Type.Array(Type.Array(Type.String()))),
          categories: Type.Optional(Type.Array(Type.Array(Type.Any()))),
          content: Type.Optional(Type.String()),
          date: Type.Optional(Type.String()),
          excerpt: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
          layout: Type.Optional(Type.String()),
          'meta-description': Type.Optional(Type.String()),
          'meta-title': Type.Optional(Type.String()),
          order: Type.Optional(Type.Number()),
          path: Type.Optional(Type.String()),
          published: Type.Optional(Type.Boolean()),
          sort: Type.Optional(Type.Number()),
          tags: Type.Optional(Type.Array(Type.Array(Type.String()))),
          title: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'topicsList' },
)

export type TopicsList = Static<typeof TopicsListSchema>
