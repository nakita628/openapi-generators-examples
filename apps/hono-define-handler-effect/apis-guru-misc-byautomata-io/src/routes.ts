import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ArticleSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
  pubdate: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ContentProCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

export type ContentProCompany = Schema.Schema.Type<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ContentProSnippets = Schema.Schema.Type<typeof ContentProSnippetsSchema>

export const InputCompanySchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  employee: Schema.optionalKey(Schema.String),
  industry: Schema.optionalKey(Schema.String),
  linkedin: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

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
})

export type SimilarCompany = Schema.Schema.Type<typeof SimilarCompanySchema>

export const SnippetSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.Array(Schema.String)),
})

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
})

export type SimilarCompanySearch = Schema.Schema.Type<typeof SimilarCompanySearchSchema>

export const ApiKeySecurityScheme = {
  description:
    'All Automata API endpoints require an API key distributed by Automata. Retrieve an API key at https://apis.byautomata.io for the /similar and /search endpoints. The ContentPro API endpoints are not included in the standard Market Intelligence API plans. Contact support@byautomata.io for access.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}

export const getContentproSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      terms: Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      calls_per_month: Schema.optionalKey(Schema.String),
      count_remaining: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            article: Schema.optionalKey(ArticleSchema),
            company: Schema.optionalKey(ContentProCompanySchema),
            snippets: Schema.optionalKey(ContentProSnippetsSchema),
          }),
        ),
      ),
      renewal_date: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postContentproSimilarTextHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ text: Schema.String.annotate({ description: 'Any piece of text' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      calls_per_month: Schema.optionalKey(Schema.String),
      count_remaining: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            article: Schema.optionalKey(ArticleSchema),
            company: Schema.optionalKey(ContentProCompanySchema),
            snippets: Schema.optionalKey(ContentProSnippetsSchema),
          }),
        ),
      ),
      renewal_date: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      terms: Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
      page: Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['page'].every((key) => key in input)))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      calls_per_month: Schema.optionalKey(Schema.String),
      companies: Schema.optionalKey(Schema.Array(SimilarCompanySearchSchema)),
      count_remaining: Schema.optionalKey(Schema.String),
      renewal_date: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSimilarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      link: Schema.Struct({
        link: Schema.String.annotate({ description: 'Any company website. Ex. apple.com' }),
      }),
      page: Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['page'].every((key) => key in input)))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      calls_per_month: Schema.optionalKey(Schema.String),
      companies: Schema.optionalKey(Schema.Array(SimilarCompanySchema)),
      count_remaining: Schema.optionalKey(Schema.String),
      input_company: Schema.optionalKey(InputCompanySchema),
      renewal_date: Schema.optionalKey(Schema.String),
    }),
  ),
})
