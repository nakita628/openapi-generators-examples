import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AveragesSchema = Type.Object(
  {
    age: Type.Optional(Type.Number({ description: 'Average age of the car' })),
    dom: Type.Optional(
      Type.Number({
        description:
          'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
      }),
    ),
    miles: Type.Optional(Type.Number({ description: 'Mean miles value for the car' })),
    msrp: Type.Optional(Type.Number({ description: 'Mean msrp value for the car' })),
    price: Type.Optional(Type.Number({ description: 'Mean price value for the car' })),
    units: Type.Optional(Type.Number({ description: 'No of units for this car on the market' })),
  },
  { ref: 'Averages' },
)

export type Averages = Static<typeof AveragesSchema>

export const BuildSchema = Type.Object(
  {
    antibrake_sys: Type.Optional(Type.String({ description: 'Antibrake system of the car' })),
    body_subtype: Type.Optional(Type.String({ description: 'Body subtype of the car' })),
    body_type: Type.Optional(Type.String({ description: 'Body type of the car' })),
    city_miles: Type.Optional(Type.String({ description: 'City miles of the car' })),
    city_mpg: Type.Optional(Type.Integer({ description: 'City Mileage in MPG' })),
    cylinders: Type.Optional(Type.Integer({ description: 'No of cylinders of the car' })),
    doors: Type.Optional(Type.Integer({ description: 'No of doors of the car' })),
    drivetrain: Type.Optional(Type.String({ description: 'Drivetrain of the car' })),
    engine: Type.Optional(Type.String({ description: 'Engine of the car' })),
    engine_aspiration: Type.Optional(Type.String({ description: 'Engine aspiration of the car' })),
    engine_block: Type.Optional(Type.String({ description: 'Engine block of the car' })),
    engine_measure: Type.Optional(Type.String({ description: 'Engine block of the car' })),
    engine_size: Type.Optional(Type.Number({ description: 'Engine size of the car' })),
    fuel_type: Type.Optional(Type.String({ description: 'Fuel type of the car' })),
    highway_miles: Type.Optional(Type.String({ description: 'Highway miles of the car' })),
    highway_mpg: Type.Optional(Type.Integer({ description: 'Highway Mileage in MPG' })),
    made_in: Type.Optional(Type.String({ description: 'Made in of the car' })),
    make: Type.Optional(Type.String({ description: 'Car Make' })),
    model: Type.Optional(Type.String({ description: 'Car model' })),
    opt_seating: Type.Optional(Type.String({ description: 'opt seating of the car' })),
    overall_height: Type.Optional(Type.String({ description: 'Overall height of the car' })),
    overall_length: Type.Optional(Type.String({ description: 'Overall length of the car' })),
    overall_width: Type.Optional(Type.String({ description: 'Overall width of the car' })),
    powertrain_type: Type.Optional(Type.String({ description: 'powertrain_type of the car' })),
    short_trim: Type.Optional(Type.String({ description: 'Short trim of the car' })),
    std_seating: Type.Optional(Type.String({ description: 'Std seating of the car' })),
    steering_type: Type.Optional(Type.String({ description: 'Steering type of the car' })),
    tank_size: Type.Optional(Type.String({ description: 'Tank size of the car' })),
    transmission: Type.Optional(Type.String({ description: 'Transmission of the car' })),
    trim: Type.Optional(Type.String({ description: 'Trim of the car' })),
    trim_r: Type.Optional(Type.String({ description: 'Trim_r of the car' })),
    vehicle_type: Type.Optional(Type.String({ description: 'Vehicle type of the car' })),
    year: Type.Optional(Type.Integer({ description: 'Year of the Car' })),
  },
  { ref: 'Build', description: 'Describes the Car specification' },
)

export type Build = Static<typeof BuildSchema>

export const NestDealerSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the dealer' })),
    country: Type.Optional(Type.String({ description: 'country of the dealer' })),
    county: Type.Optional(Type.String({ description: 'county of the dealer' })),
    dealer_type: Type.Optional(
      Type.String({ description: 'Type of dealer (franchise/independent)' }),
    ),
    dealership_group_name: Type.Optional(
      Type.String({ description: 'dealership_group_name of dealer' }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The unique id associated with the dealer in the Marketcheck database',
      }),
    ),
    latitude: Type.Optional(Type.String({ description: 'Latutide for the dealer location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude for the dealer location' })),
    msa_code: Type.Optional(Type.String({ description: 'msa_code of the dealer' })),
    name: Type.Optional(Type.String({ description: 'Name of the dealer' })),
    phone: Type.Optional(Type.String({ description: 'Contact no of the dealer' })),
    seller_email: Type.Optional(Type.String({ description: 'Contact email of the dealer' })),
    state: Type.Optional(Type.String({ description: 'State of the dealer' })),
    street: Type.Optional(Type.String({ description: 'Street of the dealer' })),
    website: Type.Optional(Type.String({ description: 'Website of the dealer' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the dealer' })),
  },
  { ref: 'NestDealer' },
)

export type NestDealer = Static<typeof NestDealerSchema>

export const ListingFinanceSchema = Type.Object(
  {
    down_payment: Type.Optional(
      Type.Number({ description: 'Down payment for this finance offer' }),
    ),
    down_payment_percentage: Type.Optional(
      Type.Number({ description: 'down payment percentage for this finance offer' }),
    ),
    estimated_monthly_payment: Type.Optional(
      Type.Number({ description: 'estimated monthly payment for this finance offer' }),
    ),
    loan_apr: Type.Optional(Type.Number({ description: 'Loan APR for this finance offer' })),
    loan_term: Type.Optional(Type.Integer({ description: 'Loan term for this finance offer' })),
  },
  { ref: 'ListingFinance' },
)

export type ListingFinance = Static<typeof ListingFinanceSchema>

export const ListingLeaseSchema = Type.Object(
  {
    down_payment: Type.Optional(Type.Number({ description: 'Down payment for this lease offer' })),
    estimated_monthly_payment: Type.Optional(
      Type.Number({ description: 'estimated monthly payment for this lease offer' }),
    ),
    lease_term: Type.Optional(Type.Integer({ description: 'Lease term for this lease offer' })),
  },
  { ref: 'ListingLease' },
)

export type ListingLease = Static<typeof ListingLeaseSchema>

export const ListingNestMediaSchema = Type.Object(
  {
    photo_links: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of photo urls for the car' }),
    ),
    photo_links_cached: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of cached photo urls for the car' }),
    ),
  },
  { ref: 'ListingNestMedia' },
)

export type ListingNestMedia = Static<typeof ListingNestMediaSchema>

export const BaseListingSchema = Type.Object(
  {
    base_ext_color: Type.Optional(Type.String({ description: 'Base exterior color of the car' })),
    base_int_color: Type.Optional(Type.String({ description: 'Base interior color of the car' })),
    build: Type.Optional(BuildSchema),
    carfax_1_owner: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    data_source: Type.Optional(Type.String({ description: 'Data source of the listing' })),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the car's location from the specified user lcoation",
      }),
    ),
    dom: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the car' })),
    financing_options: Type.Optional(
      Type.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    in_transit: Type.Optional(Type.Boolean({ description: 'in_transit of the listing' })),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the car' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of car' })),
    is_certified: Type.Optional(Type.Integer({ description: 'Certified car' })),
    is_translated: Type.Optional(Type.Boolean({ description: 'is_translated of the listing' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: Type.Optional(
      Type.Array(ListingLeaseSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the car' }),
    ),
    model_code: Type.Optional(Type.String({ description: 'model_code of the listing' })),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the car' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the car' })),
    price_change_percent: Type.Optional(
      Type.Number({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    ref_miles: Type.Optional(
      Type.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: Type.Optional(
      Type.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the car' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of car in dealers inventory' }),
    ),
    title_type: Type.Optional(Type.String({ description: 'title_type of the listing' })),
    vdp_url: Type.Optional(
      Type.String({ description: 'Vehicle Details Page url of the specific car' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the car' })),
  },
  { ref: 'BaseListing', description: 'Minimal set of attributes describing a listing' },
)

export type BaseListing = Static<typeof BaseListingSchema>

export const SalesStatsSchema = Type.Object(
  {
    absolute_mean_deviation: Type.Optional(Type.Number({ description: 'absolute_mean_deviation' })),
    iqr: Type.Optional(Type.Number({ description: 'iqr' })),
    mean: Type.Optional(Type.Number({ description: 'mean' })),
    median: Type.Optional(Type.Number({ description: 'median' })),
    population_standard_deviation: Type.Optional(
      Type.Number({ description: 'population_standard_deviation' }),
    ),
    standard_deviation: Type.Optional(Type.Number({ description: 'standard_deviation' })),
    trimmed_mean: Type.Optional(Type.Number({ description: 'trimmed_mean' })),
    variance: Type.Optional(Type.Number({ description: 'variance' })),
    weighted_mean: Type.Optional(Type.Number({ description: 'weighted_mean' })),
  },
  { ref: 'SalesStats', description: 'Sales stats response' },
)

export type SalesStats = Static<typeof SalesStatsSchema>

export const BasePopularSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City' })),
    counts: Type.Optional(Type.String({ description: 'Number of sold listings of this model' })),
    dom_stats: Type.Optional(SalesStatsSchema),
    inventoryType: Type.Optional(Type.String({ description: 'Inventory type' })),
    make: Type.Optional(Type.String({ description: 'Make name' })),
    miles_stats: Type.Optional(SalesStatsSchema),
    model: Type.Optional(Type.String({ description: 'Model name' })),
    price_stats: Type.Optional(SalesStatsSchema),
    state: Type.Optional(Type.String({ description: 'State' })),
  },
  { ref: 'BasePopular', description: 'Single popular car in array' },
)

export type BasePopular = Static<typeof BasePopularSchema>

export const CRMResponseSchema = Type.Object(
  {
    for_sale: Type.Optional(
      Type.String({
        description:
          'Boolean to indicate whether given vin has had listing after given date or not',
      }),
    ),
  },
  { ref: 'CRMResponse' },
)

export type CRMResponse = Static<typeof CRMResponseSchema>

export const CacheImageResponseSchema = Type.String({
  ref: 'CacheImageResponse',
  description: 'Cached JPEG image',
})

export type CacheImageResponse = Static<typeof CacheImageResponseSchema>

export const ListingNestExtraAttributesSchema = Type.Object(
  {
    dealer_added_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of dealer added features available with the car',
      }),
    ),
    electronics_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of electronic features available with the car',
      }),
    ),
    exterior_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of exterior features available with the car',
      }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), { description: 'List of Features available with the car' }),
    ),
    interior_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of interior features available with the car',
      }),
    ),
    options: Type.Optional(
      Type.Array(Type.String(), { description: 'Installed Options of the car' }),
    ),
    safety_f: Type.Optional(
      Type.Array(Type.String(), { description: 'List of safety features available with the car' }),
    ),
    seller_comments: Type.Optional(Type.String({ description: 'Seller comments for the car' })),
    standard_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of standard features available with the car',
      }),
    ),
    technical_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of technical features available with the car',
      }),
    ),
  },
  { ref: 'ListingNestExtraAttributes' },
)

