import { Schema } from 'effect'

export const ArticleSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
  pubdate: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type ArticleSchema = Schema.Schema.Type<typeof ArticleSchema>

export const ContentProCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

export type ContentProCompanySchema = Schema.Schema.Type<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ContentProSnippetsSchema = Schema.Schema.Type<typeof ContentProSnippetsSchema>

export const InputCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

export type InputCompanySchema = Schema.Schema.Type<typeof InputCompanySchema>

export const SimilarCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

export type SimilarCompanySchema = Schema.Schema.Type<typeof SimilarCompanySchema>

export const SnippetSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SnippetSchema = Schema.Schema.Type<typeof SnippetSchema>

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
})

export type SimilarCompanySearchSchema = Schema.Schema.Type<typeof SimilarCompanySearchSchema>
