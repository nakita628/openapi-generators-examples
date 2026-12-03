import { t } from 'elysia'

export const BasicModelStatsSchema = t.Object(
  {
    average: t.Number({ title: 'Average' }),
    median: t.Number({ title: 'Median' }),
    name: t.String({ title: 'Name' }),
    pVariance: t.Number({ title: 'Pvariance' }),
    stdDev: t.Number({ title: 'Stddev' }),
  },
  { title: 'BasicModelStats' },
)

export const BasicModelStatsRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(BasicModelStatsSchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'BasicModelStatsResp' },
)

export const BooleanRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Boolean({ title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'BooleanResp' },
)

export const BrandRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(t.String(), { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'BrandResp' },
)

export const BucketEntrySchema = t.Object(
  {
    bucket: t.Number({ title: 'Bucket' }),
    modelName: t.String({ title: 'Modelname' }),
    percentOfMarket: t.Number({ title: 'Percentofmarket' }),
  },
  { title: 'BucketEntry' },
)

export const BucketRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(BucketEntrySchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'BucketResp' },
)

export const DealershipDataSchema = t.Object(
  {
    address: t.String({ title: 'Address' }),
    dealerName: t.String({ title: 'Dealername' }),
    ids: t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Ids' }),
    state: t.String({ title: 'State' }),
    zipCode: t.Integer({ maximum: 9007199254740991, title: 'Zipcode' }),
  },
  { title: 'DealershipData' },
)

export const DealershipDataPaginatedSchema = t.Object(
  {
    dealers: t.Array(DealershipDataSchema, { title: 'Dealers' }),
    maxPages: t.Integer({ maximum: 9007199254740991, title: 'Maxpages' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
  },
  { title: 'DealershipDataPaginated' },
)

export const DealershipDataPaginatedRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: DealershipDataPaginatedSchema,
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'DealershipDataPaginatedResp' },
)

export const DealershipDataRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(DealershipDataSchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'DealershipDataResp' },
)

export const EndpointListSchema = t.Object(
  { endPoints: t.Optional(t.Array(t.String(), { title: 'Endpoints', default: ['*'] })) },
  { title: 'EndpointList' },
)

export const GenericResponseSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Optional(t.Unknown()),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'GenericResponse' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const VehHistorySchema = t.Object(
  {
    dealerName: t.String({ title: 'Dealername' }),
    firstSeen: t.Date({ title: 'Firstseen' }),
    lastSeen: t.Date({ title: 'Lastseen' }),
    miles: t.Integer({ maximum: 9007199254740991, title: 'Miles' }),
    new: t.Boolean({ title: 'New' }),
    price: t.Number({ title: 'Price' }),
    state: t.String({ title: 'State' }),
    zip: t.Integer({ maximum: 9007199254740991, title: 'Zip' }),
  },
  { title: 'VehHistory' },
)

export const VehHistoryDataSchema = t.Object(
  { data: t.Array(VehHistorySchema, { title: 'Data' }), vin: t.String({ title: 'Vin' }) },
  { title: 'VehHistoryData' },
)

export const HistoryRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: VehHistoryDataSchema,
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'HistoryResp' },
)

export const JSONWebTokenSchema = t.Object(
  {
    createdOn: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Createdon' })),
    expires: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Expires' })),
    token: t.String({ title: 'Token' }),
  },
  { title: 'JSONWebToken' },
)

export const ListingSchema = t.Object(
  {
    askPrice: t.Number({ title: 'Askprice' }),
    brandName: t.String({ title: 'Brandname' }),
    color: t.Optional(t.String({ title: 'Color' })),
    dealerID: t.Integer({ maximum: 9007199254740991, title: 'Dealerid' }),
    firstSeen: t.Date({ title: 'Firstseen' }),
    interiorColor: t.Optional(t.String({ title: 'Interiorcolor' })),
    isNew: t.Boolean({ title: 'Isnew' }),
    lastSeen: t.Date({ title: 'Lastseen' }),
    mileage: t.Optional(t.Number({ title: 'Mileage', default: 0 })),
    modelName: t.String({ title: 'Modelname' }),
    msrp: t.Number({ title: 'Msrp' }),
    vin: t.String({ title: 'Vin' }),
    vinDecode: t.Optional(t.Object({}, { title: 'Vindecode', default: {} })),
    year: t.Number({ title: 'Year' }),
  },
  { title: 'Listing' },
)