export type ListingNestExtraAttributes = Static<typeof ListingNestExtraAttributesSchema>

export const ListingSchema = Type.Object(
  {
    base_ext_color: Type.Optional(Type.String({ description: 'Base exterior color of the car' })),
    base_int_color: Type.Optional(Type.String({ description: 'Base interior color of the car' })),
    build: Type.Optional(BuildSchema),
    carfax_1_owner: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    data_source: Type.Optional(Type.String({ description: 'Data source of the listing' })),
    dealer: Type.Optional(NestDealerSchema),
    dom: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the car' })),
    extra: Type.Optional(ListingNestExtraAttributesSchema),
    financing_options: Type.Optional(
      Type.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    first_seen_at_mc: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped at MC timestamp' }),
    ),
    first_seen_at_mc_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped at MC date' }),
    ),
    first_seen_at_source: Type.Optional(
      Type.Integer({ description: 'Listing first seen at source relisted timestamp' }),
    ),
    first_seen_at_source_date: Type.Optional(
      Type.String({ description: 'Listing first seen at source relisted date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the car' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of car' })),
    is_certified: Type.Optional(Type.Integer({ description: 'Certified car' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: Type.Optional(
      Type.Array(ListingLeaseSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the car' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the car' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the car' })),
    price_change_percent: Type.Optional(
      Type.Number({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    rank: Type.Optional(
      Type.Integer({ description: 'Relative rank of the listing determined by ranking service' }),
    ),
    ref_miles: Type.Optional(
      Type.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: Type.Optional(
      Type.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Score of the ranked listing as per the ranking criteria determined by ranking service',
      }),
    ),
    scraped_at: Type.Optional(Type.Integer({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the car' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of car in dealers inventory' }),
    ),
    vdp_url: Type.Optional(
      Type.String({ description: 'Vehicle Details Page url of the specific car' }),
    ),
    vehicle_registration_mark: Type.Optional(
      Type.String({ description: ' Vehicle Registration Mark of the car' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the car' })),
  },
  {
    ref: 'Listing',
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  },
)

export type Listing = Static<typeof ListingSchema>

export const CarListingRankSchema = Type.Object(
  { ranked_listing: Type.Optional(Type.Object({})) },
  { ref: 'CarListingRank', description: 'Ranking query response' },
)

export type CarListingRank = Static<typeof CarListingRankSchema>

export const CarLocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the car' })),
    county: Type.Optional(Type.String({ description: 'County of the car' })),
    latitude: Type.Optional(Type.String({ description: 'Latitude component of car location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude component of car location' })),
    seller_name: Type.Optional(Type.String({ description: 'Seller name of the car' })),
    street: Type.Optional(Type.String({ description: 'Street address of the car' })),
    zip: Type.Optional(Type.String({ description: 'Zip/Postal code of the car' })),
  },
  { ref: 'CarLocation' },
)

export type CarLocation = Static<typeof CarLocationSchema>

export const CarRankCriteriaSchema = Type.Object(
  {
    carfax_1_owner: Type.Optional(
      Type.Number({
        description:
          'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
        default: 0.9,
      }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Number({
        description:
          'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom: Type.Optional(
      Type.Number({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom_180: Type.Optional(
      Type.Number({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom_active: Type.Optional(
      Type.Number({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    is_certified: Type.Optional(
      Type.Number({
        description: 'Certified car.Weight for this is ranking process between 0-1',
        default: 1,
      }),
    ),
    miles: Type.Optional(
      Type.Number({
        description:
          'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
        default: 0.9,
      }),
    ),
  },
  { ref: 'CarRankCriteria', description: 'Ranking query request' },
)

export type CarRankCriteria = Static<typeof CarRankCriteriaSchema>

export const CarRankRequestSchema = Type.Object(
  {
    listing_ids: Type.Optional(Type.Array(Type.String({ description: 'MC active listing id' }))),
    ranking_criteria: Type.Optional(Type.Object({})),
  },
  { ref: 'CarRankRequest', description: 'Ranking query request' },
)

export type CarRankRequest = Static<typeof CarRankRequestSchema>

export const CarRankResponseSchema = Type.Object(
  {
    num_ranked: Type.Optional(Type.Integer({ description: 'The number of listings ranked' })),
    ranked_listings: Type.Optional(Type.Array(CarListingRankSchema)),
  },
  { ref: 'CarRankResponse', description: 'Ranking query response' },
)

export type CarRankResponse = Static<typeof CarRankResponseSchema>

export const FacetItemSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Facet item count' })),
    item: Type.Optional(Type.String({ description: 'Facet item' })),
  },
  { ref: 'FacetItem' },
)

export type FacetItem = Static<typeof FacetItemSchema>

export const CarSearchFacetsSchema = Type.Object(
  {
    base_exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    base_interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    body_subtype: Type.Optional(Type.Array(FacetItemSchema)),
    body_type: Type.Optional(Type.Array(FacetItemSchema)),
    car_type: Type.Optional(Type.Array(FacetItemSchema)),
    carfax_1_owner: Type.Optional(Type.Array(FacetItemSchema)),
    carfax_clean_title: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    cylinders: Type.Optional(Type.Array(FacetItemSchema)),
    data_source: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_type: Type.Optional(Type.Array(FacetItemSchema)),
    doors: Type.Optional(Type.Array(FacetItemSchema)),
    drivetrain: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    engine_aspiration: Type.Optional(Type.Array(FacetItemSchema)),
    engine_block: Type.Optional(Type.Array(FacetItemSchema)),
    engine_size: Type.Optional(Type.Array(FacetItemSchema)),
    exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name_o: Type.Optional(Type.Array(FacetItemSchema)),
    seller_type: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    trim: Type.Optional(Type.Array(FacetItemSchema)),
    trim_o: Type.Optional(Type.Array(FacetItemSchema)),
    trim_r: Type.Optional(Type.Array(FacetItemSchema)),
    vehicle_type: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'CarSearchFacets' },
)

export type CarSearchFacets = Static<typeof CarSearchFacetsSchema>

export const RangeFacetItemSchema = Type.Object(
  {
    after: Type.Optional(
      Type.Integer({ description: 'Number of listings that have field value after range end' }),
    ),
    before: Type.Optional(
      Type.Integer({ description: 'Number of listings that have field value before range start' }),
    ),
    between: Type.Optional(
      Type.Integer({
        description: 'Number of listings that have field value between range start and range end',
      }),
    ),
    counts: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(Type.Integer()),
          lower_bound: Type.Optional(Type.Integer()),
          upper_bound: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    end: Type.Optional(Type.Integer({ description: 'The end of range' })),
    gap: Type.Optional(Type.Integer({ description: 'The range gap applied for range faceting' })),
    start: Type.Optional(Type.Integer({ description: 'The start of range' })),
  },
  { ref: 'RangeFacetItem' },
)

export type RangeFacetItem = Static<typeof RangeFacetItemSchema>

export const CarSearchRangeFacetsSchema = Type.Object(
  {
    dom: Type.Optional(Type.Object({})),
    dom_180: Type.Optional(Type.Object({})),
    dom_active: Type.Optional(Type.Object({})),
    finance_down_payment: Type.Optional(Type.Object({})),
    finance_emp: Type.Optional(Type.Object({})),
    finance_loan_apr: Type.Optional(Type.Object({})),
    finance_loan_term: Type.Optional(Type.Object({})),
    lease_down_payment: Type.Optional(Type.Object({})),
    lease_emp: Type.Optional(Type.Object({})),
    lease_term: Type.Optional(Type.Object({})),
    miles: Type.Optional(Type.Object({})),
    msrp: Type.Optional(Type.Object({})),
    price: Type.Optional(Type.Object({})),
  },
  { ref: 'CarSearchRangeFacets' },
)

export type CarSearchRangeFacets = Static<typeof CarSearchRangeFacetsSchema>

export const StatsItemSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'count' })),
    max: Type.Optional(Type.Integer({ description: 'Maximum value of the field' })),
    mean: Type.Optional(Type.Number({ description: 'Mean of the field' })),
    median: Type.Optional(Type.Number({ description: 'median of the field' })),
    min: Type.Optional(Type.Integer({ description: 'Minimum value of the field' })),
    missing: Type.Optional(
      Type.Integer({ description: 'count of listings missing particular field' }),
    ),
    stddev: Type.Optional(Type.Number({ description: 'stddev of the field' })),
    sum: Type.Optional(Type.Integer({ description: 'Summation of all values of the field' })),
    sum_of_squares: Type.Optional(Type.Number({ description: 'sum_of_squares of the field' })),
  },
  { ref: 'StatsItem' },
)

export type StatsItem = Static<typeof StatsItemSchema>

export const CarSearchStatsSchema = Type.Object(
  {
    dom: Type.Optional(StatsItemSchema),
    dom_180: Type.Optional(StatsItemSchema),
    dom_active: Type.Optional(StatsItemSchema),
    finance_down_payment: Type.Optional(StatsItemSchema),
    finance_down_payment_per: Type.Optional(StatsItemSchema),
    finance_emp: Type.Optional(StatsItemSchema),
    finance_loan_apr: Type.Optional(StatsItemSchema),
    finance_loan_term: Type.Optional(StatsItemSchema),
    lease_down_payment: Type.Optional(StatsItemSchema),
    lease_emp: Type.Optional(StatsItemSchema),
    lease_term: Type.Optional(StatsItemSchema),
    miles: Type.Optional(StatsItemSchema),
    msrp: Type.Optional(StatsItemSchema),
    price: Type.Optional(StatsItemSchema),
  },
  { ref: 'CarSearchStats' },
)

export type CarSearchStats = Static<typeof CarSearchStatsSchema>

export const ClientFiltersRequestSchema = Type.Object(
  { list: Type.Array(Type.String({ description: 'List of string values for given field' })) },
  { ref: 'ClientFiltersRequest', description: 'A client filters request' },
)

export type ClientFiltersRequest = Static<typeof ClientFiltersRequestSchema>

export const ComparisonPointSchema = Type.Object(
  {
    dealer_indicator: Type.Optional(Type.String({ description: 'Deal Indicator' })),
    fair_deal_price: Type.Optional(Type.Number({ description: 'Fair Deal Price' })),
    similar_vehicles_count: Type.Optional(Type.Number({ description: 'Similar Vehicles Count' })),
    vin_price: Type.Optional(Type.Number({ description: 'Price for Vin' })),
  },
  { ref: 'ComparisonPoint' },
)

export type ComparisonPoint = Static<typeof ComparisonPointSchema>

export const CompetitorsCarDetailsSchema = Type.Object(
  {
    avg_market_value: Type.Optional(Type.String({ description: 'Estimated market value' })),
    miles: Type.Optional(Type.String({ description: 'mileage of car' })),
    name: Type.Optional(Type.String({ description: 'Current car name' })),
    price: Type.Optional(Type.String({ description: 'price of car' })),
  },
  { ref: 'CompetitorsCarDetails' },
)

export type CompetitorsCarDetails = Static<typeof CompetitorsCarDetailsSchema>

export const CompetitorsSameCarsSchema = Type.Object(
  {
    avg_market_value: Type.Optional(
      Type.Number({ description: 'Estimated market value of year make model combination' }),
    ),
    avg_miles: Type.Optional(
      Type.Number({ description: 'Mileage of year make model combination' }),
    ),
    avg_price: Type.Optional(Type.Number({ description: 'Price of year make model combination' })),
    name: Type.Optional(Type.String({ description: 'ymm_comb_name' })),
  },
  { ref: 'CompetitorsSameCars' },
)

export type CompetitorsSameCars = Static<typeof CompetitorsSameCarsSchema>

export const CompetitorsSimilarCarsSchema = Type.Object(
  {
    avg_market_value: Type.Optional(
      Type.Number({ description: 'Average market value of year make model combination' }),
    ),
    avg_miles: Type.Optional(
      Type.Number({ description: 'Average mileage of year make model combination' }),
    ),
    avg_price: Type.Optional(
      Type.Number({ description: 'Average price of year make model combination' }),
    ),
    name: Type.Optional(Type.String({ description: 'ymm_comb_name' })),
  },
  { ref: 'CompetitorsSimilarCars' },
)

export type CompetitorsSimilarCars = Static<typeof CompetitorsSimilarCarsSchema>

export const CompetitorsPointSchema = Type.Object(
  {
    current_car: Type.Optional(CompetitorsCarDetailsSchema),
    same_car_models: Type.Optional(Type.Array(CompetitorsSameCarsSchema)),
    similar_car_models: Type.Optional(Type.Array(CompetitorsSimilarCarsSchema)),
  },
  { ref: 'CompetitorsPoint' },
)

export type CompetitorsPoint = Static<typeof CompetitorsPointSchema>

export const DailyStatsNestedJsonSchema = Type.Object(
  {
    interquartile_range: Type.Optional(Type.Number({ description: 'Interquartile range' })),
    mean: Type.Optional(Type.Number({ description: 'Mean' })),
    median: Type.Optional(Type.Number({ description: 'Median' })),
    population_standard_deviation: Type.Optional(
      Type.Number({ description: 'population standard deviation' }),
    ),
    standard_deviation: Type.Optional(Type.Number({ description: 'Standard Deviation' })),
    trimmed_mean: Type.Optional(Type.Number({ description: 'Trimmed Mean' })),
    variance: Type.Optional(Type.Number({ description: 'variance' })),
  },
  { ref: 'DailyStatsNestedJson', description: 'All nested JSON of stats' },
)

export type DailyStatsNestedJson = Static<typeof DailyStatsNestedJsonSchema>

export const DailyStatsSchema = Type.Object(
  {
    dom: Type.Optional(DailyStatsNestedJsonSchema),
    miles_stats: Type.Optional(DailyStatsNestedJsonSchema),
    price_stats: Type.Optional(DailyStatsNestedJsonSchema),
    units_for_sale: Type.Optional(
      Type.Number({ description: 'Number of units of this car for sale on the market' }),
    ),
  },
  { ref: 'DailyStats' },
)

export type DailyStats = Static<typeof DailyStatsSchema>

export const DealerSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the dealer' })),
    country: Type.Optional(Type.String({ description: 'country of the dealer' })),
    data_source: Type.Optional(Type.String({ description: 'Datasource of the dealer' })),
    dealer_type: Type.Optional(
      Type.String({ description: 'Type of dealer (franchise/independent)' }),
    ),
    dealership_group_name: Type.Optional(
      Type.String({ description: 'Dealership group name of dealer' }),
    ),
    distance: Type.Optional(Type.Number({ description: 'Distance of dealer from given location' })),
    id: Type.Optional(
      Type.String({
        description: 'The unique id associated with the dealer in the Marketcheck database',
      }),
    ),
    inventory_url: Type.Optional(Type.String({ description: 'Website of the dealer' })),
    latitude: Type.Optional(Type.String({ description: 'Latutide for the dealer location' })),
    listing_count: Type.Optional(Type.Integer({ description: 'Listing count of the dealer' })),
    location_ll: Type.Optional(Type.String({ description: 'location_ll for the dealer location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude for the dealer location' })),
    seller_email: Type.Optional(Type.String({ description: 'Contact email of the dealer' })),
    seller_name: Type.Optional(Type.String({ description: 'Name of the dealer' })),
    seller_phone: Type.Optional(Type.String({ description: 'Contact no of the dealer' })),
    state: Type.Optional(Type.String({ description: 'State of the dealer' })),
    status: Type.Optional(Type.String({ description: 'Status of the dealer' })),
    street: Type.Optional(Type.String({ description: 'Street of the dealer' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the dealer' })),
  },
  { ref: 'Dealer' },
)

export type Dealer = Static<typeof DealerSchema>

export const DealerLandingPageSchema = Type.Object(
  {
    crawled_at: Type.Optional(
      Type.Number({ description: 'The timestamp indicating the time when the SRP was cached' }),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML string for the listing web page' })),
    srp_url: Type.Optional(Type.String({ description: 'The URL of the SRP' })),
  },
  { ref: 'DealerLandingPage', description: 'Describes the dealer landing page (SRP) HTML object' },
)

export type DealerLandingPage = Static<typeof DealerLandingPageSchema>

export const RatingComponentsSchema = Type.Object(
  {
    actual_rating: Type.Optional(Type.Number({ description: 'rating of car on that condition' })),
    rating_condition: Type.Optional(
      Type.String({ description: 'Specifices rating condition parameter' }),
    ),
  },
  { ref: 'RatingComponents' },
)

export type RatingComponents = Static<typeof RatingComponentsSchema>

export const DealerRatingSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the dealer' })),
    latitude: Type.Optional(Type.String({ description: 'Latutide for the dealer location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude for the dealer location' })),
    name: Type.Optional(Type.String({ description: 'Name of the dealer' })),
    overall_rating: Type.Optional(
      Type.Number({ description: 'Overall rating of the dealership on scale 1-5' }),
    ),
    rating_components: Type.Optional(Type.Array(RatingComponentsSchema)),
    state: Type.Optional(Type.String({ description: 'State of the dealer' })),
    street: Type.Optional(Type.String({ description: 'Street of the dealer' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the dealer' })),
  },
  { ref: 'DealerRating' },
)

export type DealerRating = Static<typeof DealerRatingSchema>

export const ReviewComponentsSchema = Type.Object(
  {
    actual_review: Type.Optional(
      Type.String({ description: 'review of car given by current user' }),
    ),
    user_name: Type.Optional(Type.String({ description: 'Name of user who has given review' })),
    user_rating: Type.Optional(
      Type.Number({ description: 'rating for dealer given by user ranging from 1-5' }),
    ),
  },
  { ref: 'ReviewComponents' },
)

export type ReviewComponents = Static<typeof ReviewComponentsSchema>

export const DealerReviewSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the dealer' })),
    latitude: Type.Optional(Type.String({ description: 'Latutide for the dealer location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude for the dealer location' })),
    name: Type.Optional(Type.String({ description: 'Name of the dealer' })),
    overall_reviews: Type.Optional(
      Type.Number({ description: 'Overall reviews of the dealership' }),
    ),
    review_components: Type.Optional(Type.Array(ReviewComponentsSchema)),
    state: Type.Optional(Type.String({ description: 'State of the dealer' })),
    street: Type.Optional(Type.String({ description: 'Street of the dealer' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the dealer' })),
  },
  { ref: 'DealerReview' },
)

export type DealerReview = Static<typeof DealerReviewSchema>

export const DealersResponseSchema = Type.Object(
  {
    dealers: Type.Optional(Type.Array(DealerSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'number of dealers found' })),
  },
  { ref: 'DealersResponse', description: 'Dealers Response' },
)

export type DealersResponse = Static<typeof DealersResponseSchema>

export const DepreciationStatsSchema = Type.Object(
  {
    current_value: Type.Optional(
      Type.Number({ description: 'Price of year make model combination' }),
    ),
    five_year_from_now: Type.Optional(
      Type.Number({ description: 'price after five year from now' }),
    ),
    five_year_from_now_percent: Type.Optional(
      Type.Number({ description: 'price depreciation percent after five year from now' }),
    ),
    name: Type.Optional(Type.String({ description: 'ymm_comb_name' })),
    one_year_from_now: Type.Optional(Type.Number({ description: 'price after one year from now' })),
    one_year_from_now_percent: Type.Optional(
      Type.Number({ description: 'price depreciation percent after one year from now' }),
    ),
    two_year_from_now: Type.Optional(Type.Number({ description: 'price after two year from now' })),
    two_year_from_now_percent: Type.Optional(
      Type.Number({ description: 'price depreciation percent after two year from now' }),
    ),
  },
  { ref: 'DepreciationStats' },
)

export type DepreciationStats = Static<typeof DepreciationStatsSchema>

export const DepreciationPointSchema = Type.Object(
  { similar_models: Type.Optional(Type.Array(DepreciationStatsSchema)) },
  { ref: 'DepreciationPoint' },
)

export type DepreciationPoint = Static<typeof DepreciationPointSchema>

export const EconomySchema = Type.Object(
  {
    ghg_emissions_indicator: Type.Optional(
      Type.String({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
    ),
    ghg_emissions_rating: Type.Optional(
      Type.Number({
        description:
          'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
      }),
    ),
    smog_indicator: Type.Optional(
      Type.String({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
    ),
    smog_rating: Type.Optional(
      Type.Number({
        description:
          "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
      }),
    ),
  },
  { ref: 'Economy' },
)

export type Economy = Static<typeof EconomySchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error code' })),
    message: Type.Optional(Type.String({ description: 'Error message' })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FareValueSchema = Type.Object(
  {
    avg_days_to_sold_local: Type.Optional(
      Type.Integer({
        description: 'Average days to sold of car around given postal code & radius',
      }),
    ),
    avg_days_to_sold_national: Type.Optional(
      Type.Integer({ description: 'Average days to sold of car for all available listings' }),
    ),
    fmv_local: Type.Optional(
      Type.Integer({
        description:
          'Fare value calculated for all available listing around given postal code & radius',
      }),
    ),
    fmv_national: Type.Optional(
      Type.Integer({ description: 'Fare value calculated for all available listing' }),
    ),
  },
  {
    ref: 'FareValue',
    description: 'Fare value of a car',
    examples: [
      {
        avg_days_to_sold_local: 32,
        avg_days_to_sold_national: 42,
        fmv_local: 13854,
        fmv_national: 13915,
      },
    ],
  },
)

export type FareValue = Static<typeof FareValueSchema>

export const FuelEfficiencySchema = Type.Object(
  {
    annual_miles: Type.Optional(Type.Number({ description: 'Annual Miles of Car' })),
    city_mileage: Type.Optional(Type.String({ description: 'City Mileage in MPG' })),
    combined_mileage: Type.Optional(Type.String({ description: 'Combined Mileage' })),
    highway_mileage: Type.Optional(Type.String({ description: 'Highway Mileage in MPG' })),
    monthly_fuel_expense: Type.Optional(Type.Number({ description: 'Monthly fuel expense' })),
  },
  { ref: 'FuelEfficiency' },
)

export type FuelEfficiency = Static<typeof FuelEfficiencySchema>

export const GetClientFiltersResponseSchema = Type.Object(
  {
    list: Type.Optional(Type.String({ description: 'Description of operation' })),
    status: Type.Optional(Type.Integer({ description: 'status code of operation' })),
  },
  { ref: 'GetClientFiltersResponse', description: 'A client filters response' },
)

export type GetClientFiltersResponse = Static<typeof GetClientFiltersResponseSchema>

export const HeavyEquipmentsBuildSchema = Type.Object(
  {
    body_type: Type.Optional(Type.String({ description: 'Body type of the heavy equipment' })),
    category: Type.Optional(Type.String({ description: 'Heavy equipment category' })),
    condition: Type.Optional(Type.String({ description: 'Heavy equipment condition' })),
    drivetrain: Type.Optional(Type.String({ description: 'Drivetrain of the heavy equipment' })),
    engine: Type.Optional(Type.String({ description: 'Engine of the heavy equipment' })),
    fuel_type: Type.Optional(Type.String({ description: 'Fuel type of the heavy equipment' })),
    make: Type.Optional(Type.String({ description: 'Heavy equipment Make' })),
    model: Type.Optional(Type.String({ description: 'Heavy equipment model' })),
    sub_category: Type.Optional(Type.String({ description: 'Heavy equipment sub_category' })),
    transmission: Type.Optional(
      Type.String({ description: 'Transmission of the heavy equipment' }),
    ),
    trim: Type.Optional(Type.String({ description: 'Trim of the heavy equipment' })),
    year: Type.Optional(Type.Integer({ description: 'Year of the heavy equipment' })),
  },
  { ref: 'HeavyEquipmentsBuild', description: 'Describes the Heavy Equipments specification' },
)

export type HeavyEquipmentsBuild = Static<typeof HeavyEquipmentsBuildSchema>

export const HeavyEquipmentsBaseListingSchema = Type.Object(
  {
    build: Type.Optional(HeavyEquipmentsBuildSchema),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the quipments's location from the specified user lcoation",
      }),
    ),
    dp_url: Type.Optional(
      Type.String({ description: 'Details Page url of the specific heavy equipment' }),
    ),
    exterior_color: Type.Optional(
      Type.String({ description: 'Exterior color of the heavy equipment' }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(
      Type.String({ description: 'Interior color of the heavy equipment' }),
    ),
    inventory_type: Type.Optional(
      Type.String({ description: 'Inventory type of heavy equipment' }),
    ),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({
        description: 'Odometer reading / reported miles usage for the heavy equipment',
      }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the heavy equipment' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the heavy equipment' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the heavy equipment' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of heavy equipment in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the heavy equipment' })),
  },
  { ref: 'HeavyEquipmentsBaseListing', description: 'Base heavy equipment listing' },
)

export type HeavyEquipmentsBaseListing = Static<typeof HeavyEquipmentsBaseListingSchema>

export const RVBuildSchema = Type.Object(
  {
    area: Type.Optional(Type.String({ description: 'Area of the RV' })),
    class: Type.Optional(Type.String({ description: 'Class of the RV' })),
    engine: Type.Optional(Type.String({ description: 'Engine of the RV' })),
    fuel_type: Type.Optional(Type.String({ description: 'Fuel type of the RV' })),
    gvwr: Type.Optional(Type.String({ description: 'Gross Vehicle Weight Ratio of RV' })),
    length: Type.Optional(Type.String({ description: 'Length of the RV' })),
    made_in: Type.Optional(Type.String({ description: 'Made in of the RV' })),
    make: Type.Optional(Type.String({ description: 'RV Make' })),
    model: Type.Optional(Type.String({ description: 'RV model' })),
    sleeps: Type.Optional(Type.String({ description: 'Sleeps of the RV' })),
    slideouts: Type.Optional(Type.String({ description: 'Slideouts of the RV' })),
    transmission: Type.Optional(Type.String({ description: 'Transmission of the RV' })),
    year: Type.Optional(Type.Integer({ description: 'Year of the RV' })),
  },
  { ref: 'RVBuild', description: 'Describes the RV specification' },
)

export type RVBuild = Static<typeof RVBuildSchema>

export const HeavyEquipmentsListingSchema = Type.Object(
  {
    build: Type.Optional(RVBuildSchema),
    dealer: Type.Optional(NestDealerSchema),
    dp_url: Type.Optional(
      Type.String({ description: 'Details Page url of the specific heavy equipment' }),
    ),
    exterior_color: Type.Optional(
      Type.String({ description: 'Exterior color of the heavy equipment' }),
    ),
    extra: Type.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(
      Type.String({ description: 'Interior color of the heavy equipment' }),
    ),
    inventory_type: Type.Optional(
      Type.String({ description: 'Inventory type of heavy equipment' }),
    ),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({
        description: 'Odometer reading / reported miles usage for the heavy equipment',
      }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the heavy equipment' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the heavy equipment' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the heavy equipment' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of heavy equipment in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the heavy equipment' })),
  },
  {
    ref: 'HeavyEquipmentsListing',
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  },
)

export type HeavyEquipmentsListing = Static<typeof HeavyEquipmentsListingSchema>

export const HeavyEquipmentsSearchFacetsSchema = Type.Object(
  {
    body_type: Type.Optional(Type.Array(FacetItemSchema)),
    category: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    cylinders: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    drivetrain: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    inventory_type: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    sub_category: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    trim: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'HeavyEquipmentsSearchFacets' },
)

export type HeavyEquipmentsSearchFacets = Static<typeof HeavyEquipmentsSearchFacetsSchema>

export const HeavyEquipmentsSearchRangeFacetsSchema = Type.Object(
  {
    hours_used: Type.Optional(Type.Object({})),
    miles: Type.Optional(Type.Object({})),
    price: Type.Optional(Type.Object({})),
  },
  { ref: 'HeavyEquipmentsSearchRangeFacets' },
)

export type HeavyEquipmentsSearchRangeFacets = Static<typeof HeavyEquipmentsSearchRangeFacetsSchema>

export const HeavyEquipmentsSearchStatsSchema = Type.Object(
  {
    hours_used: Type.Optional(StatsItemSchema),
    miles: Type.Optional(StatsItemSchema),
    price: Type.Optional(StatsItemSchema),
  },
  { ref: 'HeavyEquipmentsSearchStats' },
)

export type HeavyEquipmentsSearchStats = Static<typeof HeavyEquipmentsSearchStatsSchema>

export const HeavyEquipmentsSearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(Type.Object({})),
    listings: Type.Optional(Type.Array(HeavyEquipmentsBaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(Type.Object({})),
    stats: Type.Optional(Type.Object({})),
  },
  { ref: 'HeavyEquipmentsSearchResponse', description: 'Heavy Equipments search query response' },
)

export type HeavyEquipmentsSearchResponse = Static<typeof HeavyEquipmentsSearchResponseSchema>

export const HistoricalListingSchema = Type.Object(
  {
    carfax_1_owner: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    city: Type.Optional(Type.String({ description: 'City of the listing' })),
    data_source: Type.Optional(Type.String({ description: 'Data source of the listing' })),
    dealer_id: Type.Optional(
      Type.Integer({ description: 'Unique MC assigned dealers id for the listing' }),
    ),
    dom: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the car' })),
    financing_options: Type.Optional(
      Type.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the car' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of car' })),
    is_certified: Type.Optional(Type.Integer({ description: 'Certified car' })),
    is_searchable: Type.Optional(
      Type.String({ description: 'Flag to indicate listing is marked searchable or not' }),
    ),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    latitude: Type.Optional(Type.String({ description: 'Latitude of the listing' })),
    leasing_options: Type.Optional(
      Type.Array(ListingLeaseSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    longitude: Type.Optional(Type.String({ description: 'Longitude of the listing' })),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the car' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the car' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the car' })),
    ref_miles: Type.Optional(
      Type.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: Type.Optional(
      Type.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: Type.Optional(Type.Integer({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_name: Type.Optional(
      Type.String({ description: 'Seller name of the listing from the Marketcheck database' }),
    ),
    seller_name_o: Type.Optional(
      Type.String({ description: 'Seller name of the listing from the Marketcheck database' }),
    ),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the car' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    state: Type.Optional(Type.String({ description: 'State of the listing' })),
    status_date: Type.Optional(Type.Integer({ description: 'Timestamp of status date' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of car in dealers inventory' }),
    ),
    street: Type.Optional(Type.String({ description: 'Street of the listing' })),
    trim_r: Type.Optional(Type.String({ description: 'Trim of the car' })),
    vdp_url: Type.Optional(
      Type.String({ description: 'Vehicle Details Page url of the specific car' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the car' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the listing' })),
  },
  { ref: 'HistoricalListing', description: 'Represents a car history entry' },
)

export type HistoricalListing = Static<typeof HistoricalListingSchema>

export const ListingDebugAttributesSchema = Type.Object(
  {
    cycle_id: Type.Optional(Type.Number({ description: 'Cycle id' })),
    robot_id: Type.Optional(Type.Number({ description: 'Robot id' })),
    scraped_at: Type.Optional(Type.String({ description: 'Scraped date and time' })),
    taxonomy_vin: Type.Optional(Type.String({ description: 'Taxonomy vin' })),
    template_id: Type.Optional(Type.Number({ description: 'Template id' })),
    user_id: Type.Optional(Type.Number({ description: 'User id' })),
  },
  { ref: 'ListingDebugAttributes' },
)

export type ListingDebugAttributes = Static<typeof ListingDebugAttributesSchema>

export const ListingExtraAttributesSchema = Type.Object(
  {
    dealer_added_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of dealer added features available with the car',
      }),
    ),
    electronics_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of electronic features available with the car',
      }),
    ),
    exterior_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of exterior features available with the car',
      }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), { description: 'List of Features available with the car' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of interior features available with the car',
      }),
    ),
    options: Type.Optional(
      Type.Array(Type.String(), { description: 'Installed Options of the car' }),
    ),
    safety_f: Type.Optional(
      Type.Array(Type.String(), { description: 'List of safety features available with the car' }),
    ),
    seller_cmts: Type.Optional(Type.String({ description: 'Seller comment for the car' })),
    standard_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of standard features available with the car',
      }),
    ),
    technical_f: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of technical features available with the car',
      }),
    ),
  },
  { ref: 'ListingExtraAttributes' },
)

export type ListingExtraAttributes = Static<typeof ListingExtraAttributesSchema>

export const ListingMediaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    photo_links: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of photo urls for the car' }),
    ),
    photo_url: Type.Optional(Type.String({ description: 'Single photo url of the car' })),
  },
  { ref: 'ListingMedia' },
)

export type ListingMedia = Static<typeof ListingMediaSchema>

export const ListingVDPSchema = Type.Object(
  {
    crawled_at: Type.Optional(
      Type.Number({ description: 'The timestamp indicating the time when the VDP was cached' }),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML string for the listing web page' })),
    vdp_url: Type.Optional(Type.String({ description: 'The URL of the VDP' })),
  },
  { ref: 'ListingVDP', description: 'Describes the VDP (Vehicle Details Page) HTML object' },
)

export type ListingVDP = Static<typeof ListingVDPSchema>

export const LocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the listing' })),
    latitude: Type.Optional(Type.Number({ description: 'Latitude component of the location' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude component of the location' })),
    state: Type.Optional(Type.String({ description: 'State of the listing' })),
    zip: Type.Optional(Type.String({ description: 'Zip of the listing' })),
  },
  { ref: 'Location', description: 'Represents a location' },
)

export type Location = Static<typeof LocationSchema>

export const MakeModelSchema = Type.Object(
  { make: Type.Optional(Type.String()), model: Type.Optional(Type.String()) },
  { ref: 'MakeModel' },
)

export type MakeModel = Static<typeof MakeModelSchema>

export const MdsSchema = Type.Object(
  {
    make: Type.Optional(Type.String({ description: 'Make of vin provided' })),
    mds: Type.Optional(Type.Integer({ description: 'Provides Market days supply count' })),
    model: Type.Optional(Type.String({ description: 'Model of vin provided' })),
    sold_vins: Type.Optional(
      Type.Array(Type.String({ description: 'Sold vins array' }), {
        description: 'Sold vins array',
      }),
    ),
    total_active_cars_for_ymmt: Type.Optional(
      Type.Integer({ description: 'Active cars for ymmt combination' }),
    ),
    total_cars_sold_in_last_45_days: Type.Optional(
      Type.Integer({ description: 'Cars sold in last 45 days' }),
    ),
    trim: Type.Optional(Type.String({ description: 'Trim of vin provided' })),
    year: Type.Optional(Type.Integer({ description: 'Year of vin provided' })),
  },
  {
    ref: 'Mds',
    description: 'Describes Market days supply results for year make model trim combination',
  },
)

export type Mds = Static<typeof MdsSchema>

export const MotorcycleBuildSchema = Type.Object(
  {
    body_type: Type.Optional(Type.String({ description: 'Body type of the motorcycle' })),
    cylinders: Type.Optional(Type.Integer({ description: 'No of cylinders of the motorcycle' })),
    drivetrain: Type.Optional(Type.String({ description: 'Drivetrain of the motorcycle' })),
    dry_weight: Type.Optional(Type.String({ description: 'Dry weight of motorcycle' })),
    engine: Type.Optional(Type.String({ description: 'Engine of the motorcycle' })),
    fuel_type: Type.Optional(Type.String({ description: 'Fuel type of the motorcycle' })),
    made_in: Type.Optional(Type.String({ description: 'Made in of the motorcycle' })),
    make: Type.Optional(Type.String({ description: 'Motorcycle Make' })),
    model: Type.Optional(Type.String({ description: 'Motorcycle model' })),
    transmission: Type.Optional(Type.String({ description: 'Transmission of the motorcycle' })),
    trim: Type.Optional(Type.String({ description: 'Trim of the motorcycle' })),
    vehicle_type: Type.Optional(Type.String({ description: 'Vehicle type of the motorcycle' })),
    year: Type.Optional(Type.Integer({ description: 'Year of the motorcycle' })),
  },
  { ref: 'MotorcycleBuild', description: 'Describes the Motorcycle specification' },
)

export type MotorcycleBuild = Static<typeof MotorcycleBuildSchema>

export const MotorcycleBaseListingSchema = Type.Object(
  {
    build: Type.Optional(MotorcycleBuildSchema),
    color: Type.Optional(Type.String({ description: 'Color of the motorcycle' })),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the motorcycle's location from the specified user lcoation",
      }),
    ),
    dp_url: Type.Optional(
      Type.String({ description: 'Details Page url of the specific motorcycle' }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of motorcycle' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the motorcycle' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the motorcycle' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the motorcycle' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the motorcycle' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of motorcycle in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the Motorcycle' })),
  },
  { ref: 'MotorcycleBaseListing', description: 'Base motorcycle listing' },
)

export type MotorcycleBaseListing = Static<typeof MotorcycleBaseListingSchema>

export const MotorcycleListingSchema = Type.Object(
  {
    build: Type.Optional(MotorcycleBuildSchema),
    color: Type.Optional(Type.String({ description: 'Color of the motorcycle' })),
    dealer: Type.Optional(NestDealerSchema),
    dp_url: Type.Optional(
      Type.String({ description: 'Details Page url of the specific motorcycle' }),
    ),
    extra: Type.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of motorcycle' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the motorcycle' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the motorcycle' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the motorcycle' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the motorcycle' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of motorcycle in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the Motorcycle' })),
  },
  {
    ref: 'MotorcycleListing',
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  },
)

export type MotorcycleListing = Static<typeof MotorcycleListingSchema>

export const MotorcycleSearchFacetsSchema = Type.Object(
  {
    body_type: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    color: Type.Optional(Type.Array(FacetItemSchema)),
    cylinders: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    drivetrain: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    inventory_type: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    trim: Type.Optional(Type.Array(FacetItemSchema)),
    vehicle_type: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'MotorcycleSearchFacets' },
)

export type MotorcycleSearchFacets = Static<typeof MotorcycleSearchFacetsSchema>

export const MotorcycleSearchRangeFacetsSchema = Type.Object(
  { miles: Type.Optional(Type.Object({})), price: Type.Optional(Type.Object({})) },
  { ref: 'MotorcycleSearchRangeFacets' },
)

export type MotorcycleSearchRangeFacets = Static<typeof MotorcycleSearchRangeFacetsSchema>

export const MotorcycleSearchStatsSchema = Type.Object(
  { miles: Type.Optional(StatsItemSchema), price: Type.Optional(StatsItemSchema) },
  { ref: 'MotorcycleSearchStats' },
)

export type MotorcycleSearchStats = Static<typeof MotorcycleSearchStatsSchema>

export const MotorcycleSearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(Type.Object({})),
    listings: Type.Optional(Type.Array(MotorcycleBaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(Type.Object({})),
    stats: Type.Optional(Type.Object({})),
  },
  { ref: 'MotorcycleSearchResponse', description: 'Motorcycle search query response' },
)

export type MotorcycleSearchResponse = Static<typeof MotorcycleSearchResponseSchema>

export const NeoVINSchema = Type.Object(
  {
    available_options_details: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
        },
      ),
    ),
    body_subtype: Type.Optional(Type.String({ description: 'Body subtype (cab) of the vehicle' })),
    body_type: Type.Optional(Type.String({ description: 'Body type of the vehicle' })),
    city_mpg: Type.Optional(Type.Number({ description: 'City miles per gallon' })),
    combined_msrp: Type.Optional(
      Type.Number({
        description:
          'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
      }),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'vin first decoded at timestamp' })),
    created_at_date: Type.Optional(Type.String({ description: 'vin first decoded at date' })),
    decode_version: Type.Optional(
      Type.Integer({
        description: 'This will represent if previous vin decode values are updated',
      }),
    ),
    delivery_charges: Type.Optional(
      Type.Number({ description: 'Manufacturer defined delivery charges' }),
    ),
    doors: Type.Optional(Type.Integer({ description: 'Number of doors on the vehicle' })),
    drivetrain: Type.Optional(Type.String({ description: 'Identified drivetrain of the vehicle' })),
    engine: Type.Optional(
      Type.String({
        description:
          'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
      }),
    ),
    exterior_color: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The manufacturer defined option code and name for the exterior color of the vehicle',
        },
      ),
    ),
    features: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        },
      ),
    ),
    fuel_type: Type.Optional(Type.String({ description: 'Identified Fuel type of the vehicle' })),
    height: Type.Optional(Type.Number({ description: 'Overall height of the vehicle (in)' })),
    highway_mpg: Type.Optional(Type.Number({ description: 'Highway miles per gallon' })),
    installed_equipment: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        },
      ),
    ),
    installed_options_details: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
        },
      ),
    ),
    installed_options_msrp: Type.Optional(
      Type.Number({
        description: 'Calculated combination of the MSRP for the installed options and packages',
      }),
    ),
    interior_color: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The manufacturer defined option code and name for the interior color of the vehicle',
        },
      ),
    ),
    length: Type.Optional(Type.Number({ description: 'Overall length of the vehicle (in)' })),
    listing_confidence: Type.Optional(
      Type.String({
        description:
          'Identification of primary source data used for trim and installed colors and options',
      }),
    ),
    make: Type.Optional(Type.String({ description: 'Make of the vehicle' })),
    manufacturer_code: Type.Optional(
      Type.String({ description: 'Manufacturer code of the vehicle' }),
    ),
    model: Type.Optional(Type.String({ description: 'Model of the vehicle' })),
    msrp: Type.Optional(
      Type.Number({
        description:
          'Base MSRP as defined for the defined version of that vehicle with no options installed',
      }),
    ),
    options_packages: Type.Optional(
      Type.String({ description: 'Option and package codes installed on the vehicle' }),
    ),
    package_code: Type.Optional(
      Type.String({
        description:
          'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
      }),
    ),
    package_description: Type.Optional(
      Type.String({
        description:
          'Extracted manufacturer package code description (where available / applicable)',
      }),
    ),
    seating_capacity: Type.Optional(
      Type.Number({ description: 'Identified seating capacity of the vehicle' }),
    ),
    squish_vin: Type.Optional(
      Type.String({ description: 'Vin prefix identification used in the decoding of the vehicle' }),
    ),
    transmission: Type.Optional(
      Type.String({ description: 'Identified installed Transmission of the vehicle' }),
    ),
    transmission_confidence: Type.Optional(
      Type.String({
        description:
          'Identification of confidence related to the selection of the installed transmission',
      }),
    ),
    transmission_description: Type.Optional(
      Type.String({ description: 'The description of the installed transmission' }),
    ),
    trim: Type.Optional(Type.String({ description: 'Trim of the vehicle' })),
    trim_confidence: Type.Optional(
      Type.String({
        description: 'Identification of confidence related to the selection of the trim',
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'vin last decoded at timestamp' })),
    updated_at_date: Type.Optional(Type.String({ description: 'vin last decoded at date' })),
    version: Type.Optional(Type.String({ description: 'Version Name of the vehicle' })),
    version_confidence: Type.Optional(
      Type.String({
        description: 'Identification of confidence related to the selection of the vehicle version',
      }),
    ),
    vin: Type.Optional(Type.String({ description: '17 char long VIN of the vehicle' })),
    weight: Type.Optional(Type.Number({ description: 'Gross vehicle weight (lbs)' })),
    width: Type.Optional(Type.Number({ description: 'Overall width of the vehicle (in)' })),
    year: Type.Optional(Type.Integer({ description: 'Model Year of the vehicle' })),
  },
  { ref: 'NeoVIN', description: 'Describes the NeoVIN specification' },
)

