import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AveragesSchema = Schema.Struct({
  age: Schema.optionalKey(Schema.Number.annotate({ description: 'Average age of the car' })),
  dom: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
    }),
  ),
  miles: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mean miles value for the car' }),
  ),
  msrp: Schema.optionalKey(Schema.Number.annotate({ description: 'Mean msrp value for the car' })),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mean price value for the car' }),
  ),
  units: Schema.optionalKey(
    Schema.Number.annotate({ description: 'No of units for this car on the market' }),
  ),
}).annotate({ identifier: 'Averages' })

export type Averages = Schema.Schema.Type<typeof AveragesSchema>

export const BuildSchema = Schema.Struct({
  antibrake_sys: Schema.optionalKey(
    Schema.String.annotate({ description: 'Antibrake system of the car' }),
  ),
  body_subtype: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body subtype of the car' }),
  ),
  body_type: Schema.optionalKey(Schema.String.annotate({ description: 'Body type of the car' })),
  city_miles: Schema.optionalKey(Schema.String.annotate({ description: 'City miles of the car' })),
  city_mpg: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'City Mileage in MPG' }),
  ),
  cylinders: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'No of cylinders of the car' }),
  ),
  doors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'No of doors of the car' }),
  ),
  drivetrain: Schema.optionalKey(Schema.String.annotate({ description: 'Drivetrain of the car' })),
  engine: Schema.optionalKey(Schema.String.annotate({ description: 'Engine of the car' })),
  engine_aspiration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine aspiration of the car' }),
  ),
  engine_block: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine block of the car' }),
  ),
  engine_measure: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine block of the car' }),
  ),
  engine_size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Engine size of the car' }),
  ),
  fuel_type: Schema.optionalKey(Schema.String.annotate({ description: 'Fuel type of the car' })),
  highway_miles: Schema.optionalKey(
    Schema.String.annotate({ description: 'Highway miles of the car' }),
  ),
  highway_mpg: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Highway Mileage in MPG' }),
  ),
  made_in: Schema.optionalKey(Schema.String.annotate({ description: 'Made in of the car' })),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Car Make' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Car model' })),
  opt_seating: Schema.optionalKey(
    Schema.String.annotate({ description: 'opt seating of the car' }),
  ),
  overall_height: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overall height of the car' }),
  ),
  overall_length: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overall length of the car' }),
  ),
  overall_width: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overall width of the car' }),
  ),
  powertrain_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'powertrain_type of the car' }),
  ),
  short_trim: Schema.optionalKey(Schema.String.annotate({ description: 'Short trim of the car' })),
  std_seating: Schema.optionalKey(
    Schema.String.annotate({ description: 'Std seating of the car' }),
  ),
  steering_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Steering type of the car' }),
  ),
  tank_size: Schema.optionalKey(Schema.String.annotate({ description: 'Tank size of the car' })),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transmission of the car' }),
  ),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of the car' })),
  trim_r: Schema.optionalKey(Schema.String.annotate({ description: 'Trim_r of the car' })),
  vehicle_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle type of the car' }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of the Car' }),
  ),
})
  .annotate({ description: 'Describes the Car specification' })
  .annotate({ identifier: 'Build' })

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const NestDealerSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the dealer' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country of the dealer' })),
  county: Schema.optionalKey(Schema.String.annotate({ description: 'county of the dealer' })),
  dealer_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of dealer (franchise/independent)' }),
  ),
  dealership_group_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'dealership_group_name of dealer' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique id associated with the dealer in the Marketcheck database',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Latutide for the dealer location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude for the dealer location' }),
  ),
  msa_code: Schema.optionalKey(Schema.String.annotate({ description: 'msa_code of the dealer' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the dealer' })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Contact no of the dealer' })),
  seller_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact email of the dealer' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the dealer' })),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street of the dealer' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'Website of the dealer' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the dealer' })),
}).annotate({ identifier: 'NestDealer' })

export type NestDealer = Schema.Schema.Type<typeof NestDealerSchema>

export const ListingFinanceSchema = Schema.Struct({
  down_payment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Down payment for this finance offer' }),
  ),
  down_payment_percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'down payment percentage for this finance offer' }),
  ),
  estimated_monthly_payment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated monthly payment for this finance offer' }),
  ),
  loan_apr: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Loan APR for this finance offer' }),
  ),
  loan_term: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Loan term for this finance offer',
    }),
  ),
}).annotate({ identifier: 'ListingFinance' })

export type ListingFinance = Schema.Schema.Type<typeof ListingFinanceSchema>

export const ListingLeaseSchema = Schema.Struct({
  down_payment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Down payment for this lease offer' }),
  ),
  estimated_monthly_payment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'estimated monthly payment for this lease offer' }),
  ),
  lease_term: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Lease term for this lease offer',
    }),
  ),
}).annotate({ identifier: 'ListingLease' })

export type ListingLease = Schema.Schema.Type<typeof ListingLeaseSchema>

export const ListingNestMediaSchema = Schema.Struct({
  photo_links: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of photo urls for the car' }),
  ),
  photo_links_cached: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of cached photo urls for the car',
    }),
  ),
}).annotate({ identifier: 'ListingNestMedia' })

export type ListingNestMedia = Schema.Schema.Type<typeof ListingNestMediaSchema>

export const BaseListingSchema = Schema.Struct({
  base_ext_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base exterior color of the car' }),
  ),
  base_int_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base interior color of the car' }),
  ),
  build: Schema.optionalKey(BuildSchema),
  carfax_1_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
  ),
  carfax_clean_title: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate whether listing is carfax_clean_title',
    }),
  ),
  data_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data source of the listing' }),
  ),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the car's location from the specified user lcoation",
    }),
  ),
  dom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
    }),
  ),
  dom_180: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
    }),
  ),
  dom_active: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the car' }),
  ),
  financing_options: Schema.optionalKey(
    Schema.Array(ListingFinanceSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  in_transit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'in_transit of the listing' }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the car' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of car' }),
  ),
  is_certified: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Certified car' }),
  ),
  is_translated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is_translated of the listing' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  leasing_options: Schema.optionalKey(
    Schema.Array(ListingLeaseSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the car',
    }),
  ),
  model_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'model_code of the listing' }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the car' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the car' }),
  ),
  price_change_percent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage difference between the cars's current price and ref_price i.e. last reported price",
    }),
  ),
  ref_miles: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
    }),
  ),
  ref_miles_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last miles was reported online. This is earlier to last_seen_date',
    }),
  ),
  ref_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
    }),
  ),
  ref_price_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last price was reported online. This is earlier to last_seen_date',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the car' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of car in dealers inventory' }),
  ),
  title_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'title_type of the listing' }),
  ),
  vdp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle Details Page url of the specific car' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the car' })),
})
  .annotate({ description: 'Minimal set of attributes describing a listing' })
  .annotate({ identifier: 'BaseListing' })

export type BaseListing = Schema.Schema.Type<typeof BaseListingSchema>

export const SalesStatsSchema = Schema.Struct({
  absolute_mean_deviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'absolute_mean_deviation' }),
  ),
  iqr: Schema.optionalKey(Schema.Number.annotate({ description: 'iqr' })),
  mean: Schema.optionalKey(Schema.Number.annotate({ description: 'mean' })),
  median: Schema.optionalKey(Schema.Number.annotate({ description: 'median' })),
  population_standard_deviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'population_standard_deviation' }),
  ),
  standard_deviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'standard_deviation' }),
  ),
  trimmed_mean: Schema.optionalKey(Schema.Number.annotate({ description: 'trimmed_mean' })),
  variance: Schema.optionalKey(Schema.Number.annotate({ description: 'variance' })),
  weighted_mean: Schema.optionalKey(Schema.Number.annotate({ description: 'weighted_mean' })),
})
  .annotate({ description: 'Sales stats response' })
  .annotate({ identifier: 'SalesStats' })

export type SalesStats = Schema.Schema.Type<typeof SalesStatsSchema>

export const BasePopularSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City' })),
  counts: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of sold listings of this model' }),
  ),
  dom_stats: Schema.optionalKey(SalesStatsSchema),
  inventoryType: Schema.optionalKey(Schema.String.annotate({ description: 'Inventory type' })),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Make name' })),
  miles_stats: Schema.optionalKey(SalesStatsSchema),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model name' })),
  price_stats: Schema.optionalKey(SalesStatsSchema),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
})
  .annotate({ description: 'Single popular car in array' })
  .annotate({ identifier: 'BasePopular' })

export type BasePopular = Schema.Schema.Type<typeof BasePopularSchema>

export const CRMResponseSchema = Schema.Struct({
  for_sale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Boolean to indicate whether given vin has had listing after given date or not',
    }),
  ),
}).annotate({ identifier: 'CRMResponse' })