export const ListingRespPaginatedSchema = t.Object(
  {
    listings: t.Array(ListingSchema, { title: 'Listings' }),
    maxPages: t.Integer({ maximum: 9007199254740991, title: 'Maxpages' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
  },
  { title: 'ListingRespPaginated' },
)

export const ListingRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: ListingRespPaginatedSchema,
    endDate: t.Optional(t.Date({ title: 'Enddate' })),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
    startDate: t.Optional(t.Date({ title: 'Startdate' })),
  },
  { title: 'ListingResp' },
)

export const ModelDictSchema = t.Object(
  { modelName: t.String({ title: 'Modelname' }) },
  { title: 'ModelDict' },
)

export const ModelRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(ModelDictSchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'ModelResp' },
)

export const ModelYearDistEntrySchema = t.Object(
  {
    brandName: t.String({ title: 'Brandname' }),
    modelName: t.String({ title: 'Modelname' }),
    percentOfMarket: t.Number({ title: 'Percentofmarket' }),
    year: t.Integer({ maximum: 9007199254740991, title: 'Year' }),
  },
  { title: 'ModelYearDistEntry' },
)

export const ModelYearDistRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(ModelYearDistEntrySchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'ModelYearDistResp' },
)

export const RegionRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(t.String(), { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'RegionResp' },
)

export const SimilarSalePriceDataSchema = t.Object(
  {
    daysBack: t.Integer({ maximum: 9007199254740991, title: 'Daysback' }),
    mileCount: t.Integer({ maximum: 9007199254740991, title: 'Milecount' }),
    milesAvg: t.Number({ title: 'Milesavg' }),
    milesStdDev: t.Number({ title: 'Milesstddev' }),
    newCount: t.Integer({ maximum: 9007199254740991, title: 'Newcount' }),
    newSaleAvg: t.Number({ title: 'Newsaleavg' }),
    newSaleStdDev: t.Number({ title: 'Newsalestddev' }),
    usedCount: t.Integer({ maximum: 9007199254740991, title: 'Usedcount' }),
    usedSaleAvg: t.Number({ title: 'Usedsaleavg' }),
    usedSaleStdDev: t.Number({ title: 'Usedsalestddev' }),
  },
  { title: 'SimilarSalePriceData' },
)

export const SimilarSalePriceRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: SimilarSalePriceDataSchema,
    endDate: t.Date({ title: 'Enddate' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
    startDate: t.Date({ title: 'Startdate' }),
  },
  { title: 'SimilarSalePriceResp' },
)

export const SubUserJSONWebTokenSchema = t.Object(
  {
    createdOn: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Createdon' })),
    domain: t.String({ title: 'Domain' }),
    endPoints: t.Optional(t.Array(t.String(), { title: 'Endpoints', default: ['*'] })),
    expires: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Expires' })),
    token: t.String({ title: 'Token' }),
    uuid: t.String({ title: 'Uuid' }),
  },
  { title: 'SubUserJSONWebToken' },
)

export const TopModelEntrySchema = t.Object(
  {
    brandMarketShare: t.Number({ title: 'Brandmarketshare' }),
    brandName: t.String({ title: 'Brandname' }),
    modelName: t.String({ title: 'Modelname' }),
    percentOfBrandSales: t.Number({ title: 'Percentofbrandsales' }),
    percentOfTopSales: t.Number({ title: 'Percentoftopsales' }),
  },
  { title: 'TopModelEntry' },
)

export const TopModelRespSchema = t.Object(
  {
    brandName: t.Optional(t.String({ title: 'Brandname' })),
    cacheTimeLimit: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cachetimelimit', default: 600 }),
    ),
    condition: t.Optional(t.String({ title: 'Condition' })),
    data: t.Array(TopModelEntrySchema, { title: 'Data' }),
    modelName: t.Optional(t.String({ title: 'Modelname' })),
    msg: t.Optional(t.String({ title: 'Msg' })),
    regionName: t.Optional(t.String({ title: 'Regionname' })),
  },
  { title: 'TopModelResp' },
)
