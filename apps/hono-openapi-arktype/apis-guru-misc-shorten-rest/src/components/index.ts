import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DestinationModelSchema = type({
  'country?': type('string').describe(
    'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
  ),
  'os?': type('string').describe('Please check the [supported OS list](#tag/OperatingSystems)'),
  url: 'string',
}).configure({ ref: 'DestinationModel' })

export type DestinationModel = typeof DestinationModelSchema.infer

export const MetaTagModelSchema = type({ content: 'string', name: 'string' }).configure({
  ref: 'MetaTagModel',
})

export type MetaTagModel = typeof MetaTagModelSchema.infer

export const SnippetModelSchema = type({
  id: type('string').describe('Please check the [supported snippets list](#tag/Snippets)'),
  'parameters?': type({ '[string]': 'string' }),
}).configure({ ref: 'SnippetModel' })

export type SnippetModel = typeof SnippetModelSchema.infer

export const AliasModelSchema = type({
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destinations?': type(DestinationModelSchema).array(),
  'domainName?': 'string',
  'metatags?': type(MetaTagModelSchema).array(),
  name: 'string',
  'snippets?': type(SnippetModelSchema).array(),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AliasModel' })

export type AliasModel = typeof AliasModelSchema.infer

export const ClickModelSchema = type({
  'alias?': 'string',
  'aliasId?': 'string',
  'browser?': 'string',
  'country?': 'string',
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destination?': 'string',
  'domain?': 'string',
  'os?': 'string',
  'referrer?': 'string',
  'userAgent?': 'string',
}).configure({ ref: 'ClickModel' })

export type ClickModel = typeof ClickModelSchema.infer

export const ClickModelPgSchema = type({
  'accountId?': 'string',
  'alias?': 'string',
  'aliasId?': 'string',
  'browser?': 'string',
  'country?': 'string',
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destination?': 'string',
  'domain?': 'string',
  'id?': 'number.integer',
  'os?': 'string',
  'referrer?': 'string',
  'userAgent?': 'string',
}).configure({ ref: 'ClickModelPg' })

export type ClickModelPg = typeof ClickModelPgSchema.infer

export const ClicksFilterModelSchema = type({
  'aliasId?': type('string').describe('Alias Id'),
  'dateFrom?': type('string').describe('date From'),
  'dateTo?': type('string').describe('date To'),
  'domain?': type('string').describe('Domain name'),
  'lastId?': type('number.integer').describe('last Id'),
}).configure({ ref: 'ClicksFilterModel' })

export type ClicksFilterModel = typeof ClicksFilterModelSchema.infer

export const CreateAliasModelSchema = type({
  'destinations?': type(DestinationModelSchema).array(),
  'metatags?': type(MetaTagModelSchema).array(),
  'snippets?': type(SnippetModelSchema).array(),
}).configure({ ref: 'CreateAliasModel' })

export type CreateAliasModel = typeof CreateAliasModelSchema.infer

export const CreateAliasResponseModelSchema = type({
  'aliasName?': 'string',
  'domainName?': 'string',
  'shortUrl?': 'string',
}).configure({ ref: 'CreateAliasResponseModel' })

export type CreateAliasResponseModel = typeof CreateAliasResponseModelSchema.infer

export const GetAliasModelSchema = type({
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'domainName?': 'string',
  'name?': 'string',
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
        CreateAliasModelSchema.allows(value),
    ),
  )
  .configure({ ref: 'GetAliasModel' })

export type GetAliasModel = typeof GetAliasModelSchema.infer

export const GetAliasesModelSchema = type({
  'aliases?': 'string[]',
  'lastId?': 'string',
}).configure({ ref: 'GetAliasesModel' })

export type GetAliasesModel = typeof GetAliasesModelSchema.infer

export const GetClicksModelSchema = type({
  'clicks?': type(ClickModelSchema).array(),
  'lastId?': 'string',
}).configure({ ref: 'GetClicksModel' })

export type GetClicksModel = typeof GetClicksModelSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