export type CRMResponse = Schema.Schema.Type<typeof CRMResponseSchema>

export const CacheImageResponseSchema = Schema.instanceOf(File)
  .annotate({ description: 'Cached JPEG image' })
  .annotate({ identifier: 'CacheImageResponse' })

export type CacheImageResponse = Schema.Schema.Type<typeof CacheImageResponseSchema>

export const ListingNestExtraAttributesSchema = Schema.Struct({
  dealer_added_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of dealer added features available with the car',
    }),
  ),
  electronics_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of electronic features available with the car',
    }),
  ),
  exterior_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of exterior features available with the car',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of Features available with the car',
    }),
  ),
  interior_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of interior features available with the car',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Installed Options of the car' }),
  ),
  safety_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of safety features available with the car',
    }),
  ),
  seller_comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller comments for the car' }),
  ),
  standard_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of standard features available with the car',
    }),
  ),
  technical_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of technical features available with the car',
    }),
  ),
}).annotate({ identifier: 'ListingNestExtraAttributes' })

export type ListingNestExtraAttributes = Schema.Schema.Type<typeof ListingNestExtraAttributesSchema>

export const ListingSchema = Schema.Struct({
  base_ext_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base exterior color of the car' }),
  ),
  base_int_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base interior color of the car' }),
  ),
  build: Schema.optionalKey(BuildSchema),
  carfax_1_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
  ),
  carfax_clean_title: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate whether listing is carfax_clean_title',
    }),
  ),
  data_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data source of the listing' }),
  ),
  dealer: Schema.optionalKey(NestDealerSchema),
  dom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
    }),
  ),
  dom_180: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
    }),
  ),
  dom_active: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the car' }),
  ),
  extra: Schema.optionalKey(ListingNestExtraAttributesSchema),
  financing_options: Schema.optionalKey(
    Schema.Array(ListingFinanceSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  first_seen_at_mc: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped at MC timestamp',
    }),
  ),
  first_seen_at_mc_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped at MC date' }),
  ),
  first_seen_at_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at source relisted timestamp',
    }),
  ),
  first_seen_at_source_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at source relisted date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the car' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of car' }),
  ),
  is_certified: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Certified car' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  leasing_options: Schema.optionalKey(
    Schema.Array(ListingLeaseSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the car',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the car' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the car' }),
  ),
  price_change_percent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage difference between the cars's current price and ref_price i.e. last reported price",
    }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Relative rank of the listing determined by ranking service',
    }),
  ),
  ref_miles: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
    }),
  ),
  ref_miles_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last miles was reported online. This is earlier to last_seen_date',
    }),
  ),
  ref_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
    }),
  ),
  ref_price_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last price was reported online. This is earlier to last_seen_date',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score of the ranked listing as per the ranking criteria determined by ranking service',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at date timestamp',
    }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the car' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of car in dealers inventory' }),
  ),
  vdp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle Details Page url of the specific car' }),
  ),
  vehicle_registration_mark: Schema.optionalKey(
    Schema.String.annotate({ description: ' Vehicle Registration Mark of the car' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the car' })),
})
  .annotate({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })
  .annotate({ identifier: 'Listing' })

export type Listing = Schema.Schema.Type<typeof ListingSchema>

export const CarListingRankSchema = Schema.Struct({
  ranked_listing: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'Ranking query response' })
  .annotate({ identifier: 'CarListingRank' })

export type CarListingRank = Schema.Schema.Type<typeof CarListingRankSchema>

export const CarLocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the car' })),
  county: Schema.optionalKey(Schema.String.annotate({ description: 'County of the car' })),
  latitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Latitude component of car location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude component of car location' }),
  ),
  seller_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller name of the car' }),
  ),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street address of the car' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip/Postal code of the car' })),
}).annotate({ identifier: 'CarLocation' })

export type CarLocation = Schema.Schema.Type<typeof CarLocationSchema>

export const CarRankCriteriaSchema = Schema.Struct({
  carfax_1_owner: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
  }),
  carfax_clean_title: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
  }),
  dom: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  }),
  dom_180: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  }),
  dom_active: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  }),
  is_certified: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: 'Certified car.Weight for this is ranking process between 0-1',
  }),
  miles: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description:
      'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
  }),
  price: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.9))).annotate({
    description: 'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
  }),
})
  .annotate({ description: 'Ranking query request' })
  .annotate({ identifier: 'CarRankCriteria' })

export type CarRankCriteria = Schema.Schema.Type<typeof CarRankCriteriaSchema>

export const CarRankRequestSchema = Schema.Struct({
  listing_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'MC active listing id' })),
  ),
  ranking_criteria: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'Ranking query request' })
  .annotate({ identifier: 'CarRankRequest' })

export type CarRankRequest = Schema.Schema.Type<typeof CarRankRequestSchema>

export const CarRankResponseSchema = Schema.Struct({
  num_ranked: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings ranked' }),
  ),
  ranked_listings: Schema.optionalKey(Schema.Array(CarListingRankSchema)),
})
  .annotate({ description: 'Ranking query response' })
  .annotate({ identifier: 'CarRankResponse' })

export type CarRankResponse = Schema.Schema.Type<typeof CarRankResponseSchema>

export const FacetItemSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Facet item count' }),
  ),
  item: Schema.optionalKey(Schema.String.annotate({ description: 'Facet item' })),
}).annotate({ identifier: 'FacetItem' })

export type FacetItem = Schema.Schema.Type<typeof FacetItemSchema>

export const CarSearchFacetsSchema = Schema.Struct({
  base_exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  base_interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  body_subtype: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  body_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  carfax_1_owner: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  carfax_clean_title: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  cylinders: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  data_source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  doors: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drivetrain: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_aspiration: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_block: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_size: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name_o: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim_o: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim_r: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  vehicle_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'CarSearchFacets' })

export type CarSearchFacets = Schema.Schema.Type<typeof CarSearchFacetsSchema>

export const RangeFacetItemSchema = Schema.Struct({
  after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of listings that have field value after range end',
    }),
  ),
  before: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of listings that have field value before range start',
    }),
  ),
  between: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of listings that have field value between range start and range end',
    }),
  ),
  counts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        lower_bound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        upper_bound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The end of range' }),
  ),
  gap: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The range gap applied for range faceting',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The start of range' }),
  ),
}).annotate({ identifier: 'RangeFacetItem' })

export type RangeFacetItem = Schema.Schema.Type<typeof RangeFacetItemSchema>

export const CarSearchRangeFacetsSchema = Schema.Struct({
  dom: Schema.optionalKey(Schema.Struct({})),
  dom_180: Schema.optionalKey(Schema.Struct({})),
  dom_active: Schema.optionalKey(Schema.Struct({})),
  finance_down_payment: Schema.optionalKey(Schema.Struct({})),
  finance_emp: Schema.optionalKey(Schema.Struct({})),
  finance_loan_apr: Schema.optionalKey(Schema.Struct({})),
  finance_loan_term: Schema.optionalKey(Schema.Struct({})),
  lease_down_payment: Schema.optionalKey(Schema.Struct({})),
  lease_emp: Schema.optionalKey(Schema.Struct({})),
  lease_term: Schema.optionalKey(Schema.Struct({})),
  miles: Schema.optionalKey(Schema.Struct({})),
  msrp: Schema.optionalKey(Schema.Struct({})),
  price: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'CarSearchRangeFacets' })

export type CarSearchRangeFacets = Schema.Schema.Type<typeof CarSearchRangeFacetsSchema>

export const StatsItemSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'count' })),
  max: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Maximum value of the field' }),
  ),
  mean: Schema.optionalKey(Schema.Number.annotate({ description: 'Mean of the field' })),
  median: Schema.optionalKey(Schema.Number.annotate({ description: 'median of the field' })),
  min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Minimum value of the field' }),
  ),
  missing: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'count of listings missing particular field',
    }),
  ),
  stddev: Schema.optionalKey(Schema.Number.annotate({ description: 'stddev of the field' })),
  sum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Summation of all values of the field',
    }),
  ),
  sum_of_squares: Schema.optionalKey(
    Schema.Number.annotate({ description: 'sum_of_squares of the field' }),
  ),
}).annotate({ identifier: 'StatsItem' })

export type StatsItem = Schema.Schema.Type<typeof StatsItemSchema>

