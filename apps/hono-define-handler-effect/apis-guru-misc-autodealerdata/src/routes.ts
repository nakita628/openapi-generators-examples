import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BasicModelStatsSchema = Schema.Struct({
  average: Schema.Number,
  median: Schema.Number,
  name: Schema.String,
  pVariance: Schema.Number,
  stdDev: Schema.Number,
})

export type BasicModelStats = Schema.Schema.Type<typeof BasicModelStatsSchema>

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

export type BasicModelStatsResp = Schema.Schema.Type<typeof BasicModelStatsRespSchema>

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

export type BooleanResp = Schema.Schema.Type<typeof BooleanRespSchema>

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

export type BrandResp = Schema.Schema.Type<typeof BrandRespSchema>

export const BucketEntrySchema = Schema.Struct({
  bucket: Schema.Number,
  modelName: Schema.String,
  percentOfMarket: Schema.Number,
})

export type BucketEntry = Schema.Schema.Type<typeof BucketEntrySchema>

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

export type BucketResp = Schema.Schema.Type<typeof BucketRespSchema>

export const DealershipDataSchema = Schema.Struct({
  address: Schema.String,
  dealerName: Schema.String,
  ids: Schema.Array(Schema.Number.check(Schema.isInt())),
  state: Schema.String,
  zipCode: Schema.Number.check(Schema.isInt()),
})

export type DealershipData = Schema.Schema.Type<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = Schema.Struct({
  dealers: Schema.Array(DealershipDataSchema),
  maxPages: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
})

export type DealershipDataPaginated = Schema.Schema.Type<typeof DealershipDataPaginatedSchema>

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

export type DealershipDataPaginatedResp = Schema.Schema.Type<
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

export type DealershipDataResp = Schema.Schema.Type<typeof DealershipDataRespSchema>

export const EndpointListSchema = Schema.Struct({
  endPoints: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(['*']))),
})

export type EndpointList = Schema.Schema.Type<typeof EndpointListSchema>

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

export type GenericResponse = Schema.Schema.Type<typeof GenericResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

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

export type VehHistory = Schema.Schema.Type<typeof VehHistorySchema>

export const VehHistoryDataSchema = Schema.Struct({
  data: Schema.Array(VehHistorySchema),
  vin: Schema.String,
})

export type VehHistoryData = Schema.Schema.Type<typeof VehHistoryDataSchema>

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

export type HistoryResp = Schema.Schema.Type<typeof HistoryRespSchema>

export const JSONWebTokenSchema = Schema.Struct({
  createdOn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token: Schema.String,
})

export type JSONWebToken = Schema.Schema.Type<typeof JSONWebTokenSchema>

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

export type Listing = Schema.Schema.Type<typeof ListingSchema>

export const ListingRespPaginatedSchema = Schema.Struct({
  listings: Schema.Array(ListingSchema),
  maxPages: Schema.Number.check(Schema.isInt()),
  page: Schema.Number.check(Schema.isInt()),
})

export type ListingRespPaginated = Schema.Schema.Type<typeof ListingRespPaginatedSchema>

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

export type ListingResp = Schema.Schema.Type<typeof ListingRespSchema>

export const ModelDictSchema = Schema.Struct({ modelName: Schema.String })

export type ModelDict = Schema.Schema.Type<typeof ModelDictSchema>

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

export type ModelResp = Schema.Schema.Type<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = Schema.Struct({
  brandName: Schema.String,
  modelName: Schema.String,
  percentOfMarket: Schema.Number,
  year: Schema.Number.check(Schema.isInt()),
})

export type ModelYearDistEntry = Schema.Schema.Type<typeof ModelYearDistEntrySchema>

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

export type ModelYearDistResp = Schema.Schema.Type<typeof ModelYearDistRespSchema>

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

export type RegionResp = Schema.Schema.Type<typeof RegionRespSchema>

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

export type SimilarSalePriceData = Schema.Schema.Type<typeof SimilarSalePriceDataSchema>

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

