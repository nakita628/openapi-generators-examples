import { Effect, Schema } from 'effect'

export const BasicModelStatsSchema = Schema.Struct({
  average: Schema.Number,
  median: Schema.Number,
  name: Schema.String,
  pVariance: Schema.Number,
  stdDev: Schema.Number,
})

export type BasicModelStatsSchema = Schema.Schema.Type<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(BasicModelStatsSchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type BasicModelStatsRespSchema = Schema.Schema.Type<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Boolean,
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type BooleanRespSchema = Schema.Schema.Type<typeof BooleanRespSchema>

export const BrandRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(Schema.String),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type BrandRespSchema = Schema.Schema.Type<typeof BrandRespSchema>

export const BucketEntrySchema = Schema.Struct({
  bucket: Schema.Number,
  modelName: Schema.String,
  percentOfMarket: Schema.Number,
})

export type BucketEntrySchema = Schema.Schema.Type<typeof BucketEntrySchema>

export const BucketRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(BucketEntrySchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type BucketRespSchema = Schema.Schema.Type<typeof BucketRespSchema>

export const DealershipDataSchema = Schema.Struct({
  address: Schema.String,
  dealerName: Schema.String,
  ids: Schema.Array(Schema.Number.check(Schema.isInt())),
  state: Schema.String,
  zipCode: Schema.Number.check(Schema.isInt()),
})

export type DealershipDataSchema = Schema.Schema.Type<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = Schema.Struct({
  dealers: Schema.Array(DealershipDataSchema),
  maxPages: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
})

export type DealershipDataPaginatedSchema = Schema.Schema.Type<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: DealershipDataPaginatedSchema,
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type DealershipDataPaginatedRespSchema = Schema.Schema.Type<
  typeof DealershipDataPaginatedRespSchema
>

export const DealershipDataRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(DealershipDataSchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type DealershipDataRespSchema = Schema.Schema.Type<typeof DealershipDataRespSchema>

export const EndpointListSchema = Schema.Struct({
  endPoints: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(['*']))),
})

export type EndpointListSchema = Schema.Schema.Type<typeof EndpointListSchema>

export const GenericResponseSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Unknown),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type GenericResponseSchema = Schema.Schema.Type<typeof GenericResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = Schema.Struct({
  dealerName: Schema.String,
  firstSeen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  lastSeen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  miles: Schema.Number.check(Schema.isInt()),
  new: Schema.Boolean,
  price: Schema.Number,
  state: Schema.String,
  zip: Schema.Number.check(Schema.isInt()),
})

export type VehHistorySchema = Schema.Schema.Type<typeof VehHistorySchema>

export const VehHistoryDataSchema = Schema.Struct({
  data: Schema.Array(VehHistorySchema),
  vin: Schema.String,
})

export type VehHistoryDataSchema = Schema.Schema.Type<typeof VehHistoryDataSchema>

export const HistoryRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: VehHistoryDataSchema,
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type HistoryRespSchema = Schema.Schema.Type<typeof HistoryRespSchema>

export const JSONWebTokenSchema = Schema.Struct({
  createdOn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token: Schema.String,
})

export type JSONWebTokenSchema = Schema.Schema.Type<typeof JSONWebTokenSchema>

export const ListingSchema = Schema.Struct({
  askPrice: Schema.Number,
  brandName: Schema.String,
  color: Schema.optionalKey(Schema.String),
  dealerID: Schema.Number.check(Schema.isInt()),
  firstSeen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  interiorColor: Schema.optionalKey(Schema.String),
  isNew: Schema.Boolean,
  lastSeen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  mileage: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  modelName: Schema.String,
  msrp: Schema.Number,
  vin: Schema.String,
  vinDecode: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  year: Schema.Number,
})

export type ListingSchema = Schema.Schema.Type<typeof ListingSchema>

export const ListingRespPaginatedSchema = Schema.Struct({
  listings: Schema.Array(ListingSchema),
  maxPages: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
})

export type ListingRespPaginatedSchema = Schema.Schema.Type<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: ListingRespPaginatedSchema,
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type ListingRespSchema = Schema.Schema.Type<typeof ListingRespSchema>

export const ModelDictSchema = Schema.Struct({ modelName: Schema.String })

export type ModelDictSchema = Schema.Schema.Type<typeof ModelDictSchema>

export const ModelRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(ModelDictSchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type ModelRespSchema = Schema.Schema.Type<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = Schema.Struct({
  brandName: Schema.String,
  modelName: Schema.String,
  percentOfMarket: Schema.Number,
  year: Schema.Number.check(Schema.isInt()),
})

export type ModelYearDistEntrySchema = Schema.Schema.Type<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(ModelYearDistEntrySchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type ModelYearDistRespSchema = Schema.Schema.Type<typeof ModelYearDistRespSchema>

export const RegionRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(Schema.String),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type RegionRespSchema = Schema.Schema.Type<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = Schema.Struct({
  daysBack: Schema.Number.check(Schema.isInt()),
  mileCount: Schema.Number.check(Schema.isInt()),
  milesAvg: Schema.Number,
  milesStdDev: Schema.Number,
  newCount: Schema.Number.check(Schema.isInt()),
  newSaleAvg: Schema.Number,
  newSaleStdDev: Schema.Number,
  usedCount: Schema.Number.check(Schema.isInt()),
  usedSaleAvg: Schema.Number,
  usedSaleStdDev: Schema.Number,
})

export type SimilarSalePriceDataSchema = Schema.Schema.Type<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: SimilarSalePriceDataSchema,
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type SimilarSalePriceRespSchema = Schema.Schema.Type<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = Schema.Struct({
  createdOn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  domain: Schema.String,
  endPoints: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(['*']))),
  expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token: Schema.String,
  uuid: Schema.String,
})

export type SubUserJSONWebTokenSchema = Schema.Schema.Type<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = Schema.Struct({
  brandMarketShare: Schema.Number,
  brandName: Schema.String,
  modelName: Schema.String,
  percentOfBrandSales: Schema.Number,
  percentOfTopSales: Schema.Number,
})

export type TopModelEntrySchema = Schema.Schema.Type<typeof TopModelEntrySchema>

export const TopModelRespSchema = Schema.Struct({
  brandName: Schema.optionalKey(Schema.String),
  cacheTimeLimit: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(600)),
  ),
  condition: Schema.optionalKey(Schema.String),
  data: Schema.Array(TopModelEntrySchema),
  modelName: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
})

export type TopModelRespSchema = Schema.Schema.Type<typeof TopModelRespSchema>