export const CarSearchStatsSchema = Schema.Struct({
  dom: Schema.optionalKey(StatsItemSchema),
  dom_180: Schema.optionalKey(StatsItemSchema),
  dom_active: Schema.optionalKey(StatsItemSchema),
  finance_down_payment: Schema.optionalKey(StatsItemSchema),
  finance_down_payment_per: Schema.optionalKey(StatsItemSchema),
  finance_emp: Schema.optionalKey(StatsItemSchema),
  finance_loan_apr: Schema.optionalKey(StatsItemSchema),
  finance_loan_term: Schema.optionalKey(StatsItemSchema),
  lease_down_payment: Schema.optionalKey(StatsItemSchema),
  lease_emp: Schema.optionalKey(StatsItemSchema),
  lease_term: Schema.optionalKey(StatsItemSchema),
  miles: Schema.optionalKey(StatsItemSchema),
  msrp: Schema.optionalKey(StatsItemSchema),
  price: Schema.optionalKey(StatsItemSchema),
}).annotate({ identifier: 'CarSearchStats' })

export type CarSearchStats = Schema.Schema.Type<typeof CarSearchStatsSchema>

export const ClientFiltersRequestSchema = Schema.Struct({
  list: Schema.Array(
    Schema.String.annotate({ description: 'List of string values for given field' }),
  ),
})
  .annotate({ description: 'A client filters request' })
  .annotate({ identifier: 'ClientFiltersRequest' })

export type ClientFiltersRequest = Schema.Schema.Type<typeof ClientFiltersRequestSchema>

export const ComparisonPointSchema = Schema.Struct({
  dealer_indicator: Schema.optionalKey(Schema.String.annotate({ description: 'Deal Indicator' })),
  fair_deal_price: Schema.optionalKey(Schema.Number.annotate({ description: 'Fair Deal Price' })),
  similar_vehicles_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Similar Vehicles Count' }),
  ),
  vin_price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price for Vin' })),
}).annotate({ identifier: 'ComparisonPoint' })

export type ComparisonPoint = Schema.Schema.Type<typeof ComparisonPointSchema>

export const CompetitorsCarDetailsSchema = Schema.Struct({
  avg_market_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated market value' }),
  ),
  miles: Schema.optionalKey(Schema.String.annotate({ description: 'mileage of car' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Current car name' })),
  price: Schema.optionalKey(Schema.String.annotate({ description: 'price of car' })),
}).annotate({ identifier: 'CompetitorsCarDetails' })

export type CompetitorsCarDetails = Schema.Schema.Type<typeof CompetitorsCarDetailsSchema>

export const CompetitorsSameCarsSchema = Schema.Struct({
  avg_market_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Estimated market value of year make model combination',
    }),
  ),
  avg_miles: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mileage of year make model combination' }),
  ),
  avg_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price of year make model combination' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ymm_comb_name' })),
}).annotate({ identifier: 'CompetitorsSameCars' })

export type CompetitorsSameCars = Schema.Schema.Type<typeof CompetitorsSameCarsSchema>

export const CompetitorsSimilarCarsSchema = Schema.Struct({
  avg_market_value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average market value of year make model combination' }),
  ),
  avg_miles: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average mileage of year make model combination' }),
  ),
  avg_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average price of year make model combination' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ymm_comb_name' })),
}).annotate({ identifier: 'CompetitorsSimilarCars' })

export type CompetitorsSimilarCars = Schema.Schema.Type<typeof CompetitorsSimilarCarsSchema>

export const CompetitorsPointSchema = Schema.Struct({
  current_car: Schema.optionalKey(CompetitorsCarDetailsSchema),
  same_car_models: Schema.optionalKey(Schema.Array(CompetitorsSameCarsSchema)),
  similar_car_models: Schema.optionalKey(Schema.Array(CompetitorsSimilarCarsSchema)),
}).annotate({ identifier: 'CompetitorsPoint' })

export type CompetitorsPoint = Schema.Schema.Type<typeof CompetitorsPointSchema>

export const DailyStatsNestedJsonSchema = Schema.Struct({
  interquartile_range: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Interquartile range' }),
  ),
  mean: Schema.optionalKey(Schema.Number.annotate({ description: 'Mean' })),
  median: Schema.optionalKey(Schema.Number.annotate({ description: 'Median' })),
  population_standard_deviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'population standard deviation' }),
  ),
  standard_deviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Standard Deviation' }),
  ),
  trimmed_mean: Schema.optionalKey(Schema.Number.annotate({ description: 'Trimmed Mean' })),
  variance: Schema.optionalKey(Schema.Number.annotate({ description: 'variance' })),
})
  .annotate({ description: 'All nested JSON of stats' })
  .annotate({ identifier: 'DailyStatsNestedJson' })

export type DailyStatsNestedJson = Schema.Schema.Type<typeof DailyStatsNestedJsonSchema>

export const DailyStatsSchema = Schema.Struct({
  dom: Schema.optionalKey(DailyStatsNestedJsonSchema),
  miles_stats: Schema.optionalKey(DailyStatsNestedJsonSchema),
  price_stats: Schema.optionalKey(DailyStatsNestedJsonSchema),
  units_for_sale: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of units of this car for sale on the market' }),
  ),
}).annotate({ identifier: 'DailyStats' })

export type DailyStats = Schema.Schema.Type<typeof DailyStatsSchema>

export const DealerSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the dealer' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country of the dealer' })),
  data_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Datasource of the dealer' }),
  ),
  dealer_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of dealer (franchise/independent)' }),
  ),
  dealership_group_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dealership group name of dealer' }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Distance of dealer from given location' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id associated with the dealer in the Marketcheck database',
    }),
  ),
  inventory_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Website of the dealer' }),
  ),
  latitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Latutide for the dealer location' }),
  ),
  listing_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Listing count of the dealer' }),
  ),
  location_ll: Schema.optionalKey(
    Schema.String.annotate({ description: 'location_ll for the dealer location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude for the dealer location' }),
  ),
  seller_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact email of the dealer' }),
  ),
  seller_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the dealer' })),
  seller_phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact no of the dealer' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the dealer' })),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the dealer' })),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street of the dealer' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the dealer' })),
}).annotate({ identifier: 'Dealer' })

export type Dealer = Schema.Schema.Type<typeof DealerSchema>

export const DealerLandingPageSchema = Schema.Struct({
  crawled_at: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The timestamp indicating the time when the SRP was cached',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML string for the listing web page' }),
  ),
  srp_url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the SRP' })),
})
  .annotate({ description: 'Describes the dealer landing page (SRP) HTML object' })
  .annotate({ identifier: 'DealerLandingPage' })

export type DealerLandingPage = Schema.Schema.Type<typeof DealerLandingPageSchema>

export const RatingComponentsSchema = Schema.Struct({
  actual_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'rating of car on that condition' }),
  ),
  rating_condition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifices rating condition parameter' }),
  ),
}).annotate({ identifier: 'RatingComponents' })

export type RatingComponents = Schema.Schema.Type<typeof RatingComponentsSchema>

export const DealerRatingSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the dealer' })),
  latitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Latutide for the dealer location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude for the dealer location' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the dealer' })),
  overall_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall rating of the dealership on scale 1-5' }),
  ),
  rating_components: Schema.optionalKey(Schema.Array(RatingComponentsSchema)),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the dealer' })),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street of the dealer' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the dealer' })),
}).annotate({ identifier: 'DealerRating' })

export type DealerRating = Schema.Schema.Type<typeof DealerRatingSchema>

export const ReviewComponentsSchema = Schema.Struct({
  actual_review: Schema.optionalKey(
    Schema.String.annotate({ description: 'review of car given by current user' }),
  ),
  user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of user who has given review' }),
  ),
  user_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'rating for dealer given by user ranging from 1-5' }),
  ),
}).annotate({ identifier: 'ReviewComponents' })

export type ReviewComponents = Schema.Schema.Type<typeof ReviewComponentsSchema>

export const DealerReviewSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the dealer' })),
  latitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Latutide for the dealer location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude for the dealer location' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the dealer' })),
  overall_reviews: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall reviews of the dealership' }),
  ),
  review_components: Schema.optionalKey(Schema.Array(ReviewComponentsSchema)),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the dealer' })),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street of the dealer' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the dealer' })),
}).annotate({ identifier: 'DealerReview' })

export type DealerReview = Schema.Schema.Type<typeof DealerReviewSchema>

export const DealersResponseSchema = Schema.Struct({
  dealers: Schema.optionalKey(Schema.Array(DealerSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of dealers found' }),
  ),
})
  .annotate({ description: 'Dealers Response' })
  .annotate({ identifier: 'DealersResponse' })

export type DealersResponse = Schema.Schema.Type<typeof DealersResponseSchema>

export const DepreciationStatsSchema = Schema.Struct({
  current_value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price of year make model combination' }),
  ),
  five_year_from_now: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price after five year from now' }),
  ),
  five_year_from_now_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price depreciation percent after five year from now' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ymm_comb_name' })),
  one_year_from_now: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price after one year from now' }),
  ),
  one_year_from_now_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price depreciation percent after one year from now' }),
  ),
  two_year_from_now: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price after two year from now' }),
  ),
  two_year_from_now_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'price depreciation percent after two year from now' }),
  ),
}).annotate({ identifier: 'DepreciationStats' })