export type SimilarSalePriceResp = Schema.Schema.Type<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = Schema.Struct({
  createdOn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  domain: Schema.String,
  endPoints: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(['*']))),
  expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token: Schema.String,
  uuid: Schema.String,
})

export type SubUserJSONWebToken = Schema.Schema.Type<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = Schema.Struct({
  brandMarketShare: Schema.Number,
  brandName: Schema.String,
  modelName: Schema.String,
  percentOfBrandSales: Schema.Number,
  percentOfTopSales: Schema.Number,
})

export type TopModelEntry = Schema.Schema.Type<typeof TopModelEntrySchema>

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

export type TopModelResp = Schema.Schema.Type<typeof TopModelRespSchema>

export const getDaysSupplyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getDaysToSellHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getGetBrandsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String })),
  response: Schema.toStandardSchemaV1(BrandRespSchema),
})

export const getGetDealersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      zipCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DealershipDataRespSchema),
})

export const getGetDealersByIDHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      dealerID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DealershipDataRespSchema),
})

export const getGetDealersByRegionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DealershipDataPaginatedRespSchema),
})

export const getGetInactiveModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, brandName: Schema.String })),
  response: Schema.toStandardSchemaV1(ModelRespSchema),
})

export const getGetModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, brandName: Schema.String })),
  response: Schema.toStandardSchemaV1(ModelRespSchema),
})

export const getGetRegionBrandMarketShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getGetRegionMarketShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getGetRegionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String })),
  response: Schema.toStandardSchemaV1(RegionRespSchema),
})

export const getGetSubUserKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getGetTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
  response: Schema.toStandardSchemaV1(JSONWebTokenSchema),
})

export const postGetTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
  response: Schema.toStandardSchemaV1(JSONWebTokenSchema),
})

export const getListPriceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BasicModelStatsRespSchema),
})

export const getListingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      dealerID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListings2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      dealerID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      zipCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      regionName: Schema.optionalKey(Schema.String),
      brandName: Schema.optionalKey(Schema.String),
      modelName: Schema.optionalKey(Schema.String),
      modelYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      mileageLow: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      mileageHigh: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      daysBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(45))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      extendedSearch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListingsByDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      dealerID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListingsByRegionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      regionName: Schema.String,
      modelName: Schema.String,
      daysBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListingsByRegionAndDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      regionName: Schema.String,
      modelName: Schema.String,
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListingsByZipCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      zipCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      modelName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const getListingsByZipCodeAndDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      zipCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      modelName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListingRespSchema),
})

export const postMakeSubUserKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiID: Schema.String,
      apiKey: Schema.String,
      siteName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('localhost'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointListSchema),
  response: Schema.toStandardSchemaV1(SubUserJSONWebTokenSchema),
})

export const getModelYearDistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      modelName: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelYearDistRespSchema),
})

export const getRegionDailySalesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String,
      day: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getRegionSalesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String,
      month: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putRevokeSubUserKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ apiID: Schema.String, apiKey: Schema.String, subUserKeyUUID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getSalePriceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BasicModelStatsRespSchema),
})

export const getSalePriceHistogramHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      modelName: Schema.String,
      brandName: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketRespSchema),
})

export const getSimilarSalePriceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      vin: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
      daysBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(45))),
      sameYear: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SimilarSalePriceRespSchema),
})

export const getTopModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      regionName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopModelRespSchema),
})

export const getValuationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      vin: Schema.String,
      dealerID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      zipCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      regionName: Schema.optionalKey(Schema.String),
      mileageLow: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      mileageHigh: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      daysBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(45))),
      newCars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      extendedSearch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sameYear: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SimilarSalePriceRespSchema),
})

export const getVehicleHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, vin: Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRespSchema),
})

export const getVehicleSeenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      vin: Schema.String,
      afterDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BooleanRespSchema),
})

export const getVinDecodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt: Schema.String,
      vin: Schema.String,
      passEmpty: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      includeRecall: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})
