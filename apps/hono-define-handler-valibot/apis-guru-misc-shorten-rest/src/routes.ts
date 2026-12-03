import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DestinationModelSchema = v.object({
  country: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
      ),
    ),
  ),
  os: v.optional(
    v.pipe(
      v.string(),
      v.description('Please check the [supported OS list](#tag/OperatingSystems)'),
    ),
  ),
  url: v.string(),
})

export type DestinationModel = v.InferOutput<typeof DestinationModelSchema>

export const MetaTagModelSchema = v.object({ content: v.string(), name: v.string() })

export type MetaTagModel = v.InferOutput<typeof MetaTagModelSchema>

export const SnippetModelSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Please check the [supported snippets list](#tag/Snippets)'),
  ),
  parameters: v.optional(v.record(v.string(), v.string())),
})

export type SnippetModel = v.InferOutput<typeof SnippetModelSchema>

export const AliasModelSchema = v.object({
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1595845801514] }),
    ),
  ),
  destinations: v.optional(v.array(DestinationModelSchema)),
  domainName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['your.domain.com'] }))),
  metatags: v.optional(v.array(MetaTagModelSchema)),
  name: v.pipe(v.string(), v.metadata({ examples: ['aBcDe012'] })),
  snippets: v.optional(v.array(SnippetModelSchema)),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1595845801514] }),
    ),
  ),
})

export type AliasModel = v.InferOutput<typeof AliasModelSchema>

export const ClickModelSchema = v.partial(
  v.object({
    alias: v.string(),
    aliasId: v.string(),
    browser: v.string(),
    country: v.string(),
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    destination: v.string(),
    domain: v.string(),
    os: v.string(),
    referrer: v.string(),
    userAgent: v.string(),
  }),
)

export type ClickModel = v.InferOutput<typeof ClickModelSchema>

export const ClickModelPgSchema = v.partial(
  v.object({
    accountId: v.string(),
    alias: v.string(),
    aliasId: v.string(),
    browser: v.string(),
    country: v.string(),
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    destination: v.string(),
    domain: v.string(),
    id: v.pipe(v.number(), v.integer()),
    os: v.string(),
    referrer: v.string(),
    userAgent: v.string(),
  }),
)

export type ClickModelPg = v.InferOutput<typeof ClickModelPgSchema>

export const ClicksFilterModelSchema = v.partial(
  v.object({
    aliasId: v.pipe(v.string(), v.description('Alias Id'), v.metadata({ examples: ['aBcDe012'] })),
    dateFrom: v.pipe(
      v.string(),
      v.description('date From'),
      v.metadata({ examples: ['2001-05-02'] }),
    ),
    dateTo: v.pipe(v.string(), v.description('date To'), v.metadata({ examples: ['2001-05-02'] })),
    domain: v.pipe(
      v.string(),
      v.description('Domain name'),
      v.metadata({ examples: ['short.fyi'] }),
    ),
    lastId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('last Id'),
      v.metadata({ examples: [100] }),
    ),
  }),
)

export type ClicksFilterModel = v.InferOutput<typeof ClicksFilterModelSchema>

export const CreateAliasModelSchema = v.partial(
  v.object({
    destinations: v.array(DestinationModelSchema),
    metatags: v.array(MetaTagModelSchema),
    snippets: v.array(SnippetModelSchema),
  }),
)

export type CreateAliasModel = v.InferOutput<typeof CreateAliasModelSchema>

export const CreateAliasResponseModelSchema = v.partial(
  v.object({
    aliasName: v.pipe(v.string(), v.metadata({ examples: ['aBcDe012'] })),
    domainName: v.pipe(v.string(), v.metadata({ examples: ['your.domain.com'] })),
    shortUrl: v.pipe(v.string(), v.metadata({ examples: ['https://your.domain.com/aBcDe012'] })),
  }),
)

export type CreateAliasResponseModel = v.InferOutput<typeof CreateAliasResponseModelSchema>

export const GetAliasModelSchema = v.pipe(
  v.partial(
    v.looseObject({
      createdAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      domainName: v.pipe(v.string(), v.metadata({ examples: ['your.domain.com'] })),
      name: v.string(),
      updatedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
        v.safeParse(CreateAliasModelSchema, value).success,
    ),
  ),
)

export type GetAliasModel = v.InferOutput<typeof GetAliasModelSchema>

export const GetAliasesModelSchema = v.partial(
  v.object({ aliases: v.array(v.string()), lastId: v.string() }),
)

export type GetAliasesModel = v.InferOutput<typeof GetAliasesModelSchema>

export const GetClicksModelSchema = v.partial(
  v.object({ clicks: v.array(ClickModelSchema), lastId: v.string() }),
)

export type GetClicksModel = v.InferOutput<typeof GetClicksModelSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getAliasesHandler = defineHandler({
  query: v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
  response: AliasModelSchema,
})

export const putAliasesHandler = defineHandler({
  query: v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
  json: CreateAliasModelSchema,
})

export const postAliasesHandler = defineHandler({
  query: v.object({
    domainName: v.optional(v.string(), 'short.fyi'),
    aliasName: v.optional(v.string(), '@rnd'),
  }),
  json: CreateAliasModelSchema,
  response: CreateAliasResponseModelSchema,
})

export const deleteAliasesHandler = defineHandler({
  query: v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
})

export const getAliasesAllHandler = defineHandler({
  query: v.object({
    domainName: v.optional(v.string(), 'short.fyi'),
    continueFrom: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: GetAliasesModelSchema,
})

export const getClicksHandler = defineHandler({
  query: v.object({
    continueFrom: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: GetClicksModelSchema,
})

export const postClicksPgHandler = defineHandler({
  json: ClicksFilterModelSchema,
  response: ClickModelPgSchema,
})