export type NeoVIN = Static<typeof NeoVINSchema>

export const PlotPointSchema = Type.Object(
  {
    dom: Type.Optional(Type.Number({ description: 'DOM' })),
    id: Type.Optional(Type.String({ description: 'Listing id' })),
    miles: Type.Optional(Type.Number({ description: 'Miles' })),
    msrp: Type.Optional(Type.Number({ description: 'Msrp' })),
    price: Type.Optional(Type.Number({ description: 'Price' })),
    seller_name: Type.Optional(Type.String({ description: 'Seller name' })),
    vin: Type.Optional(Type.String({ description: 'Vin' })),
  },
  { ref: 'PlotPoint' },
)

export type PlotPoint = Static<typeof PlotPointSchema>

export const PopularCarsSchema = Type.Object(
  {
    new_top50: Type.Optional(
      Type.Array(BasePopularSchema, { description: 'Array of all new top 50 cars' }),
    ),
    used_top50: Type.Optional(
      Type.Array(BasePopularSchema, { description: 'Array of all used top 50 cars' }),
    ),
  },
  { ref: 'PopularCars', description: 'Top 50 popular cars' },
)

export type PopularCars = Static<typeof PopularCarsSchema>

export const PopularityItemSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'Color depending upon left and right analysis numbers' }),
    ),
    delta_percent: Type.Optional(Type.Number({ description: 'Delta percent' })),
    difference: Type.Optional(
      Type.Number({ description: 'Difference depending upon left and right analysis' }),
    ),
    left: Type.Optional(
      Type.Number({
        description: 'Left side rating for above description (2016 ford F-150 Lariat)',
      }),
    ),
    right: Type.Optional(
      Type.Number({ description: 'Right side rating for above description (All Other Cars)' }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
      }),
    ),
    thumbs: Type.Optional(
      Type.String({ description: 'Thumbs up/down depending upon left and right analysis numbers' }),
    ),
  },
  { ref: 'PopularityItem' },
)

