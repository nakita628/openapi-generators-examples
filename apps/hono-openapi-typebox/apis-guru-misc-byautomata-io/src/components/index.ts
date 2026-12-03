import { Type, type Static } from 'typebox'

export const ArticleSchema = Type.Object(
  {
    link: Type.Optional(Type.String()),
    pubdate: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'Article' },
)

export type Article = Static<typeof ArticleSchema>

export const ContentProCompanySchema = Type.Object(
  {
    companyName: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    employee: Type.Optional(Type.String()),
    industry: Type.Optional(Type.String()),
    linkedin: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'ContentProCompany' },
)

export type ContentProCompany = Static<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = Type.Object(
  {
    description: Type.Optional(Type.Array(Type.String())),
    text: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ContentProSnippets' },
)

export type ContentProSnippets = Static<typeof ContentProSnippetsSchema>

export const InputCompanySchema = Type.Object(
  {
    companyName: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    employee: Type.Optional(Type.String()),
    industry: Type.Optional(Type.String()),
    linkedin: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'InputCompany' },
)

export type InputCompany = Static<typeof InputCompanySchema>

export const SimilarCompanySchema = Type.Object(
  {
    companyName: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    employee: Type.Optional(Type.String()),
    industry: Type.Optional(Type.String()),
    linkedin: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'SimilarCompany' },
)

export type SimilarCompany = Static<typeof SimilarCompanySchema>

export const SnippetSchema = Type.Object(
  {
    description: Type.Optional(Type.Array(Type.String())),
    text: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Snippet' },
)

export type Snippet = Static<typeof SnippetSchema>

export const SimilarCompanySearchSchema = Type.Object(
  {
    companyName: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    employee: Type.Optional(Type.String()),
    industry: Type.Optional(Type.String()),
    linkedin: Type.Optional(Type.String()),
    snippets: Type.Optional(Type.Array(SnippetSchema)),
    title: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'SimilarCompanySearch' },
)

export type SimilarCompanySearch = Static<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
