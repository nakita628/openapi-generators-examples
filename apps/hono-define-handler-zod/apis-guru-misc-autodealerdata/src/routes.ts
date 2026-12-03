import { defineHandler } from 'hono/factory'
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

export const getDaysSupplyHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: GenericResponseSchema,
})

export const getDaysToSellHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: GenericResponseSchema,
})

export const getGetBrandsHandler = defineHandler({
  query: z.object({ jwt: z.string() }),
  response: BrandRespSchema,
})

export const getGetDealersHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    zipCode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DealershipDataRespSchema,
})

export const getGetDealersByIDHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    dealerID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DealershipDataRespSchema,
})

export const getGetDealersByRegionHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: DealershipDataPaginatedRespSchema,
})

export const getGetInactiveModelsHandler = defineHandler({
  query: z.object({ jwt: z.string(), brandName: z.string() }),
  response: ModelRespSchema,
})

export const getGetModelsHandler = defineHandler({
  query: z.object({ jwt: z.string(), brandName: z.string() }),
  response: ModelRespSchema,
})

export const getGetRegionBrandMarketShareHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: GenericResponseSchema,
})

export const getGetRegionMarketShareHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: GenericResponseSchema,
})

export const getGetRegionsHandler = defineHandler({
  query: z.object({ jwt: z.string() }),
  response: RegionRespSchema,
})

export const getGetSubUserKeysHandler = defineHandler({
  query: z.object({ apiID: z.string(), apiKey: z.string() }),
  response: GenericResponseSchema,
})

export const getGetTokenHandler = defineHandler({
  query: z.object({ apiID: z.string(), apiKey: z.string() }),
  response: JSONWebTokenSchema,
})

export const postGetTokenHandler = defineHandler({
  query: z.object({ apiID: z.string(), apiKey: z.string() }),
  response: JSONWebTokenSchema,
})

export const getListPriceHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: BasicModelStatsRespSchema,
})

export const getListingsHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    dealerID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListings2Handler = defineHandler({
  query: z.object({
    jwt: z.string(),
    dealerID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    zipCode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    regionName: z.string().exactOptional(),
    brandName: z.string().exactOptional(),
    modelName: z.string().exactOptional(),
    modelYear: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    mileageLow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    mileageHigh: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    daysBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(45)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
    extendedSearch: z.stringbool().default(false).exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListingsByDateHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    dealerID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    startDate: z.iso.date(),
    endDate: z.iso.date(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListingsByRegionHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    regionName: z.string(),
    modelName: z.string(),
    daysBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListingsByRegionAndDateHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    regionName: z.string(),
    modelName: z.string(),
    startDate: z.iso.date(),
    endDate: z.iso.date(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListingsByZipCodeHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    zipCode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
    modelName: z.string().exactOptional(),
  }),
  response: ListingRespSchema,
})

export const getListingsByZipCodeAndDateHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    zipCode: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    startDate: z.iso.date(),
    endDate: z.iso.date(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    newCars: z.stringbool().default(true).exactOptional(),
    modelName: z.string().exactOptional(),
  }),
  response: ListingRespSchema,
})

export const postMakeSubUserKeyHandler = defineHandler({
  query: z.object({
    apiID: z.string(),
    apiKey: z.string(),
    siteName: z.string().default('localhost').exactOptional(),
  }),
  json: EndpointListSchema,
  response: SubUserJSONWebTokenSchema,
})

export const getModelYearDistHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    modelName: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: ModelYearDistRespSchema,
})

export const getRegionDailySalesHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string(),
    day: z.iso.date(),
  }),
  response: GenericResponseSchema,
})

export const getRegionSalesHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string(),
    month: z.iso.date(),
  }),
  response: GenericResponseSchema,
})

export const putRevokeSubUserKeyHandler = defineHandler({
  query: z.object({ apiID: z.string(), apiKey: z.string(), subUserKeyUUID: z.string() }),
  response: GenericResponseSchema,
})

export const getSalePriceHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: BasicModelStatsRespSchema,
})

export const getSalePriceHistogramHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    modelName: z.string(),
    brandName: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: BucketRespSchema,
})

export const getSimilarSalePriceHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    vin: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    daysBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(45)
      .exactOptional(),
    sameYear: z.stringbool().default(false).exactOptional(),
  }),
  response: SimilarSalePriceRespSchema,
})

export const getTopModelsHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    regionName: z.string().default('REGION_STATE_CA').exactOptional(),
  }),
  response: TopModelRespSchema,
})

export const getValuationHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    vin: z.string(),
    dealerID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    zipCode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    regionName: z.string().exactOptional(),
    mileageLow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    mileageHigh: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    daysBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(45)
      .exactOptional(),
    newCars: z.stringbool().default(false).exactOptional(),
    extendedSearch: z.stringbool().default(false).exactOptional(),
    sameYear: z.stringbool().default(false).exactOptional(),
  }),
  response: SimilarSalePriceRespSchema,
})

export const getVehicleHistoryHandler = defineHandler({
  query: z.object({ jwt: z.string(), vin: z.string() }),
  response: HistoryRespSchema,
})

export const getVehicleSeenHandler = defineHandler({
  query: z.object({ jwt: z.string(), vin: z.string(), afterDate: z.iso.date() }),
  response: BooleanRespSchema,
})

export const getVinDecodeHandler = defineHandler({
  query: z.object({
    jwt: z.string(),
    vin: z.string(),
    passEmpty: z.stringbool().default(false).exactOptional(),
    includeRecall: z.stringbool().default(true).exactOptional(),
  }),
  response: GenericResponseSchema,
})