export type PopularityItem = Static<typeof PopularityItemSchema>

export const PredictedSpecsSchema = Type.Object(
  {
    base_exterior_color: Type.Optional(
      Type.String({ description: 'Base exterior color of vehicle' }),
    ),
    base_interior_color: Type.Optional(
      Type.String({ description: 'base interior color of vehicle' }),
    ),
    carfax_1_owner: Type.Optional(
      Type.Boolean({ description: 'Indicates whether car has had only one owner or not' }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Boolean({ description: 'Indicates whether car has clean ownership records' }),
    ),
    city_mpg: Type.Optional(Type.Number({ description: 'City mileage' })),
    cylinders: Type.Optional(Type.Integer({ description: 'Number of cylinders' })),
    doors: Type.Optional(Type.Integer({ description: 'Number of doors' })),
    drivetrain: Type.Optional(Type.String({ description: 'Drivetrain of the vehicle' })),
    engine_block: Type.Optional(Type.String({ description: 'Engine block of the vehicle' })),
    engine_size: Type.Optional(Type.Number({ description: 'Engine size' })),
    highway_mpg: Type.Optional(Type.Number({ description: 'Highway mileage' })),
    is_certified: Type.Optional(Type.Boolean({ description: 'Certified vehicle' })),
    latitude: Type.Optional(Type.Number({ description: 'Latutide for the vehicle location' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude for the vehicle location' })),
    make: Type.Optional(Type.String({ description: 'make' })),
    miles: Type.Optional(Type.Integer({ description: 'Miles' })),
    model: Type.Optional(Type.String({ description: 'model' })),
    transmission: Type.Optional(Type.String({ description: 'transmission' })),
    trim: Type.Optional(Type.String({ description: 'trim' })),
    year: Type.Optional(Type.Integer({ description: 'year' })),
  },
  {
    ref: 'PredictedSpecs',
    description: 'Specs of predicted vehicle',
    examples: [
      {
        base_exterior_color: 'Black',
        base_interior_color: 'Brown',
        carfax_1_owner: false,
        carfax_clean_title: false,
        city_mpg: 18,
        cylinders: 6,
        doors: 4,
        drivetrain: '4WD',
        engine_block: 'V',
        engine_size: 2.7,
        highway_mpg: 23,
        is_certified: false,
        latitude: 44.71164,
        longitude: -92.851607,
        make: 'ford',
        miles: 28741,
        model: 'f-150',
        transmission: 'Automatic',
        trim: 'xlt',
        year: 2018,
      },
    ],
  },
)

export type PredictedSpecs = Static<typeof PredictedSpecsSchema>

export const PricePredictionSchema = Type.Object(
  {
    predicted_price: Type.Optional(
      Type.Integer({ description: 'Actual predicted price of a car' }),
    ),
    price_range: Type.Optional(
      Type.Object(
        {
          lower_bound: Type.Optional(Type.Integer({ description: 'Lower bound' })),
          upper_bound: Type.Optional(Type.Integer({ description: 'Upper bound' })),
        },
        {
          description:
            'Price range around the predicted price, estimating the error in predicted price',
        },
      ),
    ),
    specs: Type.Optional(PredictedSpecsSchema),
  },
  {
    ref: 'PricePrediction',
    description: 'Predicted price of a car',
    examples: [
      {
        predicted_price: 37998,
        price_range: { lower_bound: 32913, upper_bound: 44358 },
        specs: {
          base_exterior_color: 'Black',
          base_interior_color: 'Brown',
          carfax_1_owner: false,
          carfax_clean_title: false,
          city_mpg: 18,
          cylinders: 6,
          doors: 4,
          drivetrain: '4WD',
          engine_block: 'V',
          engine_size: 2.7,
          highway_mpg: 23,
          is_certified: false,
          latitude: 44.71164,
          longitude: -92.851607,
          make: 'ford',
          miles: 28741,
          model: 'f-150',
          transmission: 'Automatic',
          trim: 'xlt',
          year: 2018,
        },
      },
    ],
  },
)

export type PricePrediction = Static<typeof PricePredictionSchema>

export const RVBaseListingSchema = Type.Object(
  {
    build: Type.Optional(RVBuildSchema),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the RV's location from the specified user lcoation",
      }),
    ),
    dp_url: Type.Optional(Type.String({ description: 'Details Page url of the specific RV' })),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the RV' })),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the RV' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of RV' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the RV' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the RV' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the RV' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the RV' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of RV in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the RV' })),
  },
  { ref: 'RVBaseListing', description: 'Base RV listing' },
)

