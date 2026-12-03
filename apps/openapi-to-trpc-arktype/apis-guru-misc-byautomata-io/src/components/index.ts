import { type } from 'arktype'

export const ArticleSchema = type({ 'link?': 'string', 'pubdate?': 'string', 'title?': 'string' })

export type ArticleSchema = typeof ArticleSchema.infer

export const ContentProCompanySchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

export type ContentProCompanySchema = typeof ContentProCompanySchema.infer

export const ContentProSnippetsSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
})

export type ContentProSnippetsSchema = typeof ContentProSnippetsSchema.infer

export const InputCompanySchema = type({
  'companyName?': 'string',
  'country?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

export type InputCompanySchema = typeof InputCompanySchema.infer

export const SimilarCompanySchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'title?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

export type SimilarCompanySchema = typeof SimilarCompanySchema.infer

export const SnippetSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
})

export type SnippetSchema = typeof SnippetSchema.infer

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
})

export type SimilarCompanySearchSchema = typeof SimilarCompanySearchSchema.infer
