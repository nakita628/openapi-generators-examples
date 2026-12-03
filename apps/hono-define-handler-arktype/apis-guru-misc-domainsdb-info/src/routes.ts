import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const APIKeyInfoSchema = type({
  'customer_email?': type('string').describe('State'),
  'customer_name?': type('string').describe('State'),
  'expires?': type('string').describe('State'),
  'item_id?': type('string').describe('State'),
  'item_name?': type('string').describe('State'),
  'license?': type('string').describe('State'),
  'license_limit?': type('string').describe('State'),
  'price_id?': type('string').describe('State'),
  'success?': type('string').describe('State'),
})

export type APIKeyInfo = typeof APIKeyInfoSchema.infer

export const MXRecordsSchema = type({
  'exchange?': type('string').describe('MX domain'),
  'priority?': 'number.integer',
})

export type MXRecords = typeof MXRecordsSchema.infer

export const DomainsSchema = type({
  'A?': type(type('string').describe('A record')).array(),
  'CNAME?': type(type('string').describe('CNAME record')).array(),
  'MX?': type(MXRecordsSchema).array(),
  'NS?': type(type('string').describe('NS record')).array(),
  'TXT?': type(type('string').describe('TXT record')).array(),
  'country?': type('string').describe('Hosting Country'),
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Domain creation date'),
  'domain?': type('string').describe('Domain name'),
  'isDead?': type('string').describe('If Domain is Dead'),
  'update_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Domain last update date'),
})

export type Domains = typeof DomainsSchema.infer

export const ResponseParametersSchema = type({
  'next_page?': type('string').describe('Next page id'),
  time: type('string').describe('Time took'),
  'total?': type('number.integer').describe('Total days reported'),
})

export type ResponseParameters = typeof ResponseParametersSchema.infer

export const SearchResultsSchema = type(ResponseParametersSchema).and(
  type({ 'domains?': type(DomainsSchema).array() }),
)

export type SearchResults = typeof SearchResultsSchema.infer

export const UpdateModelSchema = type({
  'added?': type('string').describe('Updates added list'),
  'added_download?': type('string').describe('Download link for added'),
  'date?': type('string').describe('Update date'),
  'deleted?': type('string').describe('Updates deleted list'),
  'deleted_download?': type('string').describe('Download link for deleted'),
})

export type UpdateModel = typeof UpdateModelSchema.infer

export const ZoneInfoSchema = type({
  'description?': type(type('string').describe('Sub TLDs included')).array(),
  'in_bundles?': type(type('string').describe('Sub TLDs included')).array(),
  'includes?': type(type('string').describe('Sub TLDs included')).array(),
  type: type('string').describe('TLD type'),
  zone: type('string').describe('TLD name'),
})

export type ZoneInfo = typeof ZoneInfoSchema.infer

export const ZoneStatisticsSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Report Date'),
  dec: type('number.integer').describe('Increase'),
  inc: type('number.integer').describe('Decrease'),
  total: type('number.integer').describe('Total number of records'),
  zone: type('string').describe('TLD name'),
})

export type ZoneStatistics = typeof ZoneStatisticsSchema.infer

export const ZoneStatsSchema = type(ResponseParametersSchema).and(
  type({ 'statistics?': type(ZoneStatisticsSchema).array() }),
)

export type ZoneStats = typeof ZoneStatsSchema.infer

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const getDomainsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'date?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': 'string',
      'zone?': 'string',
      'country?': 'string',
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': 'string',
      'NS?': 'string',
      'CNAME?': 'string',
      'MX?': 'string',
      'TXT?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getDomainsTldZoneIdHandler = defineHandler({
  param: { '~standard': type({ zone_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'date?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': 'string',
      'country?': 'string',
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': 'string',
      'NS?': 'string',
      'CNAME?': 'string',
      'MX?': 'string',
      'TXT?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getDomainsTldZoneIdDownloadHandler = defineHandler({
  param: { '~standard': type({ zone_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string', 'date?': 'string' })['~standard'] },
})

export const getDomainsTldZoneIdSearchHandler = defineHandler({
  param: { '~standard': type({ zone_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'date?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': 'string',
      'country?': 'string',
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': 'string',
      'NS?': 'string',
      'CNAME?': 'string',
      'MX?': 'string',
      'TXT?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getDomainsUpdatesAddedHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'date?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getDomainsUpdatesAddedDownloadHandler = defineHandler({
  query: { '~standard': type({ 'api_key?': 'string', 'date?': 'string' })['~standard'] },
})

export const getDomainsUpdatesDeletedHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'date?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getDomainsUpdatesDeletedDownloadHandler = defineHandler({
  query: { '~standard': type({ 'api_key?': 'string', 'date?': 'string' })['~standard'] },
})

export const getDomainsUpdatesListHandler = defineHandler({
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': UpdateModelSchema['~standard'] },
})

export const getInfoApiHandler = defineHandler({
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': APIKeyInfoSchema['~standard'] },
})

export const getInfoStatIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ZoneStatsSchema).array()['~standard'] },
})

export const getInfoStatZoneHandler = defineHandler({
  param: { '~standard': type({ zone: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ZoneStatsSchema['~standard'] },
})

export const getInfoTldIndexHandler = defineHandler({
  response: { '~standard': type(ZoneInfoSchema).array()['~standard'] },
})

export const getInfoTldZoneHandler = defineHandler({
  param: { '~standard': type({ zone: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ZoneInfoSchema['~standard'] },
})
