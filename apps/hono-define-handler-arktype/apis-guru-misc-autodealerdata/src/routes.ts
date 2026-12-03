import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BasicModelStatsSchema = type({
  average: 'number',
  median: 'number',
  name: 'string',
  pVariance: 'number',
  stdDev: 'number',
})

export type BasicModelStats = typeof BasicModelStatsSchema.infer

export const BasicModelStatsRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(BasicModelStatsSchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type BasicModelStatsResp = typeof BasicModelStatsRespSchema.infer

export const BooleanRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: 'boolean',
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type BooleanResp = typeof BooleanRespSchema.infer

export const BrandRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: 'string[]',
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type BrandResp = typeof BrandRespSchema.infer

export const BucketEntrySchema = type({
  bucket: 'number',
  modelName: 'string',
  percentOfMarket: 'number',
})

export type BucketEntry = typeof BucketEntrySchema.infer

export const BucketRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(BucketEntrySchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type BucketResp = typeof BucketRespSchema.infer

export const DealershipDataSchema = type({
  address: 'string',
  dealerName: 'string',
  ids: 'number.integer[]',
  state: 'string',
  zipCode: 'number.integer',
})

export type DealershipData = typeof DealershipDataSchema.infer

export const DealershipDataPaginatedSchema = type({
  dealers: type(DealershipDataSchema).array(),
  maxPages: 'number.integer',
  page: 'number.integer',
})

export type DealershipDataPaginated = typeof DealershipDataPaginatedSchema.infer

export const DealershipDataPaginatedRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: DealershipDataPaginatedSchema,
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type DealershipDataPaginatedResp = typeof DealershipDataPaginatedRespSchema.infer

export const DealershipDataRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(DealershipDataSchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type DealershipDataResp = typeof DealershipDataRespSchema.infer

export const EndpointListSchema = type({ 'endPoints?': 'string[]' })

export type EndpointList = typeof EndpointListSchema.infer

export const GenericResponseSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  'data?': 'unknown',
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type GenericResponse = typeof GenericResponseSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const VehHistorySchema = type({
  dealerName: 'string',
  firstSeen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  lastSeen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  miles: 'number.integer',
  new: 'boolean',
  price: 'number',
  state: 'string',
  zip: 'number.integer',
})

export type VehHistory = typeof VehHistorySchema.infer

export const VehHistoryDataSchema = type({ data: type(VehHistorySchema).array(), vin: 'string' })

export type VehHistoryData = typeof VehHistoryDataSchema.infer

export const HistoryRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: VehHistoryDataSchema,
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type HistoryResp = typeof HistoryRespSchema.infer

export const JSONWebTokenSchema = type({
  'createdOn?': 'number.integer',
  'expires?': 'number.integer',
  token: 'string',
})

export type JSONWebToken = typeof JSONWebTokenSchema.infer

export const ListingSchema = type({
  askPrice: 'number',
  brandName: 'string',
  'color?': 'string',
  dealerID: 'number.integer',
  firstSeen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'interiorColor?': 'string',
  isNew: 'boolean',
  lastSeen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'mileage?': 'number',
  modelName: 'string',
  msrp: 'number',
  vin: 'string',
  'vinDecode?': type({}),
  year: 'number',
})

export type Listing = typeof ListingSchema.infer

export const ListingRespPaginatedSchema = type({
  listings: type(ListingSchema).array(),
  maxPages: 'number.integer',
  page: 'number.integer',
})

export type ListingRespPaginated = typeof ListingRespPaginatedSchema.infer

export const ListingRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: ListingRespPaginatedSchema,
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type ListingResp = typeof ListingRespSchema.infer

export const ModelDictSchema = type({ modelName: 'string' })

export type ModelDict = typeof ModelDictSchema.infer

export const ModelRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(ModelDictSchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type ModelResp = typeof ModelRespSchema.infer

export const ModelYearDistEntrySchema = type({
  brandName: 'string',
  modelName: 'string',
  percentOfMarket: 'number',
  year: 'number.integer',
})

export type ModelYearDistEntry = typeof ModelYearDistEntrySchema.infer

export const ModelYearDistRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(ModelYearDistEntrySchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type ModelYearDistResp = typeof ModelYearDistRespSchema.infer

export const RegionRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: 'string[]',
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type RegionResp = typeof RegionRespSchema.infer

export const SimilarSalePriceDataSchema = type({
  daysBack: 'number.integer',
  mileCount: 'number.integer',
  milesAvg: 'number',
  milesStdDev: 'number',
  newCount: 'number.integer',
  newSaleAvg: 'number',
  newSaleStdDev: 'number',
  usedCount: 'number.integer',
  usedSaleAvg: 'number',
  usedSaleStdDev: 'number',
})

export type SimilarSalePriceData = typeof SimilarSalePriceDataSchema.infer

export const SimilarSalePriceRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: SimilarSalePriceDataSchema,
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type SimilarSalePriceResp = typeof SimilarSalePriceRespSchema.infer

export const SubUserJSONWebTokenSchema = type({
  'createdOn?': 'number.integer',
  domain: 'string',
  'endPoints?': 'string[]',
  'expires?': 'number.integer',
  token: 'string',
  uuid: 'string',
})

export type SubUserJSONWebToken = typeof SubUserJSONWebTokenSchema.infer

export const TopModelEntrySchema = type({
  brandMarketShare: 'number',
  brandName: 'string',
  modelName: 'string',
  percentOfBrandSales: 'number',
  percentOfTopSales: 'number',
})

export type TopModelEntry = typeof TopModelEntrySchema.infer

export const TopModelRespSchema = type({
  'brandName?': 'string',
  'cacheTimeLimit?': 'number.integer',
  'condition?': 'string',
  data: type(TopModelEntrySchema).array(),
  'modelName?': 'string',
  'msg?': 'string',
  'regionName?': 'string',
})

export type TopModelResp = typeof TopModelRespSchema.infer

export const getDaysSupplyHandler = defineHandler({
  query: {
    '~standard': type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getDaysToSellHandler = defineHandler({
  query: {
    '~standard': type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getGetBrandsHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string' })['~standard'] },
  response: { '~standard': BrandRespSchema['~standard'] },
})

export const getGetDealersHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      zipCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DealershipDataRespSchema['~standard'] },
})

export const getGetDealersByIDHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      dealerID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DealershipDataRespSchema['~standard'] },
})

export const getGetDealersByRegionHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      'regionName?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DealershipDataPaginatedRespSchema['~standard'] },
})

export const getGetInactiveModelsHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string', brandName: 'string' })['~standard'] },
  response: { '~standard': ModelRespSchema['~standard'] },
})