export type DepreciationStats = Schema.Schema.Type<typeof DepreciationStatsSchema>

export const DepreciationPointSchema = Schema.Struct({
  similar_models: Schema.optionalKey(Schema.Array(DepreciationStatsSchema)),
}).annotate({ identifier: 'DepreciationPoint' })

export type DepreciationPoint = Schema.Schema.Type<typeof DepreciationPointSchema>

export const EconomySchema = Schema.Struct({
  ghg_emissions_indicator: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
  ),
  ghg_emissions_rating: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
    }),
  ),
  smog_indicator: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
  ),
  smog_rating: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
    }),
  ),
}).annotate({ identifier: 'Economy' })

export type Economy = Schema.Schema.Type<typeof EconomySchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FareValueSchema = Schema.Struct({
  avg_days_to_sold_local: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Average days to sold of car around given postal code & radius',
    }),
  ),
  avg_days_to_sold_national: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Average days to sold of car for all available listings',
    }),
  ),
  fmv_local: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Fare value calculated for all available listing around given postal code & radius',
    }),
  ),
  fmv_national: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Fare value calculated for all available listing',
    }),
  ),
})
  .annotate({
    description: 'Fare value of a car',
    jsonSchemaExamples: [
      {
        avg_days_to_sold_local: 32,
        avg_days_to_sold_national: 42,
        fmv_local: 13854,
        fmv_national: 13915,
      },
    ],
  })
  .annotate({ identifier: 'FareValue' })

export type FareValue = Schema.Schema.Type<typeof FareValueSchema>

export const FuelEfficiencySchema = Schema.Struct({
  annual_miles: Schema.optionalKey(Schema.Number.annotate({ description: 'Annual Miles of Car' })),
  city_mileage: Schema.optionalKey(Schema.String.annotate({ description: 'City Mileage in MPG' })),
  combined_mileage: Schema.optionalKey(Schema.String.annotate({ description: 'Combined Mileage' })),
  highway_mileage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Highway Mileage in MPG' }),
  ),
  monthly_fuel_expense: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Monthly fuel expense' }),
  ),
}).annotate({ identifier: 'FuelEfficiency' })

export type FuelEfficiency = Schema.Schema.Type<typeof FuelEfficiencySchema>

export const GetClientFiltersResponseSchema = Schema.Struct({
  list: Schema.optionalKey(Schema.String.annotate({ description: 'Description of operation' })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'status code of operation' }),
  ),
})
  .annotate({ description: 'A client filters response' })
  .annotate({ identifier: 'GetClientFiltersResponse' })

export type GetClientFiltersResponse = Schema.Schema.Type<typeof GetClientFiltersResponseSchema>

export const HeavyEquipmentsBuildSchema = Schema.Struct({
  body_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body type of the heavy equipment' }),
  ),
  category: Schema.optionalKey(Schema.String.annotate({ description: 'Heavy equipment category' })),
  condition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Heavy equipment condition' }),
  ),
  drivetrain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Drivetrain of the heavy equipment' }),
  ),
  engine: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine of the heavy equipment' }),
  ),
  fuel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fuel type of the heavy equipment' }),
  ),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Heavy equipment Make' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Heavy equipment model' })),
  sub_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Heavy equipment sub_category' }),
  ),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transmission of the heavy equipment' }),
  ),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of the heavy equipment' })),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of the heavy equipment' }),
  ),
})
  .annotate({ description: 'Describes the Heavy Equipments specification' })
  .annotate({ identifier: 'HeavyEquipmentsBuild' })

export type HeavyEquipmentsBuild = Schema.Schema.Type<typeof HeavyEquipmentsBuildSchema>

export const HeavyEquipmentsBaseListingSchema = Schema.Struct({
  build: Schema.optionalKey(HeavyEquipmentsBuildSchema),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the quipments's location from the specified user lcoation",
    }),
  ),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific heavy equipment' }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the heavy equipment' }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the heavy equipment' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of heavy equipment' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the heavy equipment',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the heavy equipment' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Asking price for the heavy equipment',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the heavy equipment' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of heavy equipment in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the heavy equipment' })),
})
  .annotate({ description: 'Base heavy equipment listing' })
  .annotate({ identifier: 'HeavyEquipmentsBaseListing' })

export type HeavyEquipmentsBaseListing = Schema.Schema.Type<typeof HeavyEquipmentsBaseListingSchema>

export const RVBuildSchema = Schema.Struct({
  area: Schema.optionalKey(Schema.String.annotate({ description: 'Area of the RV' })),
  class: Schema.optionalKey(Schema.String.annotate({ description: 'Class of the RV' })),
  engine: Schema.optionalKey(Schema.String.annotate({ description: 'Engine of the RV' })),
  fuel_type: Schema.optionalKey(Schema.String.annotate({ description: 'Fuel type of the RV' })),
  gvwr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gross Vehicle Weight Ratio of RV' }),
  ),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'Length of the RV' })),
  made_in: Schema.optionalKey(Schema.String.annotate({ description: 'Made in of the RV' })),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'RV Make' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'RV model' })),
  sleeps: Schema.optionalKey(Schema.String.annotate({ description: 'Sleeps of the RV' })),
  slideouts: Schema.optionalKey(Schema.String.annotate({ description: 'Slideouts of the RV' })),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transmission of the RV' }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of the RV' }),
  ),
})
  .annotate({ description: 'Describes the RV specification' })
  .annotate({ identifier: 'RVBuild' })

export type RVBuild = Schema.Schema.Type<typeof RVBuildSchema>

export const HeavyEquipmentsListingSchema = Schema.Struct({
  build: Schema.optionalKey(RVBuildSchema),
  dealer: Schema.optionalKey(NestDealerSchema),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific heavy equipment' }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the heavy equipment' }),
  ),
  extra: Schema.optionalKey(ListingNestExtraAttributesSchema),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the heavy equipment' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of heavy equipment' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the heavy equipment',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the heavy equipment' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Asking price for the heavy equipment',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the heavy equipment' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of heavy equipment in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the heavy equipment' })),
})
  .annotate({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })
  .annotate({ identifier: 'HeavyEquipmentsListing' })

export type HeavyEquipmentsListing = Schema.Schema.Type<typeof HeavyEquipmentsListingSchema>

export const HeavyEquipmentsSearchFacetsSchema = Schema.Struct({
  body_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  category: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  cylinders: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drivetrain: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  inventory_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  sub_category: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'HeavyEquipmentsSearchFacets' })

export type HeavyEquipmentsSearchFacets = Schema.Schema.Type<
  typeof HeavyEquipmentsSearchFacetsSchema
>

export const HeavyEquipmentsSearchRangeFacetsSchema = Schema.Struct({
  hours_used: Schema.optionalKey(Schema.Struct({})),
  miles: Schema.optionalKey(Schema.Struct({})),
  price: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'HeavyEquipmentsSearchRangeFacets' })

export type HeavyEquipmentsSearchRangeFacets = Schema.Schema.Type<
  typeof HeavyEquipmentsSearchRangeFacetsSchema
>

export const HeavyEquipmentsSearchStatsSchema = Schema.Struct({
  hours_used: Schema.optionalKey(StatsItemSchema),
  miles: Schema.optionalKey(StatsItemSchema),
  price: Schema.optionalKey(StatsItemSchema),
}).annotate({ identifier: 'HeavyEquipmentsSearchStats' })

export type HeavyEquipmentsSearchStats = Schema.Schema.Type<typeof HeavyEquipmentsSearchStatsSchema>

export const HeavyEquipmentsSearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(Schema.Struct({})),
  listings: Schema.optionalKey(Schema.Array(HeavyEquipmentsBaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(Schema.Struct({})),
  stats: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'Heavy Equipments search query response' })
  .annotate({ identifier: 'HeavyEquipmentsSearchResponse' })

export type HeavyEquipmentsSearchResponse = Schema.Schema.Type<
  typeof HeavyEquipmentsSearchResponseSchema
>

