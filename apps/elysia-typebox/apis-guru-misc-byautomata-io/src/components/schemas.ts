import { t } from 'elysia'

export const ArticleSchema = t.Object({
  link: t.Optional(t.String()),
  pubdate: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const ContentProCompanySchema = t.Object({
  companyName: t.Optional(t.String()),
  description: t.Optional(t.String()),
  employee: t.Optional(t.String()),
  industry: t.Optional(t.String()),
  linkedin: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
  website: t.Optional(t.String()),
})

export const ContentProSnippetsSchema = t.Object({
  description: t.Optional(t.Array(t.String())),
  text: t.Optional(t.Array(t.String())),
  title: t.Optional(t.Array(t.String())),
})

export const InputCompanySchema = t.Object({
  companyName: t.Optional(t.String()),
  country: t.Optional(t.String()),
  employee: t.Optional(t.String()),
  industry: t.Optional(t.String()),
  linkedin: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
  website: t.Optional(t.String()),
})

export const SimilarCompanySchema = t.Object({
  companyName: t.Optional(t.String()),
  description: t.Optional(t.String()),
  employee: t.Optional(t.String()),
  industry: t.Optional(t.String()),
  linkedin: t.Optional(t.String()),
  title: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
  website: t.Optional(t.String()),
})

export const SnippetSchema = t.Object({
  description: t.Optional(t.Array(t.String())),
  text: t.Optional(t.Array(t.String())),
  title: t.Optional(t.Array(t.String())),
})

export const SimilarCompanySearchSchema = t.Object({
  companyName: t.Optional(t.String()),
  description: t.Optional(t.String()),
  employee: t.Optional(t.String()),
  industry: t.Optional(t.String()),
  linkedin: t.Optional(t.String()),
  snippets: t.Optional(t.Array(SnippetSchema)),
  title: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
  website: t.Optional(t.String()),
})