export type RVBaseListing = Static<typeof RVBaseListingSchema>

export const RVListingSchema = Type.Object(
  {
    build: Type.Optional(RVBuildSchema),
    dealer: Type.Optional(NestDealerSchema),
    dp_url: Type.Optional(Type.String({ description: 'Details Page url of the specific RV' })),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the RV' })),
    extra: Type.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the RV' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of RV' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the RV' }),
    ),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the RV' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the RV' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the RV' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of RV in dealers inventory' }),
    ),
    vin: Type.Optional(Type.String({ description: 'VIN for the RV' })),
  },
  {
    ref: 'RVListing',
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  },
)

export type RVListing = Static<typeof RVListingSchema>

export const RVSearchFacetsSchema = Type.Object(
  {
    area: Type.Optional(Type.Array(FacetItemSchema)),
    awnings: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    class: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    inventory_type: Type.Optional(Type.Array(FacetItemSchema)),
    length: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    sleeps: Type.Optional(Type.Array(FacetItemSchema)),
    slideouts: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'RVSearchFacets' },
)

export type RVSearchFacets = Static<typeof RVSearchFacetsSchema>

export const RVSearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(Type.Object({})),
    listings: Type.Optional(Type.Array(RVBaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(Type.Object({})),
    stats: Type.Optional(Type.Object({})),
  },
  { ref: 'RVSearchResponse', description: 'RV search query response' },
)

