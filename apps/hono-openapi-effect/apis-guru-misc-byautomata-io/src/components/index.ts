import { Schema } from 'effect'

export const ArticleSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
  pubdate: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Article' })

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ContentProCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ContentProCompany' })

export type ContentProCompany = Schema.Schema.Type<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'ContentProSnippets' })

export type ContentProSnippets = Schema.Schema.Type<typeof ContentProSnippetsSchema>

export const InputCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InputCompany' })

export type InputCompany = Schema.Schema.Type<typeof InputCompanySchema>

export const SimilarCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SimilarCompany' })

export type SimilarCompany = Schema.Schema.Type<typeof SimilarCompanySchema>

export const SnippetSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'Snippet' })

export type Snippet = Schema.Schema.Type<typeof SnippetSchema>

export const SimilarCompanySearchSchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  snippets: Schema.optionalKey(Schema.Array(SnippetSchema)),
  title: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SimilarCompanySearch' })

export type SimilarCompanySearch = Schema.Schema.Type<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
