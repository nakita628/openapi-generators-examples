import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArticleSchema = type({ 'link?': 'string', 'pubdate?': 'string', 'title?': 'string' })

export type Article = typeof ArticleSchema.infer

export const ContentProCompanySchema = type({
  'companyName?': 'string',
  'description?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

export type ContentProCompany = typeof ContentProCompanySchema.infer

export const ContentProSnippetsSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
})

export type ContentProSnippets = typeof ContentProSnippetsSchema.infer

export const InputCompanySchema = type({
  'companyName?': 'string',
  'country?': 'string',
  'employee?': 'string',
  'industry?': 'string',
  'linkedin?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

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
})

export type SimilarCompany = typeof SimilarCompanySchema.infer

export const SnippetSchema = type({
  'description?': 'string[]',
  'text?': 'string[]',
  'title?': 'string[]',
})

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
})

export type SimilarCompanySearch = typeof SimilarCompanySearchSchema.infer

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}

export const getContentproSearchHandler = defineHandler({
  query: {
    '~standard': type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'calls_per_month?': 'string',
      'count_remaining?': 'string',
      'data?': type(
        type({
          'article?': ArticleSchema,
          'company?': ContentProCompanySchema,
          'snippets?': ContentProSnippetsSchema,
        }),
      ).array(),
      'renewal_date?': 'string',
    })['~standard'],
  },
})

export const postContentproSimilarTextHandler = defineHandler({
  json: { '~standard': type({ text: type('string').describe('Any piece of text') })['~standard'] },
  response: {
    '~standard': type({
      'calls_per_month?': 'string',
      'count_remaining?': 'string',
      'data?': type(
        type({
          'article?': ArticleSchema,
          'company?': ContentProCompanySchema,
          'snippets?': ContentProSnippetsSchema,
        }),
      ).array(),
      'renewal_date?': 'string',
    })['~standard'],
  },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'calls_per_month?': 'string',
      'companies?': type(SimilarCompanySearchSchema).array(),
      'count_remaining?': 'string',
      'renewal_date?': 'string',
    })['~standard'],
  },
})

export const getSimilarHandler = defineHandler({
  query: {
    '~standard': type({
      link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'calls_per_month?': 'string',
      'companies?': type(SimilarCompanySchema).array(),
      'count_remaining?': 'string',
      'input_company?': InputCompanySchema,
      'renewal_date?': 'string',
    })['~standard'],
  },
})