export type RVSearchResponse = Static<typeof RVSearchResponseSchema>

export const SafetyRatingSchema = Type.Object(
  {
    driver_front_rating: Type.Optional(
      Type.Number({ description: 'Driver front rating of the Listing on scale 1-5' }),
    ),
    driver_side_rating: Type.Optional(
      Type.Number({ description: 'Driver Side rating of the Listing on scale 1-5' }),
    ),
    overall_rating: Type.Optional(
      Type.Number({ description: 'Overall rating of the Listing on scale 1-5' }),
    ),
    passenger_front_rating: Type.Optional(
      Type.Number({ description: 'Passenger front rating of the Listing on scale 1-5' }),
    ),
    roll_over_rating: Type.Optional(
      Type.Number({ description: 'Roll Over rating of the Listing on scale 1-5' }),
    ),
  },
  { ref: 'SafetyRating', description: 'Describes the Safety Ratings of current listing' },
)

export type SafetyRating = Static<typeof SafetyRatingSchema>

export const SalesSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City' })),
    counts: Type.Optional(Type.Integer({ description: 'Sales count' })),
    cpo: Type.Optional(Type.Integer({ description: 'cpo sales count' })),
    dom_stats: Type.Optional(SalesStatsSchema),
    inventory_type: Type.Optional(Type.String({ description: 'inventory_type' })),
    make: Type.Optional(Type.String({ description: 'Make' })),
    miles_stats: Type.Optional(SalesStatsSchema),
    model: Type.Optional(Type.String({ description: 'model' })),
    'non-cpo': Type.Optional(Type.Integer({ description: 'Non-cpo sales count' })),
    price_stats: Type.Optional(SalesStatsSchema),
    state: Type.Optional(Type.String({ description: 'State' })),
    taxonomy_vin: Type.Optional(Type.String({ description: 'taxonomy_vin' })),
    trim: Type.Optional(Type.String({ description: 'trim' })),
    year: Type.Optional(Type.String({ description: 'year' })),
  },
  { ref: 'Sales', description: 'Sales count query response' },
)