export const HistoricalListingSchema = Schema.Struct({
  carfax_1_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
  ),
  carfax_clean_title: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate whether listing is carfax_clean_title',
    }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the listing' })),
  data_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data source of the listing' }),
  ),
  dealer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique MC assigned dealers id for the listing',
    }),
  ),
  dom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
    }),
  ),
  dom_180: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
    }),
  ),
  dom_active: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the car' }),
  ),
  financing_options: Schema.optionalKey(
    Schema.Array(ListingFinanceSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the car' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of car' }),
  ),
  is_certified: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Certified car' }),
  ),
  is_searchable: Schema.optionalKey(
    Schema.String.annotate({ description: 'Flag to indicate listing is marked searchable or not' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  latitude: Schema.optionalKey(Schema.String.annotate({ description: 'Latitude of the listing' })),
  leasing_options: Schema.optionalKey(
    Schema.Array(ListingLeaseSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.String.annotate({ description: 'Longitude of the listing' }),
  ),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the car',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the car' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the car' }),
  ),
  ref_miles: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
    }),
  ),
  ref_miles_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last miles was reported online. This is earlier to last_seen_date',
    }),
  ),
  ref_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
    }),
  ),
  ref_price_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last price was reported online. This is earlier to last_seen_date',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at date timestamp',
    }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Seller name of the listing from the Marketcheck database',
    }),
  ),
  seller_name_o: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Seller name of the listing from the Marketcheck database',
    }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the car' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the listing' })),
  status_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Timestamp of status date' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of car in dealers inventory' }),
  ),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'Street of the listing' })),
  trim_r: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of the car' })),
  vdp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle Details Page url of the specific car' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the car' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the listing' })),
})
  .annotate({ description: 'Represents a car history entry' })
  .annotate({ identifier: 'HistoricalListing' })

export type HistoricalListing = Schema.Schema.Type<typeof HistoricalListingSchema>

export const ListingDebugAttributesSchema = Schema.Struct({
  cycle_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Cycle id' })),
  robot_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Robot id' })),
  scraped_at: Schema.optionalKey(Schema.String.annotate({ description: 'Scraped date and time' })),
  taxonomy_vin: Schema.optionalKey(Schema.String.annotate({ description: 'Taxonomy vin' })),
  template_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Template id' })),
  user_id: Schema.optionalKey(Schema.Number.annotate({ description: 'User id' })),
}).annotate({ identifier: 'ListingDebugAttributes' })

export type ListingDebugAttributes = Schema.Schema.Type<typeof ListingDebugAttributesSchema>

export const ListingExtraAttributesSchema = Schema.Struct({
  dealer_added_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of dealer added features available with the car',
    }),
  ),
  electronics_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of electronic features available with the car',
    }),
  ),
  exterior_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of exterior features available with the car',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of Features available with the car',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of interior features available with the car',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Installed Options of the car' }),
  ),
  safety_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of safety features available with the car',
    }),
  ),
  seller_cmts: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller comment for the car' }),
  ),
  standard_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of standard features available with the car',
    }),
  ),
  technical_f: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of technical features available with the car',
    }),
  ),
}).annotate({ identifier: 'ListingExtraAttributes' })

export type ListingExtraAttributes = Schema.Schema.Type<typeof ListingExtraAttributesSchema>

export const ListingMediaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  photo_links: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of photo urls for the car' }),
  ),
  photo_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Single photo url of the car' }),
  ),
}).annotate({ identifier: 'ListingMedia' })

export type ListingMedia = Schema.Schema.Type<typeof ListingMediaSchema>

export const ListingVDPSchema = Schema.Struct({
  crawled_at: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The timestamp indicating the time when the VDP was cached',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML string for the listing web page' }),
  ),
  vdp_url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the VDP' })),
})
  .annotate({ description: 'Describes the VDP (Vehicle Details Page) HTML object' })
  .annotate({ identifier: 'ListingVDP' })

export type ListingVDP = Schema.Schema.Type<typeof ListingVDPSchema>

export const LocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the listing' })),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude component of the location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude component of the location' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the listing' })),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'Zip of the listing' })),
})
  .annotate({ description: 'Represents a location' })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const MakeModelSchema = Schema.Struct({
  make: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MakeModel' })

export type MakeModel = Schema.Schema.Type<typeof MakeModelSchema>

export const MdsSchema = Schema.Struct({
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Make of vin provided' })),
  mds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Provides Market days supply count',
    }),
  ),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model of vin provided' })),
  sold_vins: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Sold vins array' })).annotate({
      description: 'Sold vins array',
    }),
  ),
  total_active_cars_for_ymmt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Active cars for ymmt combination',
    }),
  ),
  total_cars_sold_in_last_45_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cars sold in last 45 days' }),
  ),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of vin provided' })),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of vin provided' }),
  ),
})
  .annotate({
    description: 'Describes Market days supply results for year make model trim combination',
  })
  .annotate({ identifier: 'Mds' })

export type Mds = Schema.Schema.Type<typeof MdsSchema>

export const MotorcycleBuildSchema = Schema.Struct({
  body_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body type of the motorcycle' }),
  ),
  cylinders: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'No of cylinders of the motorcycle',
    }),
  ),
  drivetrain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Drivetrain of the motorcycle' }),
  ),
  dry_weight: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dry weight of motorcycle' }),
  ),
  engine: Schema.optionalKey(Schema.String.annotate({ description: 'Engine of the motorcycle' })),
  fuel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fuel type of the motorcycle' }),
  ),
  made_in: Schema.optionalKey(Schema.String.annotate({ description: 'Made in of the motorcycle' })),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Motorcycle Make' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Motorcycle model' })),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transmission of the motorcycle' }),
  ),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of the motorcycle' })),
  vehicle_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle type of the motorcycle' }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of the motorcycle' }),
  ),
})
  .annotate({ description: 'Describes the Motorcycle specification' })
  .annotate({ identifier: 'MotorcycleBuild' })

export type MotorcycleBuild = Schema.Schema.Type<typeof MotorcycleBuildSchema>

export const MotorcycleBaseListingSchema = Schema.Struct({
  build: Schema.optionalKey(MotorcycleBuildSchema),
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the motorcycle' })),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the motorcycle's location from the specified user lcoation",
    }),
  ),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific motorcycle' }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of motorcycle' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the motorcycle',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the motorcycle' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Asking price for the motorcycle',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the motorcycle' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of motorcycle in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the Motorcycle' })),
})
  .annotate({ description: 'Base motorcycle listing' })
  .annotate({ identifier: 'MotorcycleBaseListing' })

export type MotorcycleBaseListing = Schema.Schema.Type<typeof MotorcycleBaseListingSchema>

export const MotorcycleListingSchema = Schema.Struct({
  build: Schema.optionalKey(MotorcycleBuildSchema),
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the motorcycle' })),
  dealer: Schema.optionalKey(NestDealerSchema),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific motorcycle' }),
  ),
  extra: Schema.optionalKey(ListingNestExtraAttributesSchema),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of motorcycle' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the motorcycle',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the motorcycle' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Asking price for the motorcycle',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the motorcycle' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of motorcycle in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the Motorcycle' })),
})
  .annotate({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })
  .annotate({ identifier: 'MotorcycleListing' })

export type MotorcycleListing = Schema.Schema.Type<typeof MotorcycleListingSchema>

export const MotorcycleSearchFacetsSchema = Schema.Struct({
  body_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  cylinders: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drivetrain: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  inventory_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  vehicle_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'MotorcycleSearchFacets' })

export type MotorcycleSearchFacets = Schema.Schema.Type<typeof MotorcycleSearchFacetsSchema>

export const MotorcycleSearchRangeFacetsSchema = Schema.Struct({
  miles: Schema.optionalKey(Schema.Struct({})),
  price: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'MotorcycleSearchRangeFacets' })

export type MotorcycleSearchRangeFacets = Schema.Schema.Type<
  typeof MotorcycleSearchRangeFacetsSchema
>

export const MotorcycleSearchStatsSchema = Schema.Struct({
  miles: Schema.optionalKey(StatsItemSchema),
  price: Schema.optionalKey(StatsItemSchema),
}).annotate({ identifier: 'MotorcycleSearchStats' })

export type MotorcycleSearchStats = Schema.Schema.Type<typeof MotorcycleSearchStatsSchema>

export const MotorcycleSearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(Schema.Struct({})),
  listings: Schema.optionalKey(Schema.Array(MotorcycleBaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(Schema.Struct({})),
  stats: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'Motorcycle search query response' })
  .annotate({ identifier: 'MotorcycleSearchResponse' })

export type MotorcycleSearchResponse = Schema.Schema.Type<typeof MotorcycleSearchResponseSchema>

