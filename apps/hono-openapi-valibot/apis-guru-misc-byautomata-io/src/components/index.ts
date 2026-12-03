import * as v from 'valibot'

export const ArticleSchema = v.pipe(
  v.partial(v.object({ link: v.string(), pubdate: v.string(), title: v.string() })),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ContentProCompanySchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.string(),
      description: v.string(),
      employee: v.string(),
      industry: v.string(),
      linkedin: v.string(),
      twitter: v.string(),
      website: v.string(),
    }),
  ),
  v.metadata({ ref: 'ContentProCompany' }),
)

export type ContentProCompany = v.InferOutput<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = v.pipe(
  v.partial(
    v.object({
      description: v.array(v.string()),
      text: v.array(v.string()),
      title: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ContentProSnippets' }),
)

export type ContentProSnippets = v.InferOutput<typeof ContentProSnippetsSchema>

export const InputCompanySchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.string(),
      country: v.string(),
      employee: v.string(),
      industry: v.string(),
      linkedin: v.string(),
      twitter: v.string(),
      website: v.string(),
    }),
  ),
  v.metadata({ ref: 'InputCompany' }),
)

export type InputCompany = v.InferOutput<typeof InputCompanySchema>

export const SimilarCompanySchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.string(),
      description: v.string(),
      employee: v.string(),
      industry: v.string(),
      linkedin: v.string(),
      title: v.string(),
      twitter: v.string(),
      website: v.string(),
    }),
  ),
  v.metadata({ ref: 'SimilarCompany' }),
)

export type SimilarCompany = v.InferOutput<typeof SimilarCompanySchema>

export const SnippetSchema = v.pipe(
  v.partial(
    v.object({
      description: v.array(v.string()),
      text: v.array(v.string()),
      title: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'Snippet' }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const SimilarCompanySearchSchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.string(),
      description: v.string(),
      employee: v.string(),
      industry: v.string(),
      linkedin: v.string(),
      snippets: v.array(SnippetSchema),
      title: v.string(),
      twitter: v.string(),
      website: v.string(),
    }),
  ),
  v.metadata({ ref: 'SimilarCompanySearch' }),
)

export type SimilarCompanySearch = v.InferOutput<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
