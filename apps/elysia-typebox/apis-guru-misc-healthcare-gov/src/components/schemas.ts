import { t } from 'elysia'

export const ArticlesListSchema = t.Object({
  articles: t.Optional(
    t.Array(
      t.Object({
        bite: t.Optional(t.String()),
        categories: t.Optional(t.Array(t.Array(t.String()))),
        content: t.Optional(t.String()),
        date: t.Optional(t.String()),
        excerpt: t.Optional(t.String()),
        featured: t.Optional(t.Boolean()),
        id: t.Optional(t.String()),
        lang: t.Optional(t.String()),
        layout: t.Optional(t.String()),
        'meta-description': t.Optional(t.String()),
        'meta-title': t.Optional(t.String()),
        path: t.Optional(t.String()),
        published: t.Optional(t.Boolean()),
        related: t.Optional(t.Array(t.Array(t.String()))),
        'seo-keywords': t.Optional(t.String()),
        sort: t.Optional(t.Number()),
        tags: t.Optional(t.Array(t.Array(t.Unknown()))),
        title: t.Optional(t.String()),
        'title-short': t.Optional(t.String()),
        topics: t.Optional(t.Array(t.Array(t.String()))),
        url: t.Optional(t.String()),
      }),
    ),
  ),
})

export const BlogListSchema = t.Object({
  blog: t.Optional(
    t.Array(
      t.Array(
        t.Object({
          categories: t.Optional(t.Array(t.Array(t.String()))),
          content: t.Optional(t.String()),
          date: t.Optional(t.String()),
          lang: t.Optional(t.String()),
          layout: t.Optional(t.String()),
          'meta-description': t.Optional(t.String()),
          'meta-title': t.Optional(t.String()),
          published: t.Optional(t.Boolean()),
          'seo-keywords': t.Optional(t.String()),
          sort: t.Optional(t.Number()),
          tags: t.Optional(t.Array(t.Array(t.Unknown()))),
          title: t.Optional(t.String()),
          topics: t.Optional(t.Array(t.Array(t.String()))),
          url: t.Optional(t.String()),
        }),
      ),
    ),
  ),
})

export const BlogPageSchema = t.Object({
  categories: t.Optional(t.Array(t.Array(t.String()))),
  content: t.Optional(t.String()),
  date: t.Optional(t.String()),
  excerpt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lang: t.Optional(t.String()),
  layout: t.Optional(t.String()),
  'meta-description': t.Optional(t.String()),
  'meta-title': t.Optional(t.String()),
  path: t.Optional(t.String()),
  published: t.Optional(t.Boolean()),
  'seo-keywords': t.Optional(t.String()),
  sort: t.Optional(t.Number()),
  tags: t.Optional(t.Array(t.Array(t.Unknown()))),
  title: t.Optional(t.String()),
  topics: t.Optional(t.Array(t.Array(t.String()))),
  url: t.Optional(t.String()),
})

export const GlossaryListSchema = t.Object({
  glossary: t.Optional(
    t.Array(
      t.Object({
        categories: t.Optional(t.Array(t.String())),
        content: t.Optional(t.String()),
        date: t.Optional(t.String()),
        excerpt: t.Optional(t.String()),
        id: t.Optional(t.String()),
        lang: t.Optional(t.String()),
        layout: t.Optional(t.String()),
        path: t.Optional(t.String()),
        published: t.Optional(t.Boolean()),
        sort: t.Optional(t.Number()),
        tags: t.Optional(t.Array(t.String())),
        title: t.Optional(t.String()),
        url: t.Optional(t.String()),
      }),
    ),
  ),
})

export const GlossaryPageSchema = t.Object({
  categories: t.Optional(t.Array(t.String())),
  content: t.Optional(t.String()),
  date: t.Optional(t.String()),
  excerpt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lang: t.Optional(t.String()),
  layout: t.Optional(t.String()),
  path: t.Optional(t.String()),
  published: t.Optional(t.Boolean()),
  sort: t.Optional(t.Number()),
  tags: t.Optional(t.Array(t.String())),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const PageSchema = t.Object({
  categories: t.Optional(t.Array(t.Array(t.Unknown()))),
  content: t.Optional(t.String()),
  date: t.Optional(t.String()),
  excerpt: t.Optional(t.String()),
  experience: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lang: t.Optional(t.String()),
  layout: t.Optional(t.String()),
  path: t.Optional(t.String()),
  published: t.Optional(t.Boolean()),
  sort: t.Optional(t.Number()),
  tags: t.Optional(t.Array(t.Array(t.Unknown()))),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const QuestionPageSchema = t.Object({
  categories: t.Optional(t.Array(t.String())),
  content: t.Optional(t.String()),
  date: t.Optional(t.String()),
  excerpt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lang: t.Optional(t.String()),
  path: t.Optional(t.String()),
  published: t.Optional(t.Boolean()),
  sort: t.Optional(t.Number()),
  tags: t.Optional(t.Array(t.String())),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const QuestionsListSchema = t.Object({
  questions: t.Optional(
    t.Array(
      t.Object({
        categories: t.Optional(t.Array(t.String())),
        content: t.Optional(t.String()),
        date: t.Optional(t.String()),
        excerpt: t.Optional(t.String()),
        id: t.Optional(t.String()),
        lang: t.Optional(t.String()),
        path: t.Optional(t.String()),
        published: t.Optional(t.Boolean()),
        sort: t.Optional(t.Number()),
        tags: t.Optional(t.Array(t.String())),
        title: t.Optional(t.String()),
        url: t.Optional(t.String()),
      }),
    ),
  ),
})

export const StatePageSchema = t.Object({
  categories: t.Optional(t.Array(t.Array(t.Unknown()))),
  content: t.Optional(t.String()),
  date: t.Optional(t.String()),
  excerpt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lang: t.Optional(t.String()),
  path: t.Optional(t.String()),
  sort: t.Optional(t.Number()),
  stateurl: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.Array(t.String()))),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const StatesListSchema = t.Object({
  states: t.Optional(
    t.Array(
      t.Array(
        t.Object({
          categories: t.Optional(t.Array(t.Array(t.Unknown()))),
          content: t.Optional(t.String()),
          date: t.Optional(t.String()),
          excerpt: t.Optional(t.String()),
          id: t.Optional(t.String()),
          lang: t.Optional(t.String()),
          path: t.Optional(t.String()),
          sort: t.Optional(t.Number()),
          stateurl: t.Optional(t.String()),
          tags: t.Optional(t.Array(t.Array(t.String()))),
          title: t.Optional(t.String()),
          url: t.Optional(t.String()),
        }),
      ),
    ),
  ),
})

export const TopicsListSchema = t.Object({
  topics: t.Optional(
    t.Array(
      t.Object({
        articleorder: t.Optional(t.Array(t.Array(t.String()))),
        categories: t.Optional(t.Array(t.Array(t.Unknown()))),
        content: t.Optional(t.String()),
        date: t.Optional(t.String()),
        excerpt: t.Optional(t.String()),
        id: t.Optional(t.String()),
        lang: t.Optional(t.String()),
        layout: t.Optional(t.String()),
        'meta-description': t.Optional(t.String()),
        'meta-title': t.Optional(t.String()),
        order: t.Optional(t.Number()),
        path: t.Optional(t.String()),
        published: t.Optional(t.Boolean()),
        sort: t.Optional(t.Number()),
        tags: t.Optional(t.Array(t.Array(t.String()))),
        title: t.Optional(t.String()),
        url: t.Optional(t.String()),
      }),
    ),
  ),
})