export const NeoVINSchema = Schema.Struct({
  available_options_details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
    }),
  ),
  body_subtype: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body subtype (cab) of the vehicle' }),
  ),
  body_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body type of the vehicle' }),
  ),
  city_mpg: Schema.optionalKey(Schema.Number.annotate({ description: 'City miles per gallon' })),
  combined_msrp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'vin first decoded at timestamp' }),
  ),
  created_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'vin first decoded at date' }),
  ),
  decode_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'This will represent if previous vin decode values are updated',
    }),
  ),
  delivery_charges: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Manufacturer defined delivery charges' }),
  ),
  doors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of doors on the vehicle' }),
  ),
  drivetrain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identified drivetrain of the vehicle' }),
  ),
  engine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The manufacturer defined option code and name for the exterior color of the vehicle',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
    }),
  ),
  fuel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identified Fuel type of the vehicle' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall height of the vehicle (in)' }),
  ),
  highway_mpg: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Highway miles per gallon' }),
  ),
  installed_equipment: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
    }),
  ),
  installed_options_details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
    }),
  ),
  installed_options_msrp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Calculated combination of the MSRP for the installed options and packages',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The manufacturer defined option code and name for the interior color of the vehicle',
    }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall length of the vehicle (in)' }),
  ),
  listing_confidence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identification of primary source data used for trim and installed colors and options',
    }),
  ),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Make of the vehicle' })),
  manufacturer_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manufacturer code of the vehicle' }),
  ),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model of the vehicle' })),
  msrp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Base MSRP as defined for the defined version of that vehicle with no options installed',
    }),
  ),
  options_packages: Schema.optionalKey(
    Schema.String.annotate({ description: 'Option and package codes installed on the vehicle' }),
  ),
  package_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
    }),
  ),
  package_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Extracted manufacturer package code description (where available / applicable)',
    }),
  ),
  seating_capacity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Identified seating capacity of the vehicle' }),
  ),
  squish_vin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Vin prefix identification used in the decoding of the vehicle',
    }),
  ),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identified installed Transmission of the vehicle' }),
  ),
  transmission_confidence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identification of confidence related to the selection of the installed transmission',
    }),
  ),
  transmission_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the installed transmission' }),
  ),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'Trim of the vehicle' })),
  trim_confidence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identification of confidence related to the selection of the trim',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'vin last decoded at timestamp' }),
  ),
  updated_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'vin last decoded at date' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version Name of the vehicle' }),
  ),
  version_confidence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identification of confidence related to the selection of the vehicle version',
    }),
  ),
  vin: Schema.optionalKey(
    Schema.String.annotate({ description: '17 char long VIN of the vehicle' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Gross vehicle weight (lbs)' })),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall width of the vehicle (in)' }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Model Year of the vehicle' }),
  ),
})
  .annotate({ description: 'Describes the NeoVIN specification' })
  .annotate({ identifier: 'NeoVIN' })

export type NeoVIN = Schema.Schema.Type<typeof NeoVINSchema>

export const PlotPointSchema = Schema.Struct({
  dom: Schema.optionalKey(Schema.Number.annotate({ description: 'DOM' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Listing id' })),
  miles: Schema.optionalKey(Schema.Number.annotate({ description: 'Miles' })),
  msrp: Schema.optionalKey(Schema.Number.annotate({ description: 'Msrp' })),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
  seller_name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name' })),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'Vin' })),
}).annotate({ identifier: 'PlotPoint' })

export type PlotPoint = Schema.Schema.Type<typeof PlotPointSchema>

export const PopularCarsSchema = Schema.Struct({
  new_top50: Schema.optionalKey(
    Schema.Array(BasePopularSchema).annotate({ description: 'Array of all new top 50 cars' }),
  ),
  used_top50: Schema.optionalKey(
    Schema.Array(BasePopularSchema).annotate({ description: 'Array of all used top 50 cars' }),
  ),
})
  .annotate({ description: 'Top 50 popular cars' })
  .annotate({ identifier: 'PopularCars' })

export type PopularCars = Schema.Schema.Type<typeof PopularCarsSchema>

export const PopularityItemSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Color depending upon left and right analysis numbers' }),
  ),
  delta_percent: Schema.optionalKey(Schema.Number.annotate({ description: 'Delta percent' })),
  difference: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Difference depending upon left and right analysis' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Left side rating for above description (2016 ford F-150 Lariat)',
    }),
  ),
  right: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Right side rating for above description (All Other Cars)',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
    }),
  ),
  thumbs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbs up/down depending upon left and right analysis numbers',
    }),
  ),
}).annotate({ identifier: 'PopularityItem' })

export type PopularityItem = Schema.Schema.Type<typeof PopularityItemSchema>

export const PredictedSpecsSchema = Schema.Struct({
  base_exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base exterior color of vehicle' }),
  ),
  base_interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'base interior color of vehicle' }),
  ),
  carfax_1_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether car has had only one owner or not' }),
  ),
  carfax_clean_title: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether car has clean ownership records' }),
  ),
  city_mpg: Schema.optionalKey(Schema.Number.annotate({ description: 'City mileage' })),
  cylinders: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of cylinders' }),
  ),
  doors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of doors' }),
  ),
  drivetrain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Drivetrain of the vehicle' }),
  ),
  engine_block: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine block of the vehicle' }),
  ),
  engine_size: Schema.optionalKey(Schema.Number.annotate({ description: 'Engine size' })),
  highway_mpg: Schema.optionalKey(Schema.Number.annotate({ description: 'Highway mileage' })),
  is_certified: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Certified vehicle' })),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latutide for the vehicle location' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude for the vehicle location' }),
  ),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'make' })),
  miles: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Miles' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'model' })),
  transmission: Schema.optionalKey(Schema.String.annotate({ description: 'transmission' })),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'trim' })),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'year' })),
})
  .annotate({
    description: 'Specs of predicted vehicle',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'PredictedSpecs' })

export type PredictedSpecs = Schema.Schema.Type<typeof PredictedSpecsSchema>

export const PricePredictionSchema = Schema.Struct({
  predicted_price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Actual predicted price of a car',
    }),
  ),
  price_range: Schema.optionalKey(
    Schema.Struct({
      lower_bound: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Lower bound' }),
      ),
      upper_bound: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Upper bound' }),
      ),
    }).annotate({
      description:
        'Price range around the predicted price, estimating the error in predicted price',
    }),
  ),
  specs: Schema.optionalKey(PredictedSpecsSchema),
})
  .annotate({
    description: 'Predicted price of a car',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'PricePrediction' })

export type PricePrediction = Schema.Schema.Type<typeof PricePredictionSchema>

export const RVBaseListingSchema = Schema.Struct({
  build: Schema.optionalKey(RVBuildSchema),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the RV's location from the specified user lcoation",
    }),
  ),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific RV' }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the RV' }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the RV' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of RV' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the RV',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the RV' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the RV' }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the RV' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of RV in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the RV' })),
})
  .annotate({ description: 'Base RV listing' })
  .annotate({ identifier: 'RVBaseListing' })

export type RVBaseListing = Schema.Schema.Type<typeof RVBaseListingSchema>

export const RVListingSchema = Schema.Struct({
  build: Schema.optionalKey(RVBuildSchema),
  dealer: Schema.optionalKey(NestDealerSchema),
  dp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific RV' }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the RV' }),
  ),
  extra: Schema.optionalKey(ListingNestExtraAttributesSchema),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the RV' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of RV' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the RV',
    }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the RV' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the RV' }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the RV' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of RV in dealers inventory' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the RV' })),
})
  .annotate({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })
  .annotate({ identifier: 'RVListing' })

export type RVListing = Schema.Schema.Type<typeof RVListingSchema>

export const RVSearchFacetsSchema = Schema.Struct({
  area: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  awnings: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  class: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  inventory_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  length: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  sleeps: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  slideouts: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'RVSearchFacets' })

export type RVSearchFacets = Schema.Schema.Type<typeof RVSearchFacetsSchema>

export const RVSearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(Schema.Struct({})),
  listings: Schema.optionalKey(Schema.Array(RVBaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(Schema.Struct({})),
  stats: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'RV search query response' })
  .annotate({ identifier: 'RVSearchResponse' })

export type RVSearchResponse = Schema.Schema.Type<typeof RVSearchResponseSchema>

export const SafetyRatingSchema = Schema.Struct({
  driver_front_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Driver front rating of the Listing on scale 1-5' }),
  ),
  driver_side_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Driver Side rating of the Listing on scale 1-5' }),
  ),
  overall_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overall rating of the Listing on scale 1-5' }),
  ),
  passenger_front_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Passenger front rating of the Listing on scale 1-5' }),
  ),
  roll_over_rating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Roll Over rating of the Listing on scale 1-5' }),
  ),
})
  .annotate({ description: 'Describes the Safety Ratings of current listing' })
  .annotate({ identifier: 'SafetyRating' })

export type SafetyRating = Schema.Schema.Type<typeof SafetyRatingSchema>

