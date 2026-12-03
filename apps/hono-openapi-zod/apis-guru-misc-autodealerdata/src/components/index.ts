import * as z from 'zod'

export const BasicModelStatsSchema = z
  .object({
    average: z.number(),
    median: z.number(),
    name: z.string(),
    pVariance: z.number(),
    stdDev: z.number(),
  })
  .meta({ ref: 'BasicModelStats' })

export type BasicModelStats = z.infer<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(BasicModelStatsSchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'BasicModelStatsResp' })

export type BasicModelStatsResp = z.infer<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.boolean(),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'BooleanResp' })

export type BooleanResp = z.infer<typeof BooleanRespSchema>

export const BrandRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(z.string()),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'BrandResp' })

export type BrandResp = z.infer<typeof BrandRespSchema>

export const BucketEntrySchema = z
  .object({ bucket: z.number(), modelName: z.string(), percentOfMarket: z.number() })
  .meta({ ref: 'BucketEntry' })

export type BucketEntry = z.infer<typeof BucketEntrySchema>

export const BucketRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(BucketEntrySchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'BucketResp' })

export type BucketResp = z.infer<typeof BucketRespSchema>

export const DealershipDataSchema = z
  .object({
    address: z.string(),
    dealerName: z.string(),
    ids: z.array(z.int()),
    state: z.string(),
    zipCode: z.int(),
  })
  .meta({ ref: 'DealershipData' })

export type DealershipData = z.infer<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = z
  .object({ dealers: z.array(DealershipDataSchema), maxPages: z.int(), page: z.int() })
  .meta({ ref: 'DealershipDataPaginated' })

export type DealershipDataPaginated = z.infer<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: DealershipDataPaginatedSchema,
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'DealershipDataPaginatedResp' })

export type DealershipDataPaginatedResp = z.infer<typeof DealershipDataPaginatedRespSchema>

export const DealershipDataRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(DealershipDataSchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'DealershipDataResp' })

export type DealershipDataResp = z.infer<typeof DealershipDataRespSchema>

export const EndpointListSchema = z
  .object({ endPoints: z.array(z.string()).default(['*']).exactOptional() })
  .meta({ ref: 'EndpointList' })

export type EndpointList = z.infer<typeof EndpointListSchema>

export const GenericResponseSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.any().exactOptional(),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'GenericResponse' })

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = z
  .object({
    dealerName: z.string(),
    firstSeen: z.iso.date(),
    lastSeen: z.iso.date(),
    miles: z.int(),
    new: z.boolean(),
    price: z.number(),
    state: z.string(),
    zip: z.int(),
  })
  .meta({ ref: 'VehHistory' })

export type VehHistory = z.infer<typeof VehHistorySchema>

export const VehHistoryDataSchema = z
  .object({ data: z.array(VehHistorySchema), vin: z.string() })
  .meta({ ref: 'VehHistoryData' })

export type VehHistoryData = z.infer<typeof VehHistoryDataSchema>

export const HistoryRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: VehHistoryDataSchema,
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'HistoryResp' })

export type HistoryResp = z.infer<typeof HistoryRespSchema>

export const JSONWebTokenSchema = z
  .object({
    createdOn: z.int().exactOptional(),
    expires: z.int().exactOptional(),
    token: z.string(),
  })
  .meta({ ref: 'JSONWebToken' })

export type JSONWebToken = z.infer<typeof JSONWebTokenSchema>

export const ListingSchema = z
  .object({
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
  .meta({ ref: 'Listing' })

export type Listing = z.infer<typeof ListingSchema>

export const ListingRespPaginatedSchema = z
  .object({ listings: z.array(ListingSchema), maxPages: z.int(), page: z.int() })
  .meta({ ref: 'ListingRespPaginated' })

export type ListingRespPaginated = z.infer<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = z
  .object({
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
  .meta({ ref: 'ListingResp' })

export type ListingResp = z.infer<typeof ListingRespSchema>

export const ModelDictSchema = z.object({ modelName: z.string() }).meta({ ref: 'ModelDict' })

export type ModelDict = z.infer<typeof ModelDictSchema>

export const ModelRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(ModelDictSchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'ModelResp' })

export type ModelResp = z.infer<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = z
  .object({
    brandName: z.string(),
    modelName: z.string(),
    percentOfMarket: z.number(),
    year: z.int(),
  })
  .meta({ ref: 'ModelYearDistEntry' })

export type ModelYearDistEntry = z.infer<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(ModelYearDistEntrySchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'ModelYearDistResp' })

export type ModelYearDistResp = z.infer<typeof ModelYearDistRespSchema>

export const RegionRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(z.string()),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'RegionResp' })

export type RegionResp = z.infer<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = z
  .object({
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
  .meta({ ref: 'SimilarSalePriceData' })

export type SimilarSalePriceData = z.infer<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = z
  .object({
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
  .meta({ ref: 'SimilarSalePriceResp' })

export type SimilarSalePriceResp = z.infer<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = z
  .object({
    createdOn: z.int().exactOptional(),
    domain: z.string(),
    endPoints: z.array(z.string()).default(['*']).exactOptional(),
    expires: z.int().exactOptional(),
    token: z.string(),
    uuid: z.string(),
  })
  .meta({ ref: 'SubUserJSONWebToken' })

export type SubUserJSONWebToken = z.infer<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = z
  .object({
    brandMarketShare: z.number(),
    brandName: z.string(),
    modelName: z.string(),
    percentOfBrandSales: z.number(),
    percentOfTopSales: z.number(),
  })
  .meta({ ref: 'TopModelEntry' })

export type TopModelEntry = z.infer<typeof TopModelEntrySchema>

export const TopModelRespSchema = z
  .object({
    brandName: z.string().exactOptional(),
    cacheTimeLimit: z.int().default(600).exactOptional(),
    condition: z.string().exactOptional(),
    data: z.array(TopModelEntrySchema),
    modelName: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
  })
  .meta({ ref: 'TopModelResp' })

export type TopModelResp = z.infer<typeof TopModelRespSchema>
