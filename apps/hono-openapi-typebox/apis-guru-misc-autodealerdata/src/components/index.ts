import { Type, type Static } from 'typebox'

export const BasicModelStatsSchema = Type.Object(
  {
    average: Type.Number(),
    median: Type.Number(),
    name: Type.String(),
    pVariance: Type.Number(),
    stdDev: Type.Number(),
  },
  { ref: 'BasicModelStats' },
)

export type BasicModelStats = Static<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(BasicModelStatsSchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'BasicModelStatsResp' },
)

export type BasicModelStatsResp = Static<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Boolean(),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'BooleanResp' },
)

export type BooleanResp = Static<typeof BooleanRespSchema>

export const BrandRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(Type.String()),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'BrandResp' },
)

export type BrandResp = Static<typeof BrandRespSchema>

export const BucketEntrySchema = Type.Object(
  { bucket: Type.Number(), modelName: Type.String(), percentOfMarket: Type.Number() },
  { ref: 'BucketEntry' },
)

export type BucketEntry = Static<typeof BucketEntrySchema>

export const BucketRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(BucketEntrySchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'BucketResp' },
)

export type BucketResp = Static<typeof BucketRespSchema>

export const DealershipDataSchema = Type.Object(
  {
    address: Type.String(),
    dealerName: Type.String(),
    ids: Type.Array(Type.Integer()),
    state: Type.String(),
    zipCode: Type.Integer(),
  },
  { ref: 'DealershipData' },
)

export type DealershipData = Static<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = Type.Object(
  { dealers: Type.Array(DealershipDataSchema), maxPages: Type.Integer(), page: Type.Integer() },
  { ref: 'DealershipDataPaginated' },
)

export type DealershipDataPaginated = Static<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: DealershipDataPaginatedSchema,
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'DealershipDataPaginatedResp' },
)

export type DealershipDataPaginatedResp = Static<typeof DealershipDataPaginatedRespSchema>

export const DealershipDataRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(DealershipDataSchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'DealershipDataResp' },
)

export type DealershipDataResp = Static<typeof DealershipDataRespSchema>

export const EndpointListSchema = Type.Object(
  { endPoints: Type.Optional(Type.Array(Type.String(), { default: ['*'] })) },
  { ref: 'EndpointList' },
)

export type EndpointList = Static<typeof EndpointListSchema>

export const GenericResponseSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Optional(Type.Any()),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'GenericResponse' },
)

export type GenericResponse = Static<typeof GenericResponseSchema>

export const ValidationErrorSchema = Type.Object(
  { loc: Type.Array(Type.String()), msg: Type.String(), type: Type.String() },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = Type.Object(
  {
    dealerName: Type.String(),
    firstSeen: Type.String({ format: 'date' }),
    lastSeen: Type.String({ format: 'date' }),
    miles: Type.Integer(),
    new: Type.Boolean(),
    price: Type.Number(),
    state: Type.String(),
    zip: Type.Integer(),
  },
  { ref: 'VehHistory' },
)

export type VehHistory = Static<typeof VehHistorySchema>

export const VehHistoryDataSchema = Type.Object(
  { data: Type.Array(VehHistorySchema), vin: Type.String() },
  { ref: 'VehHistoryData' },
)

export type VehHistoryData = Static<typeof VehHistoryDataSchema>

export const HistoryRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: VehHistoryDataSchema,
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'HistoryResp' },
)

export type HistoryResp = Static<typeof HistoryRespSchema>

export const JSONWebTokenSchema = Type.Object(
  {
    createdOn: Type.Optional(Type.Integer()),
    expires: Type.Optional(Type.Integer()),
    token: Type.String(),
  },
  { ref: 'JSONWebToken' },
)

export type JSONWebToken = Static<typeof JSONWebTokenSchema>

