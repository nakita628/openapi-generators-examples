import * as z from 'zod'

export const DestinationModelSchema = z
  .object({
    country: z
      .string()
      .meta({
        description:
          'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
      })
      .exactOptional(),
    os: z
      .string()
      .meta({ description: 'Please check the [supported OS list](#tag/OperatingSystems)' })
      .exactOptional(),
    url: z.string(),
  })
  .meta({ ref: 'DestinationModel' })

export type DestinationModel = z.infer<typeof DestinationModelSchema>

export const MetaTagModelSchema = z
  .object({ content: z.string(), name: z.string() })
  .meta({ ref: 'MetaTagModel' })

export type MetaTagModel = z.infer<typeof MetaTagModelSchema>

export const SnippetModelSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Please check the [supported snippets list](#tag/Snippets)' }),
    parameters: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'SnippetModel' })

export type SnippetModel = z.infer<typeof SnippetModelSchema>

export const AliasModelSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1595845801514] })
      .exactOptional(),
    destinations: z.array(DestinationModelSchema).exactOptional(),
    domainName: z
      .string()
      .meta({ examples: ['your.domain.com'] })
      .exactOptional(),
    metatags: z.array(MetaTagModelSchema).exactOptional(),
    name: z.string().meta({ examples: ['aBcDe012'] }),
    snippets: z.array(SnippetModelSchema).exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1595845801514] })
      .exactOptional(),
  })
  .meta({ ref: 'AliasModel' })

export type AliasModel = z.infer<typeof AliasModelSchema>

export const ClickModelSchema = z
  .object({
    alias: z.string().exactOptional(),
    aliasId: z.string().exactOptional(),
    browser: z.string().exactOptional(),
    country: z.string().exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    destination: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    os: z.string().exactOptional(),
    referrer: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
  })
  .meta({ ref: 'ClickModel' })

export type ClickModel = z.infer<typeof ClickModelSchema>

export const ClickModelPgSchema = z
  .object({
    accountId: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    aliasId: z.string().exactOptional(),
    browser: z.string().exactOptional(),
    country: z.string().exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    destination: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    id: z.int().exactOptional(),
    os: z.string().exactOptional(),
    referrer: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
  })
  .meta({ ref: 'ClickModelPg' })

export type ClickModelPg = z.infer<typeof ClickModelPgSchema>

export const ClicksFilterModelSchema = z
  .object({
    aliasId: z
      .string()
      .meta({ description: 'Alias Id', examples: ['aBcDe012'] })
      .exactOptional(),
    dateFrom: z
      .string()
      .meta({ description: 'date From', examples: ['2001-05-02'] })
      .exactOptional(),
    dateTo: z
      .string()
      .meta({ description: 'date To', examples: ['2001-05-02'] })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Domain name', examples: ['short.fyi'] })
      .exactOptional(),
    lastId: z
      .int()
      .meta({ description: 'last Id', examples: [100] })
      .exactOptional(),
  })
  .meta({ ref: 'ClicksFilterModel' })

export type ClicksFilterModel = z.infer<typeof ClicksFilterModelSchema>

export const CreateAliasModelSchema = z
  .object({
    destinations: z.array(DestinationModelSchema).exactOptional(),
    metatags: z.array(MetaTagModelSchema).exactOptional(),
    snippets: z.array(SnippetModelSchema).exactOptional(),
  })
  .meta({ ref: 'CreateAliasModel' })

export type CreateAliasModel = z.infer<typeof CreateAliasModelSchema>

export const CreateAliasResponseModelSchema = z
  .object({
    aliasName: z
      .string()
      .meta({ examples: ['aBcDe012'] })
      .exactOptional(),
    domainName: z
      .string()
      .meta({ examples: ['your.domain.com'] })
      .exactOptional(),
    shortUrl: z
      .string()
      .meta({ examples: ['https://your.domain.com/aBcDe012'] })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAliasResponseModel' })

export type CreateAliasResponseModel = z.infer<typeof CreateAliasResponseModelSchema>

export const GetAliasModelSchema = z
  .looseObject({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    domainName: z
      .string()
      .meta({ examples: ['your.domain.com'] })
      .exactOptional(),
    name: z.string().exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
        CreateAliasModelSchema.safeParse(value).success,
    ),
  )
  .meta({ ref: 'GetAliasModel' })

export type GetAliasModel = z.infer<typeof GetAliasModelSchema>

export const GetAliasesModelSchema = z
  .object({ aliases: z.array(z.string()).exactOptional(), lastId: z.string().exactOptional() })
  .meta({ ref: 'GetAliasesModel' })

export type GetAliasesModel = z.infer<typeof GetAliasesModelSchema>

export const GetClicksModelSchema = z
  .object({ clicks: z.array(ClickModelSchema).exactOptional(), lastId: z.string().exactOptional() })
  .meta({ ref: 'GetClicksModel' })

export type GetClicksModel = z.infer<typeof GetClicksModelSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
