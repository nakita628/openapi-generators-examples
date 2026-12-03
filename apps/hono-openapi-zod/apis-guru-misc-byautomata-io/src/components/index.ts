import * as z from 'zod'

export const ArticleSchema = z
  .object({
    link: z.string().exactOptional(),
    pubdate: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'Article' })

export type Article = z.infer<typeof ArticleSchema>

export const ContentProCompanySchema = z
  .object({
    companyName: z.string().exactOptional(),
    description: z.string().exactOptional(),
    employee: z.string().exactOptional(),
    industry: z.string().exactOptional(),
    linkedin: z.string().exactOptional(),
    twitter: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ ref: 'ContentProCompany' })

export type ContentProCompany = z.infer<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = z
  .object({
    description: z.array(z.string()).exactOptional(),
    text: z.array(z.string()).exactOptional(),
    title: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ContentProSnippets' })

export type ContentProSnippets = z.infer<typeof ContentProSnippetsSchema>

export const InputCompanySchema = z
  .object({
    companyName: z.string().exactOptional(),
    country: z.string().exactOptional(),
    employee: z.string().exactOptional(),
    industry: z.string().exactOptional(),
    linkedin: z.string().exactOptional(),
    twitter: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ ref: 'InputCompany' })

export type InputCompany = z.infer<typeof InputCompanySchema>

export const SimilarCompanySchema = z
  .object({
    companyName: z.string().exactOptional(),
    description: z.string().exactOptional(),
    employee: z.string().exactOptional(),
    industry: z.string().exactOptional(),
    linkedin: z.string().exactOptional(),
    title: z.string().exactOptional(),
    twitter: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ ref: 'SimilarCompany' })

export type SimilarCompany = z.infer<typeof SimilarCompanySchema>

export const SnippetSchema = z
  .object({
    description: z.array(z.string()).exactOptional(),
    text: z.array(z.string()).exactOptional(),
    title: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'Snippet' })

export type Snippet = z.infer<typeof SnippetSchema>

export const SimilarCompanySearchSchema = z
  .object({
    companyName: z.string().exactOptional(),
    description: z.string().exactOptional(),
    employee: z.string().exactOptional(),
    industry: z.string().exactOptional(),
    linkedin: z.string().exactOptional(),
    snippets: z.array(SnippetSchema).exactOptional(),
    title: z.string().exactOptional(),
    twitter: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ ref: 'SimilarCompanySearch' })

export type SimilarCompanySearch = z.infer<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
