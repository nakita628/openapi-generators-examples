import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DestinationModelSchema = type({
  'country?': type('string').describe(
    'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
  ),
  'os?': type('string').describe('Please check the [supported OS list](#tag/OperatingSystems)'),
  url: 'string',
})

export type DestinationModel = typeof DestinationModelSchema.infer

export const MetaTagModelSchema = type({ content: 'string', name: 'string' })

export type MetaTagModel = typeof MetaTagModelSchema.infer

export const SnippetModelSchema = type({
  id: type('string').describe('Please check the [supported snippets list](#tag/Snippets)'),
  'parameters?': type({ '[string]': 'string' }),
})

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
})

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
})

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
})

export type ClickModelPg = typeof ClickModelPgSchema.infer

export const ClicksFilterModelSchema = type({
  'aliasId?': type('string').describe('Alias Id'),
  'dateFrom?': type('string').describe('date From'),
  'dateTo?': type('string').describe('date To'),
  'domain?': type('string').describe('Domain name'),
  'lastId?': type('number.integer').describe('last Id'),
})

export type ClicksFilterModel = typeof ClicksFilterModelSchema.infer

export const CreateAliasModelSchema = type({
  'destinations?': type(DestinationModelSchema).array(),
  'metatags?': type(MetaTagModelSchema).array(),
  'snippets?': type(SnippetModelSchema).array(),
})

export type CreateAliasModel = typeof CreateAliasModelSchema.infer

export const CreateAliasResponseModelSchema = type({
  'aliasName?': 'string',
  'domainName?': 'string',
  'shortUrl?': 'string',
})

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
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
      CreateAliasModelSchema.allows(value),
  ),
)

export type GetAliasModel = typeof GetAliasModelSchema.infer

export const GetAliasesModelSchema = type({ 'aliases?': 'string[]', 'lastId?': 'string' })

export type GetAliasesModel = typeof GetAliasesModelSchema.infer

export const GetClicksModelSchema = type({
  'clicks?': type(ClickModelSchema).array(),
  'lastId?': 'string',
})

export type GetClicksModel = typeof GetClicksModelSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getAliasesHandler = defineHandler({
  query: { '~standard': type({ 'domainName?': 'string', aliasName: 'string' })['~standard'] },
  response: { '~standard': AliasModelSchema['~standard'] },
})

export const putAliasesHandler = defineHandler({
  query: { '~standard': type({ 'domainName?': 'string', aliasName: 'string' })['~standard'] },
  json: { '~standard': CreateAliasModelSchema['~standard'] },
})

export const postAliasesHandler = defineHandler({
  query: { '~standard': type({ 'domainName?': 'string', 'aliasName?': 'string' })['~standard'] },
  json: { '~standard': CreateAliasModelSchema['~standard'] },
  response: { '~standard': CreateAliasResponseModelSchema['~standard'] },
})

export const deleteAliasesHandler = defineHandler({
  query: { '~standard': type({ 'domainName?': 'string', aliasName: 'string' })['~standard'] },
})

export const getAliasesAllHandler = defineHandler({
  query: {
    '~standard': type({
      'domainName?': 'string',
      'continueFrom?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': GetAliasesModelSchema['~standard'] },
})

export const getClicksHandler = defineHandler({
  query: {
    '~standard': type({
      'continueFrom?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': GetClicksModelSchema['~standard'] },
})

export const postClicksPgHandler = defineHandler({
  json: { '~standard': ClicksFilterModelSchema['~standard'] },
  response: { '~standard': ClickModelPgSchema['~standard'] },
})