export const SalesSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City' })),
  counts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Sales count' }),
  ),
  cpo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'cpo sales count' }),
  ),
  dom_stats: Schema.optionalKey(SalesStatsSchema),
  inventory_type: Schema.optionalKey(Schema.String.annotate({ description: 'inventory_type' })),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'Make' })),
  miles_stats: Schema.optionalKey(SalesStatsSchema),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'model' })),
  'non-cpo': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Non-cpo sales count' }),
  ),
  price_stats: Schema.optionalKey(SalesStatsSchema),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State' })),
  taxonomy_vin: Schema.optionalKey(Schema.String.annotate({ description: 'taxonomy_vin' })),
  trim: Schema.optionalKey(Schema.String.annotate({ description: 'trim' })),
  year: Schema.optionalKey(Schema.String.annotate({ description: 'year' })),
})
  .annotate({ description: 'Sales count query response' })
  .annotate({ identifier: 'Sales' })

export type Sales = Schema.Schema.Type<typeof SalesSchema>

export const SearchAutoCompleteResponseSchema = Schema.Struct({
  terms: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of listings with item as value for given field',
          }),
        ),
        item: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The actual term that either has prefix or contains given input',
          }),
        ),
      }),
    ),
  ),
})
  .annotate({ description: 'Search auto complete query response' })
  .annotate({ identifier: 'SearchAutoCompleteResponse' })

export type SearchAutoCompleteResponse = Schema.Schema.Type<typeof SearchAutoCompleteResponseSchema>

export const SearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(CarSearchFacetsSchema),
  listings: Schema.optionalKey(Schema.Array(BaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(CarSearchRangeFacetsSchema),
  stats: Schema.optionalKey(CarSearchStatsSchema),
})
  .annotate({ description: 'Search query response' })
  .annotate({ identifier: 'SearchResponse' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const SetClientFiltersResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Description of operation' })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'status code of operation' }),
  ),
})
  .annotate({ description: 'A client filters response' })
  .annotate({ identifier: 'SetClientFiltersResponse' })

export type SetClientFiltersResponse = Schema.Schema.Type<typeof SetClientFiltersResponseSchema>

export const SpecsAutoCompleteResponseSchema = Schema.Struct({
  terms: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The actual term that either has prefix or contains given input',
      }),
    ),
  ),
})
  .annotate({ description: 'Specs auto complete query response' })
  .annotate({ identifier: 'SpecsAutoCompleteResponse' })

export type SpecsAutoCompleteResponse = Schema.Schema.Type<typeof SpecsAutoCompleteResponseSchema>

export const TrendPointSchema = Schema.Struct({
  dom: Schema.optionalKey(Schema.Number.annotate({ description: 'Days on Market' })),
  miles: Schema.optionalKey(Schema.Number.annotate({ description: 'Miles' })),
  msrp: Schema.optionalKey(Schema.Number.annotate({ description: 'MSRP' })),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
  units: Schema.optionalKey(Schema.Number.annotate({ description: 'Units' })),
}).annotate({ identifier: 'TrendPoint' })

export type TrendPoint = Schema.Schema.Type<typeof TrendPointSchema>

export const UKBaseListingSchema = Schema.Struct({
  base_ext_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base exterior color of the car' }),
  ),
  base_int_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base interior color of the car' }),
  ),
  build: Schema.optionalKey(BuildSchema),
  car_location: Schema.optionalKey(CarLocationSchema),
  carfax_1_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
  ),
  carfax_clean_title: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate whether listing is carfax_clean_title',
    }),
  ),
  co2_emissions: Schema.optionalKey(
    Schema.String.annotate({ description: 'CO2 emissions by car' }),
  ),
  data_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data source of the listing' }),
  ),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the car's location from the specified user lcoation",
    }),
  ),
  dom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
    }),
  ),
  dom_180: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
    }),
  ),
  dom_active: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the car' }),
  ),
  financing_options: Schema.optionalKey(
    Schema.Array(ListingFinanceSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  in_transit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'in_transit of the listing' }),
  ),
  insurance_group: Schema.optionalKey(
    Schema.String.annotate({ description: 'Insurance Group of car' }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the car' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of car' }),
  ),
  is_certified: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Certified car' }),
  ),
  is_translated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is_translated of the listing' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  leasing_options: Schema.optionalKey(
    Schema.Array(ListingLeaseSchema).annotate({
      description: 'Array of all finance offers for this listing',
    }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the car',
    }),
  ),
  model_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'model_code of the listing' }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the car' }),
  ),
  num_owners: Schema.optionalKey(Schema.String.annotate({ description: 'Number of owners' })),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the car' }),
  ),
  price_change_percent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage difference between the cars's current price and ref_price i.e. last reported price",
    }),
  ),
  ref_miles: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
    }),
  ),
  ref_miles_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last miles was reported online. This is earlier to last_seen_date',
    }),
  ),
  ref_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
    }),
  ),
  ref_price_dt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date at which the last price was reported online. This is earlier to last_seen_date',
    }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the car' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of car in dealers inventory' }),
  ),
  title_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'title_type of the listing' }),
  ),
  uvc_id: Schema.optionalKey(Schema.String.annotate({ description: 'UVC ID of the car' })),
  vdp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle Details Page url of the specific car' }),
  ),
  vehicle_registration_mark: Schema.optionalKey(
    Schema.String.annotate({ description: ' Vehicle Registration Mark of the car' }),
  ),
})
  .annotate({ description: 'Minimal set of attributes describing a listing' })
  .annotate({ identifier: 'UKBaseListing' })

export type UKBaseListing = Schema.Schema.Type<typeof UKBaseListingSchema>

export const UKCarSearchFacetsSchema = Schema.Struct({
  base_exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  base_interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  body_subtype: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  body_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_location_city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_location_county: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_location_seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_location_street: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_location_zip: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  car_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  carfax_1_owner: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  carfax_clean_title: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  co2_emissions: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  cylinders: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  data_source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealership_group_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  doors: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drivetrain: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_aspiration: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_block: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine_size: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fca_status: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  in_transit: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  insurance_group: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  mas_code: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  num_owners: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  powertrain_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seating_capacity: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  trim: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  vehicle_registration_mark: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  vehicle_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  vrm: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'UKCarSearchFacets' })

export type UKCarSearchFacets = Schema.Schema.Type<typeof UKCarSearchFacetsSchema>

export const UKRVBuildSchema = Schema.Struct({
  area: Schema.optionalKey(Schema.String.annotate({ description: 'Area of the RV' })),
  berths: Schema.optionalKey(Schema.String.annotate({ description: 'berths of RV' })),
  category: Schema.optionalKey(Schema.String.annotate({ description: 'category of the RV' })),
  chassis: Schema.optionalKey(Schema.String.annotate({ description: 'chassis of RV' })),
  drive_type: Schema.optionalKey(Schema.String.annotate({ description: 'drive_type of RV' })),
  drivetrain: Schema.optionalKey(Schema.String.annotate({ description: 'Drivetrain of the RV' })),
  engine: Schema.optionalKey(Schema.String.annotate({ description: 'Engine of the RV' })),
  engine_size: Schema.optionalKey(Schema.String.annotate({ description: 'engine_size of RV' })),
  exterior_length: Schema.optionalKey(
    Schema.String.annotate({ description: 'exterior_length of RV' }),
  ),
  floorplan: Schema.optionalKey(Schema.String.annotate({ description: 'floorplan of RV' })),
  floorplan_layout: Schema.optionalKey(
    Schema.String.annotate({ description: 'floorplan_layout of RV' }),
  ),
  fuel_type: Schema.optionalKey(Schema.String.annotate({ description: 'Fuel type of the RV' })),
  gvwr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gross Vehicle Weight Ratio of RV' }),
  ),
  interior_length: Schema.optionalKey(
    Schema.String.annotate({ description: 'interior_length of RV' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of the RV' }),
  ),
  make: Schema.optionalKey(Schema.String.annotate({ description: 'RV Make' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'RV model' })),
  mtplm: Schema.optionalKey(Schema.String.annotate({ description: 'mtplm of RV' })),
  slideouts: Schema.optionalKey(Schema.String.annotate({ description: 'Slideouts of the RV' })),
  steering: Schema.optionalKey(Schema.String.annotate({ description: 'steering of RV' })),
  sub_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'sub_category of the RV' }),
  ),
  transmission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transmission of the RV' }),
  ),
  width: Schema.optionalKey(Schema.String.annotate({ description: 'width of RV' })),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of the RV' }),
  ),
})
  .annotate({ description: 'Describes the RV specification' })
  .annotate({ identifier: 'UKRVBuild' })

export type UKRVBuild = Schema.Schema.Type<typeof UKRVBuildSchema>

