import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArticleSchema = z.object({
  link: z.string().exactOptional(),
  pubdate: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type Article = z.infer<typeof ArticleSchema>

export const ContentProCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type ContentProCompany = z.infer<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = z.object({
  description: z.array(z.string()).exactOptional(),
  text: z.array(z.string()).exactOptional(),
  title: z.array(z.string()).exactOptional(),
})

export type ContentProSnippets = z.infer<typeof ContentProSnippetsSchema>

export const InputCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  country: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type InputCompany = z.infer<typeof InputCompanySchema>

export const SimilarCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  title: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type SimilarCompany = z.infer<typeof SimilarCompanySchema>

export const SnippetSchema = z.object({
  description: z.array(z.string()).exactOptional(),
  text: z.array(z.string()).exactOptional(),
  title: z.array(z.string()).exactOptional(),
})

export type Snippet = z.infer<typeof SnippetSchema>

export const SimilarCompanySearchSchema = z.object({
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

export type SimilarCompanySearch = z.infer<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}

export const getContentproSearchHandler = defineHandler({
  query: z.object({
    terms: z
      .looseObject({
        link: z
          .string()
          .meta({
            description:
              'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          })
          .exactOptional(),
      })
      .refine((val) => ['terms'].every((key) => key in val)),
  }),
  response: z.object({
    calls_per_month: z.string().exactOptional(),
    count_remaining: z.string().exactOptional(),
    data: z
      .array(
        z.object({
          article: ArticleSchema.exactOptional(),
          company: ContentProCompanySchema.exactOptional(),
          snippets: ContentProSnippetsSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    renewal_date: z.string().exactOptional(),
  }),
})

export const postContentproSimilarTextHandler = defineHandler({
  json: z.object({ text: z.string().meta({ description: 'Any piece of text' }) }),
  response: z.object({
    calls_per_month: z.string().exactOptional(),
    count_remaining: z.string().exactOptional(),
    data: z
      .array(
        z.object({
          article: ArticleSchema.exactOptional(),
          company: ContentProCompanySchema.exactOptional(),
          snippets: ContentProSnippetsSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    renewal_date: z.string().exactOptional(),
  }),
})

export const getSearchHandler = defineHandler({
  query: z.object({
    terms: z
      .looseObject({
        link: z
          .string()
          .meta({
            description:
              'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          })
          .exactOptional(),
      })
      .refine((val) => ['terms'].every((key) => key in val)),
    page: z
      .looseObject({
        link: z
          .string()
          .meta({
            description:
              'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
          })
          .exactOptional(),
      })
      .refine((val) => ['page'].every((key) => key in val))
      .default('0')
      .exactOptional(),
  }),
  response: z.object({
    calls_per_month: z.string().exactOptional(),
    companies: z.array(SimilarCompanySearchSchema).exactOptional(),
    count_remaining: z.string().exactOptional(),
    renewal_date: z.string().exactOptional(),
  }),
})

export const getSimilarHandler = defineHandler({
  query: z.object({
    link: z.object({
      link: z.string().meta({ description: 'Any company website. Ex. apple.com' }),
    }),
    page: z
      .looseObject({
        link: z
          .string()
          .meta({
            description:
              'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
          })
          .exactOptional(),
      })
      .refine((val) => ['page'].every((key) => key in val))
      .default('0')
      .exactOptional(),
  }),
  response: z.object({
    calls_per_month: z.string().exactOptional(),
    companies: z.array(SimilarCompanySchema).exactOptional(),
    count_remaining: z.string().exactOptional(),
    input_company: InputCompanySchema.exactOptional(),
    renewal_date: z.string().exactOptional(),
  }),
})
