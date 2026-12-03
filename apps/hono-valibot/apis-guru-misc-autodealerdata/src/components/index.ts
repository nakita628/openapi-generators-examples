import * as v from 'valibot'

export const BasicModelStatsSchema = v.object({
  average: v.number(),
  median: v.number(),
  name: v.string(),
  pVariance: v.number(),
  stdDev: v.number(),
})

export type BasicModelStats = v.InferOutput<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(BasicModelStatsSchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type BasicModelStatsResp = v.InferOutput<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.boolean(),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type BooleanResp = v.InferOutput<typeof BooleanRespSchema>

export const BrandRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(v.string()),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type BrandResp = v.InferOutput<typeof BrandRespSchema>

export const BucketEntrySchema = v.object({
  bucket: v.number(),
  modelName: v.string(),
  percentOfMarket: v.number(),
})

export type BucketEntry = v.InferOutput<typeof BucketEntrySchema>

export const BucketRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(BucketEntrySchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type BucketResp = v.InferOutput<typeof BucketRespSchema>

export const DealershipDataSchema = v.object({
  address: v.string(),
  dealerName: v.string(),
  ids: v.array(v.pipe(v.number(), v.integer())),
  state: v.string(),
  zipCode: v.pipe(v.number(), v.integer()),
})

export type DealershipData = v.InferOutput<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = v.object({
  dealers: v.array(DealershipDataSchema),
  maxPages: v.pipe(v.number(), v.integer()),
  page: v.pipe(v.number(), v.integer()),
})

export type DealershipDataPaginated = v.InferOutput<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: DealershipDataPaginatedSchema,
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type DealershipDataPaginatedResp = v.InferOutput<typeof DealershipDataPaginatedRespSchema>

export const DealershipDataRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(DealershipDataSchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type DealershipDataResp = v.InferOutput<typeof DealershipDataRespSchema>

export const EndpointListSchema = v.object({ endPoints: v.optional(v.array(v.string()), ['*']) })

export type EndpointList = v.InferOutput<typeof EndpointListSchema>

export const GenericResponseSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.optional(v.any()),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type GenericResponse = v.InferOutput<typeof GenericResponseSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = v.object({
  dealerName: v.string(),
  firstSeen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  lastSeen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  miles: v.pipe(v.number(), v.integer()),
  new: v.boolean(),
  price: v.number(),
  state: v.string(),
  zip: v.pipe(v.number(), v.integer()),
})

export type VehHistory = v.InferOutput<typeof VehHistorySchema>

export const VehHistoryDataSchema = v.object({ data: v.array(VehHistorySchema), vin: v.string() })

export type VehHistoryData = v.InferOutput<typeof VehHistoryDataSchema>

export const HistoryRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: VehHistoryDataSchema,
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type HistoryResp = v.InferOutput<typeof HistoryRespSchema>

export const JSONWebTokenSchema = v.object({
  createdOn: v.optional(v.pipe(v.number(), v.integer())),
  expires: v.optional(v.pipe(v.number(), v.integer())),
  token: v.string(),
})

export type JSONWebToken = v.InferOutput<typeof JSONWebTokenSchema>

export const ListingSchema = v.object({
  askPrice: v.number(),
  brandName: v.string(),
  color: v.optional(v.string()),
  dealerID: v.pipe(v.number(), v.integer()),
  firstSeen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  interiorColor: v.optional(v.string()),
  isNew: v.boolean(),
  lastSeen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  mileage: v.optional(v.number(), 0),
  modelName: v.string(),
  msrp: v.number(),
  vin: v.string(),
  vinDecode: v.optional(v.object({}), {}),
  year: v.number(),
})

export type Listing = v.InferOutput<typeof ListingSchema>

export const ListingRespPaginatedSchema = v.object({
  listings: v.array(ListingSchema),
  maxPages: v.pipe(v.number(), v.integer()),
  page: v.pipe(v.number(), v.integer()),
})

export type ListingRespPaginated = v.InferOutput<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: ListingRespPaginatedSchema,
  endDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
  startDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type ListingResp = v.InferOutput<typeof ListingRespSchema>

export const ModelDictSchema = v.object({ modelName: v.string() })

export type ModelDict = v.InferOutput<typeof ModelDictSchema>

export const ModelRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(ModelDictSchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type ModelResp = v.InferOutput<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = v.object({
  brandName: v.string(),
  modelName: v.string(),
  percentOfMarket: v.number(),
  year: v.pipe(v.number(), v.integer()),
})

export type ModelYearDistEntry = v.InferOutput<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(ModelYearDistEntrySchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type ModelYearDistResp = v.InferOutput<typeof ModelYearDistRespSchema>

export const RegionRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(v.string()),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type RegionResp = v.InferOutput<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = v.object({
  daysBack: v.pipe(v.number(), v.integer()),
  mileCount: v.pipe(v.number(), v.integer()),
  milesAvg: v.number(),
  milesStdDev: v.number(),
  newCount: v.pipe(v.number(), v.integer()),
  newSaleAvg: v.number(),
  newSaleStdDev: v.number(),
  usedCount: v.pipe(v.number(), v.integer()),
  usedSaleAvg: v.number(),
  usedSaleStdDev: v.number(),
})

export type SimilarSalePriceData = v.InferOutput<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: SimilarSalePriceDataSchema,
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type SimilarSalePriceResp = v.InferOutput<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = v.object({
  createdOn: v.optional(v.pipe(v.number(), v.integer())),
  domain: v.string(),
  endPoints: v.optional(v.array(v.string()), ['*']),
  expires: v.optional(v.pipe(v.number(), v.integer())),
  token: v.string(),
  uuid: v.string(),
})

export type SubUserJSONWebToken = v.InferOutput<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = v.object({
  brandMarketShare: v.number(),
  brandName: v.string(),
  modelName: v.string(),
  percentOfBrandSales: v.number(),
  percentOfTopSales: v.number(),
})

export type TopModelEntry = v.InferOutput<typeof TopModelEntrySchema>

export const TopModelRespSchema = v.object({
  brandName: v.optional(v.string()),
  cacheTimeLimit: v.optional(v.pipe(v.number(), v.integer()), 600),
  condition: v.optional(v.string()),
  data: v.array(TopModelEntrySchema),
  modelName: v.optional(v.string()),
  msg: v.optional(v.string()),
  regionName: v.optional(v.string()),
})

export type TopModelResp = v.InferOutput<typeof TopModelRespSchema>