export type Sales = Static<typeof SalesSchema>

export const SearchAutoCompleteResponseSchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(
            Type.Integer({
              description: 'The number of listings with item as value for given field',
            }),
          ),
          item: Type.Optional(
            Type.String({
              description: 'The actual term that either has prefix or contains given input',
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'SearchAutoCompleteResponse', description: 'Search auto complete query response' },
)

export type SearchAutoCompleteResponse = Static<typeof SearchAutoCompleteResponseSchema>

export const SearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(CarSearchFacetsSchema),
    listings: Type.Optional(Type.Array(BaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(CarSearchRangeFacetsSchema),
    stats: Type.Optional(CarSearchStatsSchema),
  },
  { ref: 'SearchResponse', description: 'Search query response' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SetClientFiltersResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Description of operation' })),
    status: Type.Optional(Type.Integer({ description: 'status code of operation' })),
  },
  { ref: 'SetClientFiltersResponse', description: 'A client filters response' },
)

export type SetClientFiltersResponse = Static<typeof SetClientFiltersResponseSchema>

export const SpecsAutoCompleteResponseSchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(
        Type.String({
          description: 'The actual term that either has prefix or contains given input',
        }),
      ),
    ),
  },
  { ref: 'SpecsAutoCompleteResponse', description: 'Specs auto complete query response' },
)

export type SpecsAutoCompleteResponse = Static<typeof SpecsAutoCompleteResponseSchema>

export const TrendPointSchema = Type.Object(
  {
    dom: Type.Optional(Type.Number({ description: 'Days on Market' })),
    miles: Type.Optional(Type.Number({ description: 'Miles' })),
    msrp: Type.Optional(Type.Number({ description: 'MSRP' })),
    price: Type.Optional(Type.Number({ description: 'Price' })),
    units: Type.Optional(Type.Number({ description: 'Units' })),
  },
  { ref: 'TrendPoint' },
)

export type TrendPoint = Static<typeof TrendPointSchema>