export const getGetModelsHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string', brandName: 'string' })['~standard'] },
  response: { '~standard': ModelRespSchema['~standard'] },
})

export const getGetRegionBrandMarketShareHandler = defineHandler({
  query: {
    '~standard': type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getGetRegionMarketShareHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string', 'regionName?': 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getGetRegionsHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string' })['~standard'] },
  response: { '~standard': RegionRespSchema['~standard'] },
})

export const getGetSubUserKeysHandler = defineHandler({
  query: { '~standard': type({ apiID: 'string', apiKey: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getGetTokenHandler = defineHandler({
  query: { '~standard': type({ apiID: 'string', apiKey: 'string' })['~standard'] },
  response: { '~standard': JSONWebTokenSchema['~standard'] },
})

export const postGetTokenHandler = defineHandler({
  query: { '~standard': type({ apiID: 'string', apiKey: 'string' })['~standard'] },
  response: { '~standard': JSONWebTokenSchema['~standard'] },
})

export const getListPriceHandler = defineHandler({
  query: {
    '~standard': type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })['~standard'],
  },
  response: { '~standard': BasicModelStatsRespSchema['~standard'] },
})

export const getListingsHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      dealerID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListings2Handler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      'dealerID?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zipCode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'regionName?': 'string',
      'brandName?': 'string',
      'modelName?': 'string',
      'modelYear?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mileageLow?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mileageHigh?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'extendedSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListingsByDateHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      dealerID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListingsByRegionHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      regionName: 'string',
      modelName: 'string',
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListingsByRegionAndDateHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      regionName: 'string',
      modelName: 'string',
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListingsByZipCodeHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      zipCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'modelName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const getListingsByZipCodeAndDateHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      zipCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'modelName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListingRespSchema['~standard'] },
})

export const postMakeSubUserKeyHandler = defineHandler({
  query: {
    '~standard': type({ apiID: 'string', apiKey: 'string', 'siteName?': 'string' })['~standard'],
  },
  json: { '~standard': EndpointListSchema['~standard'] },
  response: { '~standard': SubUserJSONWebTokenSchema['~standard'] },
})

export const getModelYearDistHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      modelName: 'string',
      brandName: 'string',
      'regionName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelYearDistRespSchema['~standard'] },
})

export const getRegionDailySalesHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      brandName: 'string',
      regionName: 'string',
      day: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getRegionSalesHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      brandName: 'string',
      regionName: 'string',
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putRevokeSubUserKeyHandler = defineHandler({
  query: {
    '~standard': type({ apiID: 'string', apiKey: 'string', subUserKeyUUID: 'string' })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getSalePriceHandler = defineHandler({
  query: {
    '~standard': type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })['~standard'],
  },
  response: { '~standard': BasicModelStatsRespSchema['~standard'] },
})

export const getSalePriceHistogramHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      modelName: 'string',
      brandName: 'string',
      'regionName?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketRespSchema['~standard'] },
})

export const getSimilarSalePriceHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      vin: 'string',
      'regionName?': 'string',
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sameYear?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SimilarSalePriceRespSchema['~standard'] },
})

export const getTopModelsHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string', 'regionName?': 'string' })['~standard'] },
  response: { '~standard': TopModelRespSchema['~standard'] },
})

export const getValuationHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      vin: 'string',
      'dealerID?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zipCode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'regionName?': 'string',
      'mileageLow?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mileageHigh?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'extendedSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sameYear?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SimilarSalePriceRespSchema['~standard'] },
})

export const getVehicleHistoryHandler = defineHandler({
  query: { '~standard': type({ jwt: 'string', vin: 'string' })['~standard'] },
  response: { '~standard': HistoryRespSchema['~standard'] },
})

export const getVehicleSeenHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      vin: 'string',
      afterDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': BooleanRespSchema['~standard'] },
})

export const getVinDecodeHandler = defineHandler({
  query: {
    '~standard': type({
      jwt: 'string',
      vin: 'string',
      'passEmpty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRecall?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})
