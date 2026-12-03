import * as z from 'zod'

export const BasicModelStatsSchema = z.object({
  average: z.number(),
  median: z.number(),
  name: z.string(),
  pVariance: z.number(),
  stdDev: z.number(),
})

export type BasicModelStats = z.infer<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(BasicModelStatsSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BasicModelStatsResp = z.infer<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.boolean(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BooleanResp = z.infer<typeof BooleanRespSchema>

export const BrandRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(z.string()),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BrandResp = z.infer<typeof BrandRespSchema>

export const BucketEntrySchema = z.object({
  bucket: z.number(),
  modelName: z.string(),
  percentOfMarket: z.number(),
})

export type BucketEntry = z.infer<typeof BucketEntrySchema>

export const BucketRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(BucketEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BucketResp = z.infer<typeof BucketRespSchema>

export const DealershipDataSchema = z.object({
  address: z.string(),
  dealerName: z.string(),
  ids: z.array(z.int()),
  state: z.string(),
  zipCode: z.int(),
})

export type DealershipData = z.infer<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = z.object({
  dealers: z.array(DealershipDataSchema),
  maxPages: z.int(),
  page: z.int(),
})

export type DealershipDataPaginated = z.infer<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: DealershipDataPaginatedSchema,
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type DealershipDataPaginatedResp = z.infer<typeof DealershipDataPaginatedRespSchema>

export const DealershipDataRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(DealershipDataSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type DealershipDataResp = z.infer<typeof DealershipDataRespSchema>

export const EndpointListSchema = z.object({
  endPoints: z.array(z.string()).default(['*']).exactOptional(),
})

export type EndpointList = z.infer<typeof EndpointListSchema>

export const GenericResponseSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.any().exactOptional(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = z.object({
  dealerName: z.string(),
  firstSeen: z.iso.date(),
  lastSeen: z.iso.date(),
  miles: z.int(),
  new: z.boolean(),
  price: z.number(),
  state: z.string(),
  zip: z.int(),
})

export type VehHistory = z.infer<typeof VehHistorySchema>

export const VehHistoryDataSchema = z.object({ data: z.array(VehHistorySchema), vin: z.string() })

export type VehHistoryData = z.infer<typeof VehHistoryDataSchema>

export const HistoryRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: VehHistoryDataSchema,
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type HistoryResp = z.infer<typeof HistoryRespSchema>

export const JSONWebTokenSchema = z.object({
  createdOn: z.int().exactOptional(),
  expires: z.int().exactOptional(),
  token: z.string(),
})

export type JSONWebToken = z.infer<typeof JSONWebTokenSchema>

export const ListingSchema = z.object({
  askPrice: z.number(),
  brandName: z.string(),
  color: z.string().exactOptional(),
  dealerID: z.int(),
  firstSeen: z.iso.date(),
  interiorColor: z.string().exactOptional(),
  isNew: z.boolean(),
  lastSeen: z.iso.date(),
  mileage: z.number().default(0).exactOptional(),
  modelName: z.string(),
  msrp: z.number(),
  vin: z.string(),
  vinDecode: z.object({}).default({}).exactOptional(),
  year: z.number(),
})

export type Listing = z.infer<typeof ListingSchema>

export const ListingRespPaginatedSchema = z.object({
  listings: z.array(ListingSchema),
  maxPages: z.int(),
  page: z.int(),
})

export type ListingRespPaginated = z.infer<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: ListingRespPaginatedSchema,
  endDate: z.iso.date().exactOptional(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
  startDate: z.iso.date().exactOptional(),
})

export type ListingResp = z.infer<typeof ListingRespSchema>

export const ModelDictSchema = z.object({ modelName: z.string() })

export type ModelDict = z.infer<typeof ModelDictSchema>

export const ModelRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(ModelDictSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type ModelResp = z.infer<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = z.object({
  brandName: z.string(),
  modelName: z.string(),
  percentOfMarket: z.number(),
  year: z.int(),
})

export type ModelYearDistEntry = z.infer<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(ModelYearDistEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type ModelYearDistResp = z.infer<typeof ModelYearDistRespSchema>

export const RegionRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(z.string()),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type RegionResp = z.infer<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = z.object({
  daysBack: z.int(),
  mileCount: z.int(),
  milesAvg: z.number(),
  milesStdDev: z.number(),
  newCount: z.int(),
  newSaleAvg: z.number(),
  newSaleStdDev: z.number(),
  usedCount: z.int(),
  usedSaleAvg: z.number(),
  usedSaleStdDev: z.number(),
})

export type SimilarSalePriceData = z.infer<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: SimilarSalePriceDataSchema,
  endDate: z.iso.date(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
  startDate: z.iso.date(),
})

export type SimilarSalePriceResp = z.infer<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = z.object({
  createdOn: z.int().exactOptional(),
  domain: z.string(),
  endPoints: z.array(z.string()).default(['*']).exactOptional(),
  expires: z.int().exactOptional(),
  token: z.string(),
  uuid: z.string(),
})

export type SubUserJSONWebToken = z.infer<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = z.object({
  brandMarketShare: z.number(),
  brandName: z.string(),
  modelName: z.string(),
  percentOfBrandSales: z.number(),
  percentOfTopSales: z.number(),
})

export type TopModelEntry = z.infer<typeof TopModelEntrySchema>

export const TopModelRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(TopModelEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type TopModelResp = z.infer<typeof TopModelRespSchema>
