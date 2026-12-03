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