export const UKBaseListingSchema = Type.Object(
  {
    base_ext_color: Type.Optional(Type.String({ description: 'Base exterior color of the car' })),
    base_int_color: Type.Optional(Type.String({ description: 'Base interior color of the car' })),
    build: Type.Optional(BuildSchema),
    car_location: Type.Optional(CarLocationSchema),
    carfax_1_owner: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    co2_emissions: Type.Optional(Type.String({ description: 'CO2 emissions by car' })),
    data_source: Type.Optional(Type.String({ description: 'Data source of the listing' })),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the car's location from the specified user lcoation",
      }),
    ),
    dom: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: Type.Optional(
      Type.Integer({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the car' })),
    financing_options: Type.Optional(
      Type.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    in_transit: Type.Optional(Type.Boolean({ description: 'in_transit of the listing' })),
    insurance_group: Type.Optional(Type.String({ description: 'Insurance Group of car' })),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the car' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of car' })),
    is_certified: Type.Optional(Type.Integer({ description: 'Certified car' })),
    is_translated: Type.Optional(Type.Boolean({ description: 'is_translated of the listing' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: Type.Optional(
      Type.Array(ListingLeaseSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the car' }),
    ),
    model_code: Type.Optional(Type.String({ description: 'model_code of the listing' })),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the car' })),
    num_owners: Type.Optional(Type.String({ description: 'Number of owners' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the car' })),
    price_change_percent: Type.Optional(
      Type.Number({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    ref_miles: Type.Optional(
      Type.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: Type.Optional(
      Type.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: Type.Optional(
      Type.Integer({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the car' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of car in dealers inventory' }),
    ),
    title_type: Type.Optional(Type.String({ description: 'title_type of the listing' })),
    uvc_id: Type.Optional(Type.String({ description: 'UVC ID of the car' })),
    vdp_url: Type.Optional(
      Type.String({ description: 'Vehicle Details Page url of the specific car' }),
    ),
    vehicle_registration_mark: Type.Optional(
      Type.String({ description: ' Vehicle Registration Mark of the car' }),
    ),
  },
  { ref: 'UKBaseListing', description: 'Minimal set of attributes describing a listing' },
)

export type UKBaseListing = Static<typeof UKBaseListingSchema>

export const UKCarSearchFacetsSchema = Type.Object(
  {
    base_exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    base_interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    body_subtype: Type.Optional(Type.Array(FacetItemSchema)),
    body_type: Type.Optional(Type.Array(FacetItemSchema)),
    car_location_city: Type.Optional(Type.Array(FacetItemSchema)),
    car_location_county: Type.Optional(Type.Array(FacetItemSchema)),
    car_location_seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    car_location_street: Type.Optional(Type.Array(FacetItemSchema)),
    car_location_zip: Type.Optional(Type.Array(FacetItemSchema)),
    car_type: Type.Optional(Type.Array(FacetItemSchema)),
    carfax_1_owner: Type.Optional(Type.Array(FacetItemSchema)),
    carfax_clean_title: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    co2_emissions: Type.Optional(Type.Array(FacetItemSchema)),
    cylinders: Type.Optional(Type.Array(FacetItemSchema)),
    data_source: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_type: Type.Optional(Type.Array(FacetItemSchema)),
    dealership_group_name: Type.Optional(Type.Array(FacetItemSchema)),
    doors: Type.Optional(Type.Array(FacetItemSchema)),
    drivetrain: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    engine_aspiration: Type.Optional(Type.Array(FacetItemSchema)),
    engine_block: Type.Optional(Type.Array(FacetItemSchema)),
    engine_size: Type.Optional(Type.Array(FacetItemSchema)),
    exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    fca_status: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    in_transit: Type.Optional(Type.Array(FacetItemSchema)),
    insurance_group: Type.Optional(Type.Array(FacetItemSchema)),
    interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    mas_code: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    num_owners: Type.Optional(Type.Array(FacetItemSchema)),
    powertrain_type: Type.Optional(Type.Array(FacetItemSchema)),
    seating_capacity: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    seller_type: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    trim: Type.Optional(Type.Array(FacetItemSchema)),
    vehicle_registration_mark: Type.Optional(Type.Array(FacetItemSchema)),
    vehicle_type: Type.Optional(Type.Array(FacetItemSchema)),
    vrm: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'UKCarSearchFacets' },
)

export type UKCarSearchFacets = Static<typeof UKCarSearchFacetsSchema>

export const UKRVBuildSchema = Type.Object(
  {
    area: Type.Optional(Type.String({ description: 'Area of the RV' })),
    berths: Type.Optional(Type.String({ description: 'berths of RV' })),
    category: Type.Optional(Type.String({ description: 'category of the RV' })),
    chassis: Type.Optional(Type.String({ description: 'chassis of RV' })),
    drive_type: Type.Optional(Type.String({ description: 'drive_type of RV' })),
    drivetrain: Type.Optional(Type.String({ description: 'Drivetrain of the RV' })),
    engine: Type.Optional(Type.String({ description: 'Engine of the RV' })),
    engine_size: Type.Optional(Type.String({ description: 'engine_size of RV' })),
    exterior_length: Type.Optional(Type.String({ description: 'exterior_length of RV' })),
    floorplan: Type.Optional(Type.String({ description: 'floorplan of RV' })),
    floorplan_layout: Type.Optional(Type.String({ description: 'floorplan_layout of RV' })),
    fuel_type: Type.Optional(Type.String({ description: 'Fuel type of the RV' })),
    gvwr: Type.Optional(Type.String({ description: 'Gross Vehicle Weight Ratio of RV' })),
    interior_length: Type.Optional(Type.String({ description: 'interior_length of RV' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of the RV' })),
    make: Type.Optional(Type.String({ description: 'RV Make' })),
    model: Type.Optional(Type.String({ description: 'RV model' })),
    mtplm: Type.Optional(Type.String({ description: 'mtplm of RV' })),
    slideouts: Type.Optional(Type.String({ description: 'Slideouts of the RV' })),
    steering: Type.Optional(Type.String({ description: 'steering of RV' })),
    sub_category: Type.Optional(Type.String({ description: 'sub_category of the RV' })),
    transmission: Type.Optional(Type.String({ description: 'Transmission of the RV' })),
    width: Type.Optional(Type.String({ description: 'width of RV' })),
    year: Type.Optional(Type.Integer({ description: 'Year of the RV' })),
  },
  { ref: 'UKRVBuild', description: 'Describes the RV specification' },
)

export type UKRVBuild = Static<typeof UKRVBuildSchema>

export const UKRVBaseListingSchema = Type.Object(
  {
    availability_status: Type.Optional(
      Type.String({ description: 'availability_status of the listing' }),
    ),
    build: Type.Optional(UKRVBuildSchema),
    currency_indicator: Type.Optional(
      Type.String({ description: 'currency_indicator of the listing' }),
    ),
    dealer: Type.Optional(NestDealerSchema),
    dist: Type.Optional(
      Type.Number({
        description: "Distance of the RV's location from the specified user lcoation",
      }),
    ),
    exterior_color: Type.Optional(Type.String({ description: 'Exterior color of the RV' })),
    first_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing first seen at first scraped timestamp' }),
    ),
    first_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: Type.Optional(
      Type.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: Type.Optional(Type.String({ description: 'Interior color of the RV' })),
    inventory_type: Type.Optional(Type.String({ description: 'Inventory type of RV' })),
    last_seen_at: Type.Optional(
      Type.Integer({ description: 'Listing last seen at (most recent) timestamp' }),
    ),
    last_seen_at_date: Type.Optional(
      Type.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: Type.Optional(ListingNestMediaSchema),
    miles: Type.Optional(
      Type.Integer({ description: 'Odometer reading / reported miles usage for the RV' }),
    ),
    miles_indicator: Type.Optional(Type.String({ description: 'miles_indicator of the listing' })),
    mot_expires: Type.Optional(Type.String({ description: 'mot_expires of the listing' })),
    motorhome_build: Type.Optional(Type.String({ description: 'motorhome_build of the listing' })),
    msrp: Type.Optional(Type.Integer({ description: 'MSRP for the RV' })),
    origin: Type.Optional(Type.String({ description: 'origin of the listing' })),
    price: Type.Optional(Type.Integer({ description: 'Asking price for the RV' })),
    scraped_at: Type.Optional(Type.Number({ description: 'Listing last seen at date timestamp' })),
    scraped_at_date: Type.Optional(Type.String({ description: 'Listing last seen at date' })),
    seller_type: Type.Optional(Type.String({ description: 'Seller type for the RV' })),
    source: Type.Optional(Type.String({ description: 'Source domain of the listing' })),
    stock_no: Type.Optional(
      Type.String({ description: 'Stock number of RV in dealers inventory' }),
    ),
    vdp_url: Type.Optional(Type.String({ description: 'Details Page url of the specific RV' })),
    vin: Type.Optional(Type.String({ description: 'VIN for the RV' })),
  },
  { ref: 'UKRVBaseListing', description: 'Base RV listing' },
)

export type UKRVBaseListing = Static<typeof UKRVBaseListingSchema>

export const UKRVSearchFacetsSchema = Type.Object(
  {
    berths: Type.Optional(Type.Array(FacetItemSchema)),
    category: Type.Optional(Type.Array(FacetItemSchema)),
    chassis: Type.Optional(Type.Array(FacetItemSchema)),
    city: Type.Optional(Type.Array(FacetItemSchema)),
    dealer_id: Type.Optional(Type.Array(FacetItemSchema)),
    drive_type: Type.Optional(Type.Array(FacetItemSchema)),
    drivetrain: Type.Optional(Type.Array(FacetItemSchema)),
    engine: Type.Optional(Type.Array(FacetItemSchema)),
    exterior_color: Type.Optional(Type.Array(FacetItemSchema)),
    fuel_type: Type.Optional(Type.Array(FacetItemSchema)),
    interior_color: Type.Optional(Type.Array(FacetItemSchema)),
    inventory_type: Type.Optional(Type.Array(FacetItemSchema)),
    make: Type.Optional(Type.Array(FacetItemSchema)),
    model: Type.Optional(Type.Array(FacetItemSchema)),
    postal_code: Type.Optional(Type.Array(FacetItemSchema)),
    seller_name: Type.Optional(Type.Array(FacetItemSchema)),
    source: Type.Optional(Type.Array(FacetItemSchema)),
    state: Type.Optional(Type.Array(FacetItemSchema)),
    steering: Type.Optional(Type.Array(FacetItemSchema)),
    sub_category: Type.Optional(Type.Array(FacetItemSchema)),
    transmission: Type.Optional(Type.Array(FacetItemSchema)),
    year: Type.Optional(Type.Array(FacetItemSchema)),
    zip: Type.Optional(Type.Array(FacetItemSchema)),
  },
  { ref: 'UKRVSearchFacets' },
)

export type UKRVSearchFacets = Static<typeof UKRVSearchFacetsSchema>

export const UKRVSearchRangeFacetsSchema = Type.Object(
  {
    exterior_length: Type.Optional(Type.Object({})),
    interior_length: Type.Optional(Type.Object({})),
    miles: Type.Optional(Type.Object({})),
    price: Type.Optional(Type.Object({})),
    width: Type.Optional(Type.Object({})),
  },
  { ref: 'UKRVSearchRangeFacets' },
)

export type UKRVSearchRangeFacets = Static<typeof UKRVSearchRangeFacetsSchema>

export const UKRVSearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(Type.Object({})),
    listings: Type.Optional(Type.Array(UKRVBaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(Type.Object({})),
    stats: Type.Optional(Type.Object({})),
  },
  { ref: 'UKRVSearchResponse', description: 'RV search query response' },
)

export type UKRVSearchResponse = Static<typeof UKRVSearchResponseSchema>

export const UKSearchResponseSchema = Type.Object(
  {
    facets: Type.Optional(UKCarSearchFacetsSchema),
    listings: Type.Optional(Type.Array(UKBaseListingSchema)),
    num_found: Type.Optional(Type.Integer({ description: 'The number of listings found' })),
    range_facets: Type.Optional(CarSearchRangeFacetsSchema),
    stats: Type.Optional(CarSearchStatsSchema),
  },
  { ref: 'UKSearchResponse', description: 'Search query response' },
)

export type UKSearchResponse = Static<typeof UKSearchResponseSchema>

export const VinReportSchema = Type.Object(
  {
    icon: Type.Optional(Type.String({ description: 'icon url' })),
    some_text: Type.Optional(Type.String({ description: 'Some descriptional text' })),
  },
  { ref: 'VinReport' },
)

export type VinReport = Static<typeof VinReportSchema>

export const ActiveInventoryDateRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AppendApiKeyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const BaseExteriorColorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BaseInteriorColorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BodySubtypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BodyTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BoostParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)], { default: true })),
  ),
)
export const CarCarTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
  ),
)
export const CarCountryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('US'),
          Type.Literal('CA'),
          Type.Literal('us'),
          Type.Literal('ca'),
          Type.Literal('all'),
          Type.Literal('ALL'),
        ],
        { default: 'US' },
      ),
    ),
  ),
)
export const CarDealerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarDedupParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CarIncludeFinanceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CarIncludeLeaseParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CarLocationCityParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarLocationCountyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarLocationLatitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CarLocationLongitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CarLocationSellerNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarLocationStreetParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarLocationZipParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarNodedupParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CarPlotParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CarSellerTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'dealer' }))),
)
export const CarSourceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarTaxonomyVinsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CarTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('new'), Type.Literal('used')])),
)
export const CarUkCountryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('uk'),
          Type.Literal('england'),
          Type.Literal('scotland'),
          Type.Literal('northan ireland'),
          Type.Literal('wales'),
        ],
        { default: 'uk' },
      ),
    ),
  ),
)
export const CarVinsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const Carfax1OwnerParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const CarfaxCleanTitleParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const CityParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CityMpgRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ClientFiltersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)], { default: true })),
  ),
)
export const ColorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CountryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('us'), Type.Literal('ca')], {
        default: 'US',
      }),
    ),
  ),
)
export const CountyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CylindersParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DealerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DealerNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DealerTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('franchise'), Type.Literal('independent')])),
)
export const DealershipGroupNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const Dom180RangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomActiveRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DoorsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DrivetrainParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EngineParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EngineAspirationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EngineBlockParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EngineSizeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EngineSizeRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExcludeCertifiedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ExcludeDealerIdsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExcludeDealerListingsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ExcludeSourcesParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExcludeWriteOffCategoryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExpiredParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const ExteriorColorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FacetMinCountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '1',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const FacetSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' })),
  ),
)
export const FacetsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FcaStatusParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FinanceDownPaymentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FinanceDownPaymentPerParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FinanceEmpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FinanceLoanAprParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FinanceLoanTermParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenAtMcDaysParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenAtMcRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenAtSourceDaysParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenAtSourceRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenDaysParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstSeenRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FreshWaterCapacityParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FuelTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GvwrParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HighValueFeaturesParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HighwayMpgRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InTransitParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const IncludeNonVinListingsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IncludeRelevantLinksParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const InpathFullVinParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 10 })),
)
export const InpathVrmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InsuranceGroupParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InteriorColorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InventoryCountRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InventoryTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('used'), Type.Literal('new')])),
)
export const InventoryUrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LastSeenDaysParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LastSeenRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LatitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LeaseDownPaymentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LeaseEmpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LeaseTermParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListingCountRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LongitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MakeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MatchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MilesRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MinPhotoLinksParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MinPhotoLinksCachedParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ModelParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ModelOParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MsaCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MsrpRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NhtsaRecallNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NonDefaultCountryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('US'),
      Type.Literal('CA'),
      Type.Literal('us'),
      Type.Literal('ca'),
      Type.Literal('uk'),
      Type.Literal('england'),
      Type.Literal('scotland'),
      Type.Literal('northan ireland'),
      Type.Literal('wales'),
    ]),
  ),
)
export const NumOwnersParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NumberOfAwningsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OwnedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PhotoLinksParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PhotoLinksCachedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PostalCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PowertrainTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PriceChangeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('positive'), Type.Literal('negative')])),
)
export const PriceChangeRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PriceRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RadiusParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 7000,
        () => 'must be <= 7000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RangeFacetsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RankMilesRangeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '1-' }))),
)
export const RankPriceRangeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '1-' }))),
)
export const RowsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const SearchTextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SeatingCapacityParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SleepsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortByParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortOrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('asc'),
      Type.Literal('desc'),
      Type.Literal('ASC'),
      Type.Literal('DESC'),
    ]),
  ),
)
export const SourceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StockNoParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransmissionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TrimParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TrimOParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TrimRParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UkCityMpgRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UkCombinedMpgRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UkHighwayMpgRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UvcIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VariantParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VehicleTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VinParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VrmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WriteOffCategoryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const YearParamsSchema = resolver(toStandardSchemaV1(Type.String({ minLength: 4 })))
export const YearRangeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const YmmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const YmmtParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ZipParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CarRankRequestSchema)) } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}