export const ListingSchema = Type.Object(
  {
    askPrice: Type.Number(),
    brandName: Type.String(),
    color: Type.Optional(Type.String()),
    dealerID: Type.Integer(),
    firstSeen: Type.String({ format: 'date' }),
    interiorColor: Type.Optional(Type.String()),
    isNew: Type.Boolean(),
    lastSeen: Type.String({ format: 'date' }),
    mileage: Type.Optional(Type.Number({ default: 0 })),
    modelName: Type.String(),
    msrp: Type.Number(),
    vin: Type.String(),
    vinDecode: Type.Optional(Type.Object({}, { default: {} })),
    year: Type.Number(),
  },
  { ref: 'Listing' },
)

export type Listing = Static<typeof ListingSchema>

export const ListingRespPaginatedSchema = Type.Object(
  { listings: Type.Array(ListingSchema), maxPages: Type.Integer(), page: Type.Integer() },
  { ref: 'ListingRespPaginated' },
)

export type ListingRespPaginated = Static<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: ListingRespPaginatedSchema,
    endDate: Type.Optional(Type.String({ format: 'date' })),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'ListingResp' },
)

export type ListingResp = Static<typeof ListingRespSchema>

export const ModelDictSchema = Type.Object({ modelName: Type.String() }, { ref: 'ModelDict' })

export type ModelDict = Static<typeof ModelDictSchema>

export const ModelRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(ModelDictSchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'ModelResp' },
)

export type ModelResp = Static<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = Type.Object(
  {
    brandName: Type.String(),
    modelName: Type.String(),
    percentOfMarket: Type.Number(),
    year: Type.Integer(),
  },
  { ref: 'ModelYearDistEntry' },
)

export type ModelYearDistEntry = Static<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(ModelYearDistEntrySchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'ModelYearDistResp' },
)

export type ModelYearDistResp = Static<typeof ModelYearDistRespSchema>

export const RegionRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(Type.String()),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'RegionResp' },
)

export type RegionResp = Static<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = Type.Object(
  {
    daysBack: Type.Integer(),
    mileCount: Type.Integer(),
    milesAvg: Type.Number(),
    milesStdDev: Type.Number(),
    newCount: Type.Integer(),
    newSaleAvg: Type.Number(),
    newSaleStdDev: Type.Number(),
    usedCount: Type.Integer(),
    usedSaleAvg: Type.Number(),
    usedSaleStdDev: Type.Number(),
  },
  { ref: 'SimilarSalePriceData' },
)

export type SimilarSalePriceData = Static<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: SimilarSalePriceDataSchema,
    endDate: Type.String({ format: 'date' }),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
    startDate: Type.String({ format: 'date' }),
  },
  { ref: 'SimilarSalePriceResp' },
)

export type SimilarSalePriceResp = Static<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = Type.Object(
  {
    createdOn: Type.Optional(Type.Integer()),
    domain: Type.String(),
    endPoints: Type.Optional(Type.Array(Type.String(), { default: ['*'] })),
    expires: Type.Optional(Type.Integer()),
    token: Type.String(),
    uuid: Type.String(),
  },
  { ref: 'SubUserJSONWebToken' },
)

export type SubUserJSONWebToken = Static<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = Type.Object(
  {
    brandMarketShare: Type.Number(),
    brandName: Type.String(),
    modelName: Type.String(),
    percentOfBrandSales: Type.Number(),
    percentOfTopSales: Type.Number(),
  },
  { ref: 'TopModelEntry' },
)

export type TopModelEntry = Static<typeof TopModelEntrySchema>

export const TopModelRespSchema = Type.Object(
  {
    brandName: Type.Optional(Type.String()),
    cacheTimeLimit: Type.Optional(Type.Integer({ default: 600 })),
    condition: Type.Optional(Type.String()),
    data: Type.Array(TopModelEntrySchema),
    modelName: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
  },
  { ref: 'TopModelResp' },
)

export type TopModelResp = Static<typeof TopModelRespSchema>
