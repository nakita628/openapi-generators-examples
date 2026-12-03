import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArticleSchema = type({
  'link?': 'string',
  'pubdate?': 'string',
  'title?': 'string',
}).configure({ ref: 'Article' })

export type Article = typeof ArticleSchema.infer

export const ContentProCompanySchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
}).configure({ ref: 'ContentProCompany' })

export type ContentProCompany = typeof ContentProCompanySchema.infer

export const ContentProSnippetsSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
}).configure({ ref: 'ContentProSnippets' })

export type ContentProSnippets = typeof ContentProSnippetsSchema.infer

export const InputCompanySchema = type({
  'companyName?': 'string',
  'country?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
}).configure({ ref: 'InputCompany' })

export type InputCompany = typeof InputCompanySchema.infer

export const SimilarCompanySchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'title?': 'string',
  'twitter?': 'string',
  'website?': 'string',
}).configure({ ref: 'SimilarCompany' })

export type SimilarCompany = typeof SimilarCompanySchema.infer

export const SnippetSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
}).configure({ ref: 'Snippet' })

export type Snippet = typeof SnippetSchema.infer

export const SimilarCompanySearchSchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'snippets?': type(SnippetSchema).array(),
  'title?': 'string',
  'twitter?': 'string',
  'website?': 'string',
}).configure({ ref: 'SimilarCompanySearch' })

export type SimilarCompanySearch = typeof SimilarCompanySearchSchema.infer

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
