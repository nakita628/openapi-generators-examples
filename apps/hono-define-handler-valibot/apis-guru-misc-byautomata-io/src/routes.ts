import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArticleSchema = v.partial(
  v.object({ link: v.string(), pubdate: v.string(), title: v.string() }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ContentProCompanySchema = v.partial(
  v.object({
    companyName: v.string(),
    description: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type ContentProCompany = v.InferOutput<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = v.partial(
  v.object({
    description: v.array(v.string()),
    text: v.array(v.string()),
    title: v.array(v.string()),
  }),
)

export type ContentProSnippets = v.InferOutput<typeof ContentProSnippetsSchema>

export const InputCompanySchema = v.partial(
  v.object({
    companyName: v.string(),
    country: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type InputCompany = v.InferOutput<typeof InputCompanySchema>

export const SimilarCompanySchema = v.partial(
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
)

export type SimilarCompany = v.InferOutput<typeof SimilarCompanySchema>

export const SnippetSchema = v.partial(
  v.object({
    description: v.array(v.string()),
    text: v.array(v.string()),
    title: v.array(v.string()),
  }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const SimilarCompanySearchSchema = v.partial(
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
)

export type SimilarCompanySearch = v.InferOutput<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}

export const getContentproSearchHandler = defineHandler({
  query: v.object({
    terms: v.pipe(
      v.looseObject({
        link: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            ),
          ),
        ),
      }),
      v.check((input) => ['terms'].every((key) => key in input)),
    ),
  }),
  response: v.partial(
    v.object({
      calls_per_month: v.string(),
      count_remaining: v.string(),
      data: v.array(
        v.partial(
          v.object({
            article: ArticleSchema,
            company: ContentProCompanySchema,
            snippets: ContentProSnippetsSchema,
          }),
        ),
      ),
      renewal_date: v.string(),
    }),
  ),
})

export const postContentproSimilarTextHandler = defineHandler({
  json: v.object({ text: v.pipe(v.string(), v.description('Any piece of text')) }),
  response: v.partial(
    v.object({
      calls_per_month: v.string(),
      count_remaining: v.string(),
      data: v.array(
        v.partial(
          v.object({
            article: ArticleSchema,
            company: ContentProCompanySchema,
            snippets: ContentProSnippetsSchema,
          }),
        ),
      ),
      renewal_date: v.string(),
    }),
  ),
})

export const getSearchHandler = defineHandler({
  query: v.object({
    terms: v.pipe(
      v.looseObject({
        link: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            ),
          ),
        ),
      }),
      v.check((input) => ['terms'].every((key) => key in input)),
    ),
    page: v.optional(
      v.pipe(
        v.looseObject({
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              ),
            ),
          ),
        }),
        v.check((input) => ['page'].every((key) => key in input)),
      ),
      '0',
    ),
  }),
  response: v.partial(
    v.object({
      calls_per_month: v.string(),
      companies: v.array(SimilarCompanySearchSchema),
      count_remaining: v.string(),
      renewal_date: v.string(),
    }),
  ),
})

export const getSimilarHandler = defineHandler({
  query: v.object({
    link: v.object({
      link: v.pipe(v.string(), v.description('Any company website. Ex. apple.com')),
    }),
    page: v.optional(
      v.pipe(
        v.looseObject({
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
              ),
            ),
          ),
        }),
        v.check((input) => ['page'].every((key) => key in input)),
      ),
      '0',
    ),
  }),
  response: v.partial(
    v.object({
      calls_per_month: v.string(),
      companies: v.array(SimilarCompanySchema),
      count_remaining: v.string(),
      input_company: InputCompanySchema,
      renewal_date: v.string(),
    }),
  ),
})