export const UKRVBaseListingSchema = Schema.Struct({
  availability_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'availability_status of the listing' }),
  ),
  build: Schema.optionalKey(UKRVBuildSchema),
  currency_indicator: Schema.optionalKey(
    Schema.String.annotate({ description: 'currency_indicator of the listing' }),
  ),
  dealer: Schema.optionalKey(NestDealerSchema),
  dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Distance of the RV's location from the specified user lcoation",
    }),
  ),
  exterior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exterior color of the RV' }),
  ),
  first_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing first seen at first scraped timestamp',
    }),
  ),
  first_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing first seen at first scraped date' }),
  ),
  heading: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing title as displayed on the source website' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Interior color of the RV' }),
  ),
  inventory_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inventory type of RV' }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Listing last seen at (most recent) timestamp',
    }),
  ),
  last_seen_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at (most recent) date' }),
  ),
  media: Schema.optionalKey(ListingNestMediaSchema),
  miles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Odometer reading / reported miles usage for the RV',
    }),
  ),
  miles_indicator: Schema.optionalKey(
    Schema.String.annotate({ description: 'miles_indicator of the listing' }),
  ),
  mot_expires: Schema.optionalKey(
    Schema.String.annotate({ description: 'mot_expires of the listing' }),
  ),
  motorhome_build: Schema.optionalKey(
    Schema.String.annotate({ description: 'motorhome_build of the listing' }),
  ),
  msrp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'MSRP for the RV' }),
  ),
  origin: Schema.optionalKey(Schema.String.annotate({ description: 'origin of the listing' })),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Asking price for the RV' }),
  ),
  scraped_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Listing last seen at date timestamp' }),
  ),
  scraped_at_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Listing last seen at date' }),
  ),
  seller_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller type for the RV' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source domain of the listing' }),
  ),
  stock_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock number of RV in dealers inventory' }),
  ),
  vdp_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details Page url of the specific RV' }),
  ),
  vin: Schema.optionalKey(Schema.String.annotate({ description: 'VIN for the RV' })),
})
  .annotate({ description: 'Base RV listing' })
  .annotate({ identifier: 'UKRVBaseListing' })

export type UKRVBaseListing = Schema.Schema.Type<typeof UKRVBaseListingSchema>

export const UKRVSearchFacetsSchema = Schema.Struct({
  berths: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  category: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  chassis: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  city: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  dealer_id: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drive_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  drivetrain: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  engine: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  exterior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  fuel_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  interior_color: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  inventory_type: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  make: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  model: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  postal_code: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  seller_name: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  source: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  state: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  steering: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  sub_category: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  transmission: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  year: Schema.optionalKey(Schema.Array(FacetItemSchema)),
  zip: Schema.optionalKey(Schema.Array(FacetItemSchema)),
}).annotate({ identifier: 'UKRVSearchFacets' })

export type UKRVSearchFacets = Schema.Schema.Type<typeof UKRVSearchFacetsSchema>

export const UKRVSearchRangeFacetsSchema = Schema.Struct({
  exterior_length: Schema.optionalKey(Schema.Struct({})),
  interior_length: Schema.optionalKey(Schema.Struct({})),
  miles: Schema.optionalKey(Schema.Struct({})),
  price: Schema.optionalKey(Schema.Struct({})),
  width: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'UKRVSearchRangeFacets' })

export type UKRVSearchRangeFacets = Schema.Schema.Type<typeof UKRVSearchRangeFacetsSchema>

export const UKRVSearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(Schema.Struct({})),
  listings: Schema.optionalKey(Schema.Array(UKRVBaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(Schema.Struct({})),
  stats: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: 'RV search query response' })
  .annotate({ identifier: 'UKRVSearchResponse' })

export type UKRVSearchResponse = Schema.Schema.Type<typeof UKRVSearchResponseSchema>

export const UKSearchResponseSchema = Schema.Struct({
  facets: Schema.optionalKey(UKCarSearchFacetsSchema),
  listings: Schema.optionalKey(Schema.Array(UKBaseListingSchema)),
  num_found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of listings found' }),
  ),
  range_facets: Schema.optionalKey(CarSearchRangeFacetsSchema),
  stats: Schema.optionalKey(CarSearchStatsSchema),
})
  .annotate({ description: 'Search query response' })
  .annotate({ identifier: 'UKSearchResponse' })

export type UKSearchResponse = Schema.Schema.Type<typeof UKSearchResponseSchema>

export const VinReportSchema = Schema.Struct({
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'icon url' })),
  some_text: Schema.optionalKey(Schema.String.annotate({ description: 'Some descriptional text' })),
}).annotate({ identifier: 'VinReport' })

export type VinReport = Schema.Schema.Type<typeof VinReportSchema>

export const ActiveInventoryDateRangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ApiKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AppendApiKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const BaseExteriorColorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BaseInteriorColorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BodySubtypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BodyTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BoostParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.decodeTo(Schema.Literals([true, false])))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const CarCarTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['new', 'used', 'certified'])),
)
export const CarCountryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('US')),
    ),
  ),
)
export const CarDealerIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarDedupParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CarIncludeFinanceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CarIncludeLeaseParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CarLocationCityParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarLocationCountyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarLocationLatitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const CarLocationLongitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const CarLocationSellerNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarLocationStreetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarLocationZipParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarNodedupParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CarPlotParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CarSellerTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('dealer'))),
  ),
)
export const CarSourceParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarTaxonomyVinsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CarTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['new', 'used'])),
)
export const CarUkCountryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['uk', 'england', 'scotland', 'northan ireland', 'wales']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('uk')),
    ),
  ),
)
export const CarVinsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const Carfax1OwnerParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const CarfaxCleanTitleParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const CityParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CityMpgRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ClientFiltersParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.decodeTo(Schema.Literals([true, false])))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const ColorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CountryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['US', 'CA', 'us', 'ca']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('US')),
    ),
  ),
)
export const CountyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CylindersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DealerIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DealerNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DealerTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['franchise', 'independent'])),
)
export const DealershipGroupNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const Dom180RangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DomActiveRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DomRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DoorsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DrivetrainParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EngineParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EngineAspirationParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EngineBlockParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EngineSizeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EngineSizeRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExcludeCertifiedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ExcludeDealerIdsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExcludeDealerListingsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ExcludeSourcesParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExcludeWriteOffCategoryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ExpiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const ExteriorColorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FacetMinCountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const FacetSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['count', 'index']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('count')),
    ),
  ),
)
export const FacetsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FcaStatusParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FinanceDownPaymentParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FinanceDownPaymentPerParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FinanceEmpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FinanceLoanAprParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FinanceLoanTermParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenAtMcDaysParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenAtMcRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenAtSourceDaysParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenAtSourceRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenDaysParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstSeenRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FreshWaterCapacityParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FuelTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const GvwrParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const HighValueFeaturesParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const HighwayMpgRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const InTransitParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const IncludeNonVinListingsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const IncludeRelevantLinksParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const InpathFullVinParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
    ),
  ),
)
export const InpathVrmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const InsuranceGroupParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const InteriorColorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const InventoryCountRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const InventoryTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['used', 'new'])),
)
export const InventoryUrlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LastSeenDaysParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LastSeenRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LatitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const LeaseDownPaymentParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LeaseEmpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LeaseTermParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ListingCountRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LongitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const MakeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MatchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MilesRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MinPhotoLinksParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MinPhotoLinksCachedParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ModelParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ModelOParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MsaCodeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MsrpRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NhtsaRecallNumberParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NonDefaultCountryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'US',
      'CA',
      'us',
      'ca',
      'uk',
      'england',
      'scotland',
      'northan ireland',
      'wales',
    ]),
  ),
)
export const NumOwnersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NumberOfAwningsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OwnedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PhotoLinksParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PhotoLinksCachedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PostalCodeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PowertrainTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PriceChangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['positive', 'negative'])),
)
export const PriceChangeRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PriceRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RadiusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(7000)),
  ),
)
export const RangeFacetsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RankMilesRangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1-'))),
  ),
)
export const RankPriceRangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1-'))),
  ),
)
export const RowsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const SearchTextParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SeatingCapacityParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SleepsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SortByParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SortOrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
)
export const SourceParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StartParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const StateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StockNoParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TransmissionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TrimParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TrimOParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TrimRParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UkCityMpgRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UkCombinedMpgRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UkHighwayMpgRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UvcIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VariantParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VehicleTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VinParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VrmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WriteOffCategoryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const YearParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
    ),
  ),
)
export const YearRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const YmmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const YmmtParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ZipParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CarRankRequestSchema)) },
  },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}
