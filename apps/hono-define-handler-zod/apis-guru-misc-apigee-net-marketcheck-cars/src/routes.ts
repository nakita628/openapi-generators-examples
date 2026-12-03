import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AveragesSchema = z.object({
  age: z.number().meta({ description: 'Average age of the car' }).exactOptional(),
  dom: z
    .number()
    .meta({
      description:
        'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
    })
    .exactOptional(),
  miles: z.number().meta({ description: 'Mean miles value for the car' }).exactOptional(),
  msrp: z.number().meta({ description: 'Mean msrp value for the car' }).exactOptional(),
  price: z.number().meta({ description: 'Mean price value for the car' }).exactOptional(),
  units: z.number().meta({ description: 'No of units for this car on the market' }).exactOptional(),
})

export type Averages = z.infer<typeof AveragesSchema>

export const BuildSchema = z
  .object({
    antibrake_sys: z.string().meta({ description: 'Antibrake system of the car' }).exactOptional(),
    body_subtype: z.string().meta({ description: 'Body subtype of the car' }).exactOptional(),
    body_type: z.string().meta({ description: 'Body type of the car' }).exactOptional(),
    city_miles: z.string().meta({ description: 'City miles of the car' }).exactOptional(),
    city_mpg: z.int().meta({ description: 'City Mileage in MPG' }).exactOptional(),
    cylinders: z.int().meta({ description: 'No of cylinders of the car' }).exactOptional(),
    doors: z.int().meta({ description: 'No of doors of the car' }).exactOptional(),
    drivetrain: z.string().meta({ description: 'Drivetrain of the car' }).exactOptional(),
    engine: z.string().meta({ description: 'Engine of the car' }).exactOptional(),
    engine_aspiration: z
      .string()
      .meta({ description: 'Engine aspiration of the car' })
      .exactOptional(),
    engine_block: z.string().meta({ description: 'Engine block of the car' }).exactOptional(),
    engine_measure: z.string().meta({ description: 'Engine block of the car' }).exactOptional(),
    engine_size: z.number().meta({ description: 'Engine size of the car' }).exactOptional(),
    fuel_type: z.string().meta({ description: 'Fuel type of the car' }).exactOptional(),
    highway_miles: z.string().meta({ description: 'Highway miles of the car' }).exactOptional(),
    highway_mpg: z.int().meta({ description: 'Highway Mileage in MPG' }).exactOptional(),
    made_in: z.string().meta({ description: 'Made in of the car' }).exactOptional(),
    make: z.string().meta({ description: 'Car Make' }).exactOptional(),
    model: z.string().meta({ description: 'Car model' }).exactOptional(),
    opt_seating: z.string().meta({ description: 'opt seating of the car' }).exactOptional(),
    overall_height: z.string().meta({ description: 'Overall height of the car' }).exactOptional(),
    overall_length: z.string().meta({ description: 'Overall length of the car' }).exactOptional(),
    overall_width: z.string().meta({ description: 'Overall width of the car' }).exactOptional(),
    powertrain_type: z.string().meta({ description: 'powertrain_type of the car' }).exactOptional(),
    short_trim: z.string().meta({ description: 'Short trim of the car' }).exactOptional(),
    std_seating: z.string().meta({ description: 'Std seating of the car' }).exactOptional(),
    steering_type: z.string().meta({ description: 'Steering type of the car' }).exactOptional(),
    tank_size: z.string().meta({ description: 'Tank size of the car' }).exactOptional(),
    transmission: z.string().meta({ description: 'Transmission of the car' }).exactOptional(),
    trim: z.string().meta({ description: 'Trim of the car' }).exactOptional(),
    trim_r: z.string().meta({ description: 'Trim_r of the car' }).exactOptional(),
    vehicle_type: z.string().meta({ description: 'Vehicle type of the car' }).exactOptional(),
    year: z.int().meta({ description: 'Year of the Car' }).exactOptional(),
  })
  .meta({ description: 'Describes the Car specification' })

export type Build = z.infer<typeof BuildSchema>

export const NestDealerSchema = z.object({
  city: z.string().meta({ description: 'City of the dealer' }).exactOptional(),
  country: z.string().meta({ description: 'country of the dealer' }).exactOptional(),
  county: z.string().meta({ description: 'county of the dealer' }).exactOptional(),
  dealer_type: z
    .string()
    .meta({ description: 'Type of dealer (franchise/independent)' })
    .exactOptional(),
  dealership_group_name: z
    .string()
    .meta({ description: 'dealership_group_name of dealer' })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'The unique id associated with the dealer in the Marketcheck database' })
    .exactOptional(),
  latitude: z.string().meta({ description: 'Latutide for the dealer location' }).exactOptional(),
  longitude: z.string().meta({ description: 'Longitude for the dealer location' }).exactOptional(),
  msa_code: z.string().meta({ description: 'msa_code of the dealer' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the dealer' }).exactOptional(),
  phone: z.string().meta({ description: 'Contact no of the dealer' }).exactOptional(),
  seller_email: z.string().meta({ description: 'Contact email of the dealer' }).exactOptional(),
  state: z.string().meta({ description: 'State of the dealer' }).exactOptional(),
  street: z.string().meta({ description: 'Street of the dealer' }).exactOptional(),
  website: z.string().meta({ description: 'Website of the dealer' }).exactOptional(),
  zip: z.string().meta({ description: 'Zip of the dealer' }).exactOptional(),
})

export type NestDealer = z.infer<typeof NestDealerSchema>

export const ListingFinanceSchema = z.object({
  down_payment: z
    .number()
    .meta({ description: 'Down payment for this finance offer' })
    .exactOptional(),
  down_payment_percentage: z
    .number()
    .meta({ description: 'down payment percentage for this finance offer' })
    .exactOptional(),
  estimated_monthly_payment: z
    .number()
    .meta({ description: 'estimated monthly payment for this finance offer' })
    .exactOptional(),
  loan_apr: z.number().meta({ description: 'Loan APR for this finance offer' }).exactOptional(),
  loan_term: z.int().meta({ description: 'Loan term for this finance offer' }).exactOptional(),
})

export type ListingFinance = z.infer<typeof ListingFinanceSchema>

export const ListingLeaseSchema = z.object({
  down_payment: z
    .number()
    .meta({ description: 'Down payment for this lease offer' })
    .exactOptional(),
  estimated_monthly_payment: z
    .number()
    .meta({ description: 'estimated monthly payment for this lease offer' })
    .exactOptional(),
  lease_term: z.int().meta({ description: 'Lease term for this lease offer' }).exactOptional(),
})

export type ListingLease = z.infer<typeof ListingLeaseSchema>

export const ListingNestMediaSchema = z.object({
  photo_links: z
    .array(z.string())
    .meta({ description: 'A list of photo urls for the car' })
    .exactOptional(),
  photo_links_cached: z
    .array(z.string())
    .meta({ description: 'A list of cached photo urls for the car' })
    .exactOptional(),
})

export type ListingNestMedia = z.infer<typeof ListingNestMediaSchema>

export const BaseListingSchema = z
  .object({
    base_ext_color: z
      .string()
      .meta({ description: 'Base exterior color of the car' })
      .exactOptional(),
    base_int_color: z
      .string()
      .meta({ description: 'Base interior color of the car' })
      .exactOptional(),
    build: BuildSchema.exactOptional(),
    carfax_1_owner: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_1_owner' })
      .exactOptional(),
    carfax_clean_title: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_clean_title' })
      .exactOptional(),
    data_source: z.string().meta({ description: 'Data source of the listing' }).exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({ description: "Distance of the car's location from the specified user lcoation" })
      .exactOptional(),
    dom: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_180: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_active: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the car' }).exactOptional(),
    financing_options: z
      .array(ListingFinanceSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    in_transit: z.boolean().meta({ description: 'in_transit of the listing' }).exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the car' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of car' }).exactOptional(),
    is_certified: z.int().meta({ description: 'Certified car' }).exactOptional(),
    is_translated: z
      .boolean()
      .meta({ description: 'is_translated of the listing' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    leasing_options: z
      .array(ListingLeaseSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the car' })
      .exactOptional(),
    model_code: z.string().meta({ description: 'model_code of the listing' }).exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the car' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the car' }).exactOptional(),
    price_change_percent: z
      .number()
      .meta({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      })
      .exactOptional(),
    ref_miles: z
      .string()
      .meta({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      })
      .exactOptional(),
    ref_miles_dt: z
      .int()
      .meta({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    ref_price: z
      .string()
      .meta({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      })
      .exactOptional(),
    ref_price_dt: z
      .int()
      .meta({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the car' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of car in dealers inventory' })
      .exactOptional(),
    title_type: z.string().meta({ description: 'title_type of the listing' }).exactOptional(),
    vdp_url: z
      .string()
      .meta({ description: 'Vehicle Details Page url of the specific car' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the car' }).exactOptional(),
  })
  .meta({ description: 'Minimal set of attributes describing a listing' })

export type BaseListing = z.infer<typeof BaseListingSchema>

export const SalesStatsSchema = z
  .object({
    absolute_mean_deviation: z
      .number()
      .meta({ description: 'absolute_mean_deviation' })
      .exactOptional(),
    iqr: z.number().meta({ description: 'iqr' }).exactOptional(),
    mean: z.number().meta({ description: 'mean' }).exactOptional(),
    median: z.number().meta({ description: 'median' }).exactOptional(),
    population_standard_deviation: z
      .number()
      .meta({ description: 'population_standard_deviation' })
      .exactOptional(),
    standard_deviation: z.number().meta({ description: 'standard_deviation' }).exactOptional(),
    trimmed_mean: z.number().meta({ description: 'trimmed_mean' }).exactOptional(),
    variance: z.number().meta({ description: 'variance' }).exactOptional(),
    weighted_mean: z.number().meta({ description: 'weighted_mean' }).exactOptional(),
  })
  .meta({ description: 'Sales stats response' })

export type SalesStats = z.infer<typeof SalesStatsSchema>

export const BasePopularSchema = z
  .object({
    city: z.string().meta({ description: 'City' }).exactOptional(),
    counts: z
      .string()
      .meta({ description: 'Number of sold listings of this model' })
      .exactOptional(),
    dom_stats: SalesStatsSchema.exactOptional(),
    inventoryType: z.string().meta({ description: 'Inventory type' }).exactOptional(),
    make: z.string().meta({ description: 'Make name' }).exactOptional(),
    miles_stats: SalesStatsSchema.exactOptional(),
    model: z.string().meta({ description: 'Model name' }).exactOptional(),
    price_stats: SalesStatsSchema.exactOptional(),
    state: z.string().meta({ description: 'State' }).exactOptional(),
  })
  .meta({ description: 'Single popular car in array' })

export type BasePopular = z.infer<typeof BasePopularSchema>

export const CRMResponseSchema = z.object({
  for_sale: z
    .string()
    .meta({
      description: 'Boolean to indicate whether given vin has had listing after given date or not',
    })
    .exactOptional(),
})

export type CRMResponse = z.infer<typeof CRMResponseSchema>

export const CacheImageResponseSchema = z.file().meta({ description: 'Cached JPEG image' })

export type CacheImageResponse = z.infer<typeof CacheImageResponseSchema>

export const ListingNestExtraAttributesSchema = z.object({
  dealer_added_f: z
    .array(z.string())
    .meta({ description: 'List of dealer added features available with the car' })
    .exactOptional(),
  electronics_f: z
    .array(z.string())
    .meta({ description: 'List of electronic features available with the car' })
    .exactOptional(),
  exterior_f: z
    .array(z.string())
    .meta({ description: 'List of exterior features available with the car' })
    .exactOptional(),
  features: z
    .array(z.string())
    .meta({ description: 'List of Features available with the car' })
    .exactOptional(),
  interior_f: z
    .array(z.string())
    .meta({ description: 'List of interior features available with the car' })
    .exactOptional(),
  options: z
    .array(z.string())
    .meta({ description: 'Installed Options of the car' })
    .exactOptional(),
  safety_f: z
    .array(z.string())
    .meta({ description: 'List of safety features available with the car' })
    .exactOptional(),
  seller_comments: z.string().meta({ description: 'Seller comments for the car' }).exactOptional(),
  standard_f: z
    .array(z.string())
    .meta({ description: 'List of standard features available with the car' })
    .exactOptional(),
  technical_f: z
    .array(z.string())
    .meta({ description: 'List of technical features available with the car' })
    .exactOptional(),
})

export type ListingNestExtraAttributes = z.infer<typeof ListingNestExtraAttributesSchema>

export const ListingSchema = z
  .object({
    base_ext_color: z
      .string()
      .meta({ description: 'Base exterior color of the car' })
      .exactOptional(),
    base_int_color: z
      .string()
      .meta({ description: 'Base interior color of the car' })
      .exactOptional(),
    build: BuildSchema.exactOptional(),
    carfax_1_owner: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_1_owner' })
      .exactOptional(),
    carfax_clean_title: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_clean_title' })
      .exactOptional(),
    data_source: z.string().meta({ description: 'Data source of the listing' }).exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dom: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_180: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_active: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the car' }).exactOptional(),
    extra: ListingNestExtraAttributesSchema.exactOptional(),
    financing_options: z
      .array(ListingFinanceSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    first_seen_at_mc: z
      .int()
      .meta({ description: 'Listing first seen at first scraped at MC timestamp' })
      .exactOptional(),
    first_seen_at_mc_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped at MC date' })
      .exactOptional(),
    first_seen_at_source: z
      .int()
      .meta({ description: 'Listing first seen at source relisted timestamp' })
      .exactOptional(),
    first_seen_at_source_date: z
      .string()
      .meta({ description: 'Listing first seen at source relisted date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the car' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of car' }).exactOptional(),
    is_certified: z.int().meta({ description: 'Certified car' }).exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    leasing_options: z
      .array(ListingLeaseSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the car' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the car' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the car' }).exactOptional(),
    price_change_percent: z
      .number()
      .meta({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      })
      .exactOptional(),
    rank: z
      .int()
      .meta({ description: 'Relative rank of the listing determined by ranking service' })
      .exactOptional(),
    ref_miles: z
      .string()
      .meta({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      })
      .exactOptional(),
    ref_miles_dt: z
      .int()
      .meta({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    ref_price: z
      .string()
      .meta({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      })
      .exactOptional(),
    ref_price_dt: z
      .int()
      .meta({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    score: z
      .number()
      .meta({
        description:
          'Score of the ranked listing as per the ranking criteria determined by ranking service',
      })
      .exactOptional(),
    scraped_at: z
      .int()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the car' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of car in dealers inventory' })
      .exactOptional(),
    vdp_url: z
      .string()
      .meta({ description: 'Vehicle Details Page url of the specific car' })
      .exactOptional(),
    vehicle_registration_mark: z
      .string()
      .meta({ description: ' Vehicle Registration Mark of the car' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the car' }).exactOptional(),
  })
  .meta({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })

export type Listing = z.infer<typeof ListingSchema>

export const CarListingRankSchema = z
  .object({ ranked_listing: z.object({}).exactOptional() })
  .meta({ description: 'Ranking query response' })

export type CarListingRank = z.infer<typeof CarListingRankSchema>

export const CarLocationSchema = z.object({
  city: z.string().meta({ description: 'City of the car' }).exactOptional(),
  county: z.string().meta({ description: 'County of the car' }).exactOptional(),
  latitude: z.string().meta({ description: 'Latitude component of car location' }).exactOptional(),
  longitude: z
    .string()
    .meta({ description: 'Longitude component of car location' })
    .exactOptional(),
  seller_name: z.string().meta({ description: 'Seller name of the car' }).exactOptional(),
  street: z.string().meta({ description: 'Street address of the car' }).exactOptional(),
  zip: z.string().meta({ description: 'Zip/Postal code of the car' }).exactOptional(),
})

export type CarLocation = z.infer<typeof CarLocationSchema>

export const CarRankCriteriaSchema = z
  .object({
    carfax_1_owner: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
      })
      .exactOptional(),
    carfax_clean_title: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
      })
      .exactOptional(),
    dom: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      })
      .exactOptional(),
    dom_180: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      })
      .exactOptional(),
    dom_active: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      })
      .exactOptional(),
    is_certified: z
      .number()
      .default(1)
      .meta({ description: 'Certified car.Weight for this is ranking process between 0-1' })
      .exactOptional(),
    miles: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
      })
      .exactOptional(),
    price: z
      .number()
      .default(0.9)
      .meta({
        description:
          'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Ranking query request' })

export type CarRankCriteria = z.infer<typeof CarRankCriteriaSchema>

export const CarRankRequestSchema = z
  .object({
    listing_ids: z.array(z.string().meta({ description: 'MC active listing id' })).exactOptional(),
    ranking_criteria: z.object({}).exactOptional(),
  })
  .meta({ description: 'Ranking query request' })

export type CarRankRequest = z.infer<typeof CarRankRequestSchema>

export const CarRankResponseSchema = z
  .object({
    num_ranked: z.int().meta({ description: 'The number of listings ranked' }).exactOptional(),
    ranked_listings: z.array(CarListingRankSchema).exactOptional(),
  })
  .meta({ description: 'Ranking query response' })

export type CarRankResponse = z.infer<typeof CarRankResponseSchema>

export const FacetItemSchema = z.object({
  count: z.int().meta({ description: 'Facet item count' }).exactOptional(),
  item: z.string().meta({ description: 'Facet item' }).exactOptional(),
})

export type FacetItem = z.infer<typeof FacetItemSchema>

export const CarSearchFacetsSchema = z.object({
  base_exterior_color: z.array(FacetItemSchema).exactOptional(),
  base_interior_color: z.array(FacetItemSchema).exactOptional(),
  body_subtype: z.array(FacetItemSchema).exactOptional(),
  body_type: z.array(FacetItemSchema).exactOptional(),
  car_type: z.array(FacetItemSchema).exactOptional(),
  carfax_1_owner: z.array(FacetItemSchema).exactOptional(),
  carfax_clean_title: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  cylinders: z.array(FacetItemSchema).exactOptional(),
  data_source: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  dealer_type: z.array(FacetItemSchema).exactOptional(),
  doors: z.array(FacetItemSchema).exactOptional(),
  drivetrain: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  engine_aspiration: z.array(FacetItemSchema).exactOptional(),
  engine_block: z.array(FacetItemSchema).exactOptional(),
  engine_size: z.array(FacetItemSchema).exactOptional(),
  exterior_color: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  interior_color: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  seller_name_o: z.array(FacetItemSchema).exactOptional(),
  seller_type: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  trim: z.array(FacetItemSchema).exactOptional(),
  trim_o: z.array(FacetItemSchema).exactOptional(),
  trim_r: z.array(FacetItemSchema).exactOptional(),
  vehicle_type: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
})

export type CarSearchFacets = z.infer<typeof CarSearchFacetsSchema>

export const RangeFacetItemSchema = z.object({
  after: z
    .int()
    .meta({ description: 'Number of listings that have field value after range end' })
    .exactOptional(),
  before: z
    .int()
    .meta({ description: 'Number of listings that have field value before range start' })
    .exactOptional(),
  between: z
    .int()
    .meta({
      description: 'Number of listings that have field value between range start and range end',
    })
    .exactOptional(),
  counts: z
    .array(
      z.object({
        count: z.int().exactOptional(),
        lower_bound: z.int().exactOptional(),
        upper_bound: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  end: z.int().meta({ description: 'The end of range' }).exactOptional(),
  gap: z.int().meta({ description: 'The range gap applied for range faceting' }).exactOptional(),
  start: z.int().meta({ description: 'The start of range' }).exactOptional(),
})

export type RangeFacetItem = z.infer<typeof RangeFacetItemSchema>

export const CarSearchRangeFacetsSchema = z.object({
  dom: z.object({}).exactOptional(),
  dom_180: z.object({}).exactOptional(),
  dom_active: z.object({}).exactOptional(),
  finance_down_payment: z.object({}).exactOptional(),
  finance_emp: z.object({}).exactOptional(),
  finance_loan_apr: z.object({}).exactOptional(),
  finance_loan_term: z.object({}).exactOptional(),
  lease_down_payment: z.object({}).exactOptional(),
  lease_emp: z.object({}).exactOptional(),
  lease_term: z.object({}).exactOptional(),
  miles: z.object({}).exactOptional(),
  msrp: z.object({}).exactOptional(),
  price: z.object({}).exactOptional(),
})

export type CarSearchRangeFacets = z.infer<typeof CarSearchRangeFacetsSchema>

export const StatsItemSchema = z.object({
  count: z.int().meta({ description: 'count' }).exactOptional(),
  max: z.int().meta({ description: 'Maximum value of the field' }).exactOptional(),
  mean: z.number().meta({ description: 'Mean of the field' }).exactOptional(),
  median: z.number().meta({ description: 'median of the field' }).exactOptional(),
  min: z.int().meta({ description: 'Minimum value of the field' }).exactOptional(),
  missing: z
    .int()
    .meta({ description: 'count of listings missing particular field' })
    .exactOptional(),
  stddev: z.number().meta({ description: 'stddev of the field' }).exactOptional(),
  sum: z.int().meta({ description: 'Summation of all values of the field' }).exactOptional(),
  sum_of_squares: z.number().meta({ description: 'sum_of_squares of the field' }).exactOptional(),
})

export type StatsItem = z.infer<typeof StatsItemSchema>

export const CarSearchStatsSchema = z.object({
  dom: StatsItemSchema.exactOptional(),
  dom_180: StatsItemSchema.exactOptional(),
  dom_active: StatsItemSchema.exactOptional(),
  finance_down_payment: StatsItemSchema.exactOptional(),
  finance_down_payment_per: StatsItemSchema.exactOptional(),
  finance_emp: StatsItemSchema.exactOptional(),
  finance_loan_apr: StatsItemSchema.exactOptional(),
  finance_loan_term: StatsItemSchema.exactOptional(),
  lease_down_payment: StatsItemSchema.exactOptional(),
  lease_emp: StatsItemSchema.exactOptional(),
  lease_term: StatsItemSchema.exactOptional(),
  miles: StatsItemSchema.exactOptional(),
  msrp: StatsItemSchema.exactOptional(),
  price: StatsItemSchema.exactOptional(),
})

export type CarSearchStats = z.infer<typeof CarSearchStatsSchema>

export const ClientFiltersRequestSchema = z
  .object({
    list: z.array(z.string().meta({ description: 'List of string values for given field' })),
  })
  .meta({ description: 'A client filters request' })

export type ClientFiltersRequest = z.infer<typeof ClientFiltersRequestSchema>

export const ComparisonPointSchema = z.object({
  dealer_indicator: z.string().meta({ description: 'Deal Indicator' }).exactOptional(),
  fair_deal_price: z.number().meta({ description: 'Fair Deal Price' }).exactOptional(),
  similar_vehicles_count: z
    .number()
    .meta({ description: 'Similar Vehicles Count' })
    .exactOptional(),
  vin_price: z.number().meta({ description: 'Price for Vin' }).exactOptional(),
})

export type ComparisonPoint = z.infer<typeof ComparisonPointSchema>

export const CompetitorsCarDetailsSchema = z.object({
  avg_market_value: z.string().meta({ description: 'Estimated market value' }).exactOptional(),
  miles: z.string().meta({ description: 'mileage of car' }).exactOptional(),
  name: z.string().meta({ description: 'Current car name' }).exactOptional(),
  price: z.string().meta({ description: 'price of car' }).exactOptional(),
})

export type CompetitorsCarDetails = z.infer<typeof CompetitorsCarDetailsSchema>

export const CompetitorsSameCarsSchema = z.object({
  avg_market_value: z
    .number()
    .meta({ description: 'Estimated market value of year make model combination' })
    .exactOptional(),
  avg_miles: z
    .number()
    .meta({ description: 'Mileage of year make model combination' })
    .exactOptional(),
  avg_price: z
    .number()
    .meta({ description: 'Price of year make model combination' })
    .exactOptional(),
  name: z.string().meta({ description: 'ymm_comb_name' }).exactOptional(),
})

export type CompetitorsSameCars = z.infer<typeof CompetitorsSameCarsSchema>

export const CompetitorsSimilarCarsSchema = z.object({
  avg_market_value: z
    .number()
    .meta({ description: 'Average market value of year make model combination' })
    .exactOptional(),
  avg_miles: z
    .number()
    .meta({ description: 'Average mileage of year make model combination' })
    .exactOptional(),
  avg_price: z
    .number()
    .meta({ description: 'Average price of year make model combination' })
    .exactOptional(),
  name: z.string().meta({ description: 'ymm_comb_name' }).exactOptional(),
})

export type CompetitorsSimilarCars = z.infer<typeof CompetitorsSimilarCarsSchema>

export const CompetitorsPointSchema = z.object({
  current_car: CompetitorsCarDetailsSchema.exactOptional(),
  same_car_models: z.array(CompetitorsSameCarsSchema).exactOptional(),
  similar_car_models: z.array(CompetitorsSimilarCarsSchema).exactOptional(),
})

export type CompetitorsPoint = z.infer<typeof CompetitorsPointSchema>

export const DailyStatsNestedJsonSchema = z
  .object({
    interquartile_range: z.number().meta({ description: 'Interquartile range' }).exactOptional(),
    mean: z.number().meta({ description: 'Mean' }).exactOptional(),
    median: z.number().meta({ description: 'Median' }).exactOptional(),
    population_standard_deviation: z
      .number()
      .meta({ description: 'population standard deviation' })
      .exactOptional(),
    standard_deviation: z.number().meta({ description: 'Standard Deviation' }).exactOptional(),
    trimmed_mean: z.number().meta({ description: 'Trimmed Mean' }).exactOptional(),
    variance: z.number().meta({ description: 'variance' }).exactOptional(),
  })
  .meta({ description: 'All nested JSON of stats' })

export type DailyStatsNestedJson = z.infer<typeof DailyStatsNestedJsonSchema>

export const DailyStatsSchema = z.object({
  dom: DailyStatsNestedJsonSchema.exactOptional(),
  miles_stats: DailyStatsNestedJsonSchema.exactOptional(),
  price_stats: DailyStatsNestedJsonSchema.exactOptional(),
  units_for_sale: z
    .number()
    .meta({ description: 'Number of units of this car for sale on the market' })
    .exactOptional(),
})

export type DailyStats = z.infer<typeof DailyStatsSchema>

export const DealerSchema = z.object({
  city: z.string().meta({ description: 'City of the dealer' }).exactOptional(),
  country: z.string().meta({ description: 'country of the dealer' }).exactOptional(),
  data_source: z.string().meta({ description: 'Datasource of the dealer' }).exactOptional(),
  dealer_type: z
    .string()
    .meta({ description: 'Type of dealer (franchise/independent)' })
    .exactOptional(),
  dealership_group_name: z
    .string()
    .meta({ description: 'Dealership group name of dealer' })
    .exactOptional(),
  distance: z
    .number()
    .meta({ description: 'Distance of dealer from given location' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique id associated with the dealer in the Marketcheck database' })
    .exactOptional(),
  inventory_url: z.string().meta({ description: 'Website of the dealer' }).exactOptional(),
  latitude: z.string().meta({ description: 'Latutide for the dealer location' }).exactOptional(),
  listing_count: z.int().meta({ description: 'Listing count of the dealer' }).exactOptional(),
  location_ll: z
    .string()
    .meta({ description: 'location_ll for the dealer location' })
    .exactOptional(),
  longitude: z.string().meta({ description: 'Longitude for the dealer location' }).exactOptional(),
  seller_email: z.string().meta({ description: 'Contact email of the dealer' }).exactOptional(),
  seller_name: z.string().meta({ description: 'Name of the dealer' }).exactOptional(),
  seller_phone: z.string().meta({ description: 'Contact no of the dealer' }).exactOptional(),
  state: z.string().meta({ description: 'State of the dealer' }).exactOptional(),
  status: z.string().meta({ description: 'Status of the dealer' }).exactOptional(),
  street: z.string().meta({ description: 'Street of the dealer' }).exactOptional(),
  zip: z.string().meta({ description: 'Zip of the dealer' }).exactOptional(),
})

export type Dealer = z.infer<typeof DealerSchema>

export const DealerLandingPageSchema = z
  .object({
    crawled_at: z
      .number()
      .meta({ description: 'The timestamp indicating the time when the SRP was cached' })
      .exactOptional(),
    html: z
      .string()
      .meta({ description: 'The HTML string for the listing web page' })
      .exactOptional(),
    srp_url: z.string().meta({ description: 'The URL of the SRP' }).exactOptional(),
  })
  .meta({ description: 'Describes the dealer landing page (SRP) HTML object' })

export type DealerLandingPage = z.infer<typeof DealerLandingPageSchema>

export const RatingComponentsSchema = z.object({
  actual_rating: z
    .number()
    .meta({ description: 'rating of car on that condition' })
    .exactOptional(),
  rating_condition: z
    .string()
    .meta({ description: 'Specifices rating condition parameter' })
    .exactOptional(),
})

export type RatingComponents = z.infer<typeof RatingComponentsSchema>

export const DealerRatingSchema = z.object({
  city: z.string().meta({ description: 'City of the dealer' }).exactOptional(),
  latitude: z.string().meta({ description: 'Latutide for the dealer location' }).exactOptional(),
  longitude: z.string().meta({ description: 'Longitude for the dealer location' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the dealer' }).exactOptional(),
  overall_rating: z
    .number()
    .meta({ description: 'Overall rating of the dealership on scale 1-5' })
    .exactOptional(),
  rating_components: z.array(RatingComponentsSchema).exactOptional(),
  state: z.string().meta({ description: 'State of the dealer' }).exactOptional(),
  street: z.string().meta({ description: 'Street of the dealer' }).exactOptional(),
  zip: z.string().meta({ description: 'Zip of the dealer' }).exactOptional(),
})

export type DealerRating = z.infer<typeof DealerRatingSchema>

export const ReviewComponentsSchema = z.object({
  actual_review: z
    .string()
    .meta({ description: 'review of car given by current user' })
    .exactOptional(),
  user_name: z.string().meta({ description: 'Name of user who has given review' }).exactOptional(),
  user_rating: z
    .number()
    .meta({ description: 'rating for dealer given by user ranging from 1-5' })
    .exactOptional(),
})

export type ReviewComponents = z.infer<typeof ReviewComponentsSchema>

export const DealerReviewSchema = z.object({
  city: z.string().meta({ description: 'City of the dealer' }).exactOptional(),
  latitude: z.string().meta({ description: 'Latutide for the dealer location' }).exactOptional(),
  longitude: z.string().meta({ description: 'Longitude for the dealer location' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the dealer' }).exactOptional(),
  overall_reviews: z
    .number()
    .meta({ description: 'Overall reviews of the dealership' })
    .exactOptional(),
  review_components: z.array(ReviewComponentsSchema).exactOptional(),
  state: z.string().meta({ description: 'State of the dealer' }).exactOptional(),
  street: z.string().meta({ description: 'Street of the dealer' }).exactOptional(),
  zip: z.string().meta({ description: 'Zip of the dealer' }).exactOptional(),
})

export type DealerReview = z.infer<typeof DealerReviewSchema>

export const DealersResponseSchema = z
  .object({
    dealers: z.array(DealerSchema).exactOptional(),
    num_found: z.int().meta({ description: 'number of dealers found' }).exactOptional(),
  })
  .meta({ description: 'Dealers Response' })

export type DealersResponse = z.infer<typeof DealersResponseSchema>

export const DepreciationStatsSchema = z.object({
  current_value: z
    .number()
    .meta({ description: 'Price of year make model combination' })
    .exactOptional(),
  five_year_from_now: z
    .number()
    .meta({ description: 'price after five year from now' })
    .exactOptional(),
  five_year_from_now_percent: z
    .number()
    .meta({ description: 'price depreciation percent after five year from now' })
    .exactOptional(),
  name: z.string().meta({ description: 'ymm_comb_name' }).exactOptional(),
  one_year_from_now: z
    .number()
    .meta({ description: 'price after one year from now' })
    .exactOptional(),
  one_year_from_now_percent: z
    .number()
    .meta({ description: 'price depreciation percent after one year from now' })
    .exactOptional(),
  two_year_from_now: z
    .number()
    .meta({ description: 'price after two year from now' })
    .exactOptional(),
  two_year_from_now_percent: z
    .number()
    .meta({ description: 'price depreciation percent after two year from now' })
    .exactOptional(),
})

export type DepreciationStats = z.infer<typeof DepreciationStatsSchema>

export const DepreciationPointSchema = z.object({
  similar_models: z.array(DepreciationStatsSchema).exactOptional(),
})

export type DepreciationPoint = z.infer<typeof DepreciationPointSchema>

export const EconomySchema = z.object({
  ghg_emissions_indicator: z
    .string()
    .meta({ description: 'Contains text like bad|Good|Very Good| Excellent' })
    .exactOptional(),
  ghg_emissions_rating: z
    .number()
    .meta({
      description:
        'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
    })
    .exactOptional(),
  smog_indicator: z
    .string()
    .meta({ description: 'Contains text like bad|Good|Very Good| Excellent' })
    .exactOptional(),
  smog_rating: z
    .number()
    .meta({
      description:
        "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
    })
    .exactOptional(),
})

export type Economy = z.infer<typeof EconomySchema>

export const ErrorSchema = z.object({
  code: z.int().meta({ description: 'Error code' }).exactOptional(),
  message: z.string().meta({ description: 'Error message' }).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const FareValueSchema = z
  .object({
    avg_days_to_sold_local: z
      .int()
      .meta({ description: 'Average days to sold of car around given postal code & radius' })
      .exactOptional(),
    avg_days_to_sold_national: z
      .int()
      .meta({ description: 'Average days to sold of car for all available listings' })
      .exactOptional(),
    fmv_local: z
      .int()
      .meta({
        description:
          'Fare value calculated for all available listing around given postal code & radius',
      })
      .exactOptional(),
    fmv_national: z
      .int()
      .meta({ description: 'Fare value calculated for all available listing' })
      .exactOptional(),
  })
  .meta({
    description: 'Fare value of a car',
    examples: [
      {
        avg_days_to_sold_local: 32,
        avg_days_to_sold_national: 42,
        fmv_local: 13854,
        fmv_national: 13915,
      },
    ],
  })

export type FareValue = z.infer<typeof FareValueSchema>

export const FuelEfficiencySchema = z.object({
  annual_miles: z.number().meta({ description: 'Annual Miles of Car' }).exactOptional(),
  city_mileage: z.string().meta({ description: 'City Mileage in MPG' }).exactOptional(),
  combined_mileage: z.string().meta({ description: 'Combined Mileage' }).exactOptional(),
  highway_mileage: z.string().meta({ description: 'Highway Mileage in MPG' }).exactOptional(),
  monthly_fuel_expense: z.number().meta({ description: 'Monthly fuel expense' }).exactOptional(),
})

export type FuelEfficiency = z.infer<typeof FuelEfficiencySchema>

export const GetClientFiltersResponseSchema = z
  .object({
    list: z.string().meta({ description: 'Description of operation' }).exactOptional(),
    status: z.int().meta({ description: 'status code of operation' }).exactOptional(),
  })
  .meta({ description: 'A client filters response' })

export type GetClientFiltersResponse = z.infer<typeof GetClientFiltersResponseSchema>

export const HeavyEquipmentsBuildSchema = z
  .object({
    body_type: z.string().meta({ description: 'Body type of the heavy equipment' }).exactOptional(),
    category: z.string().meta({ description: 'Heavy equipment category' }).exactOptional(),
    condition: z.string().meta({ description: 'Heavy equipment condition' }).exactOptional(),
    drivetrain: z
      .string()
      .meta({ description: 'Drivetrain of the heavy equipment' })
      .exactOptional(),
    engine: z.string().meta({ description: 'Engine of the heavy equipment' }).exactOptional(),
    fuel_type: z.string().meta({ description: 'Fuel type of the heavy equipment' }).exactOptional(),
    make: z.string().meta({ description: 'Heavy equipment Make' }).exactOptional(),
    model: z.string().meta({ description: 'Heavy equipment model' }).exactOptional(),
    sub_category: z.string().meta({ description: 'Heavy equipment sub_category' }).exactOptional(),
    transmission: z
      .string()
      .meta({ description: 'Transmission of the heavy equipment' })
      .exactOptional(),
    trim: z.string().meta({ description: 'Trim of the heavy equipment' }).exactOptional(),
    year: z.int().meta({ description: 'Year of the heavy equipment' }).exactOptional(),
  })
  .meta({ description: 'Describes the Heavy Equipments specification' })

export type HeavyEquipmentsBuild = z.infer<typeof HeavyEquipmentsBuildSchema>

export const HeavyEquipmentsBaseListingSchema = z
  .object({
    build: HeavyEquipmentsBuildSchema.exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({
        description: "Distance of the quipments's location from the specified user lcoation",
      })
      .exactOptional(),
    dp_url: z
      .string()
      .meta({ description: 'Details Page url of the specific heavy equipment' })
      .exactOptional(),
    exterior_color: z
      .string()
      .meta({ description: 'Exterior color of the heavy equipment' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z
      .string()
      .meta({ description: 'Interior color of the heavy equipment' })
      .exactOptional(),
    inventory_type: z
      .string()
      .meta({ description: 'Inventory type of heavy equipment' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the heavy equipment' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the heavy equipment' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the heavy equipment' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z
      .string()
      .meta({ description: 'Seller type for the heavy equipment' })
      .exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of heavy equipment in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the heavy equipment' }).exactOptional(),
  })
  .meta({ description: 'Base heavy equipment listing' })

export type HeavyEquipmentsBaseListing = z.infer<typeof HeavyEquipmentsBaseListingSchema>

export const RVBuildSchema = z
  .object({
    area: z.string().meta({ description: 'Area of the RV' }).exactOptional(),
    class: z.string().meta({ description: 'Class of the RV' }).exactOptional(),
    engine: z.string().meta({ description: 'Engine of the RV' }).exactOptional(),
    fuel_type: z.string().meta({ description: 'Fuel type of the RV' }).exactOptional(),
    gvwr: z.string().meta({ description: 'Gross Vehicle Weight Ratio of RV' }).exactOptional(),
    length: z.string().meta({ description: 'Length of the RV' }).exactOptional(),
    made_in: z.string().meta({ description: 'Made in of the RV' }).exactOptional(),
    make: z.string().meta({ description: 'RV Make' }).exactOptional(),
    model: z.string().meta({ description: 'RV model' }).exactOptional(),
    sleeps: z.string().meta({ description: 'Sleeps of the RV' }).exactOptional(),
    slideouts: z.string().meta({ description: 'Slideouts of the RV' }).exactOptional(),
    transmission: z.string().meta({ description: 'Transmission of the RV' }).exactOptional(),
    year: z.int().meta({ description: 'Year of the RV' }).exactOptional(),
  })
  .meta({ description: 'Describes the RV specification' })

export type RVBuild = z.infer<typeof RVBuildSchema>

export const HeavyEquipmentsListingSchema = z
  .object({
    build: RVBuildSchema.exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dp_url: z
      .string()
      .meta({ description: 'Details Page url of the specific heavy equipment' })
      .exactOptional(),
    exterior_color: z
      .string()
      .meta({ description: 'Exterior color of the heavy equipment' })
      .exactOptional(),
    extra: ListingNestExtraAttributesSchema.exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z
      .string()
      .meta({ description: 'Interior color of the heavy equipment' })
      .exactOptional(),
    inventory_type: z
      .string()
      .meta({ description: 'Inventory type of heavy equipment' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the heavy equipment' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the heavy equipment' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the heavy equipment' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z
      .string()
      .meta({ description: 'Seller type for the heavy equipment' })
      .exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of heavy equipment in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the heavy equipment' }).exactOptional(),
  })
  .meta({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })

export type HeavyEquipmentsListing = z.infer<typeof HeavyEquipmentsListingSchema>

export const HeavyEquipmentsSearchFacetsSchema = z.object({
  body_type: z.array(FacetItemSchema).exactOptional(),
  category: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  cylinders: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  drivetrain: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  exterior_color: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  interior_color: z.array(FacetItemSchema).exactOptional(),
  inventory_type: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  sub_category: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  trim: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
})

export type HeavyEquipmentsSearchFacets = z.infer<typeof HeavyEquipmentsSearchFacetsSchema>

export const HeavyEquipmentsSearchRangeFacetsSchema = z.object({
  hours_used: z.object({}).exactOptional(),
  miles: z.object({}).exactOptional(),
  price: z.object({}).exactOptional(),
})

export type HeavyEquipmentsSearchRangeFacets = z.infer<
  typeof HeavyEquipmentsSearchRangeFacetsSchema
>

export const HeavyEquipmentsSearchStatsSchema = z.object({
  hours_used: StatsItemSchema.exactOptional(),
  miles: StatsItemSchema.exactOptional(),
  price: StatsItemSchema.exactOptional(),
})

export type HeavyEquipmentsSearchStats = z.infer<typeof HeavyEquipmentsSearchStatsSchema>

export const HeavyEquipmentsSearchResponseSchema = z
  .object({
    facets: z.object({}).exactOptional(),
    listings: z.array(HeavyEquipmentsBaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: z.object({}).exactOptional(),
    stats: z.object({}).exactOptional(),
  })
  .meta({ description: 'Heavy Equipments search query response' })

export type HeavyEquipmentsSearchResponse = z.infer<typeof HeavyEquipmentsSearchResponseSchema>

export const HistoricalListingSchema = z
  .object({
    carfax_1_owner: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_1_owner' })
      .exactOptional(),
    carfax_clean_title: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_clean_title' })
      .exactOptional(),
    city: z.string().meta({ description: 'City of the listing' }).exactOptional(),
    data_source: z.string().meta({ description: 'Data source of the listing' }).exactOptional(),
    dealer_id: z
      .int()
      .meta({ description: 'Unique MC assigned dealers id for the listing' })
      .exactOptional(),
    dom: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_180: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_active: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the car' }).exactOptional(),
    financing_options: z
      .array(ListingFinanceSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the car' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of car' }).exactOptional(),
    is_certified: z.int().meta({ description: 'Certified car' }).exactOptional(),
    is_searchable: z
      .string()
      .meta({ description: 'Flag to indicate listing is marked searchable or not' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    latitude: z.string().meta({ description: 'Latitude of the listing' }).exactOptional(),
    leasing_options: z
      .array(ListingLeaseSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    longitude: z.string().meta({ description: 'Longitude of the listing' }).exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the car' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the car' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the car' }).exactOptional(),
    ref_miles: z
      .string()
      .meta({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      })
      .exactOptional(),
    ref_miles_dt: z
      .int()
      .meta({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    ref_price: z
      .string()
      .meta({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      })
      .exactOptional(),
    ref_price_dt: z
      .int()
      .meta({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    scraped_at: z
      .int()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_name: z
      .string()
      .meta({ description: 'Seller name of the listing from the Marketcheck database' })
      .exactOptional(),
    seller_name_o: z
      .string()
      .meta({ description: 'Seller name of the listing from the Marketcheck database' })
      .exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the car' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    state: z.string().meta({ description: 'State of the listing' }).exactOptional(),
    status_date: z.int().meta({ description: 'Timestamp of status date' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of car in dealers inventory' })
      .exactOptional(),
    street: z.string().meta({ description: 'Street of the listing' }).exactOptional(),
    trim_r: z.string().meta({ description: 'Trim of the car' }).exactOptional(),
    vdp_url: z
      .string()
      .meta({ description: 'Vehicle Details Page url of the specific car' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the car' }).exactOptional(),
    zip: z.string().meta({ description: 'Zip of the listing' }).exactOptional(),
  })
  .meta({ description: 'Represents a car history entry' })

export type HistoricalListing = z.infer<typeof HistoricalListingSchema>

export const ListingDebugAttributesSchema = z.object({
  cycle_id: z.number().meta({ description: 'Cycle id' }).exactOptional(),
  robot_id: z.number().meta({ description: 'Robot id' }).exactOptional(),
  scraped_at: z.string().meta({ description: 'Scraped date and time' }).exactOptional(),
  taxonomy_vin: z.string().meta({ description: 'Taxonomy vin' }).exactOptional(),
  template_id: z.number().meta({ description: 'Template id' }).exactOptional(),
  user_id: z.number().meta({ description: 'User id' }).exactOptional(),
})

export type ListingDebugAttributes = z.infer<typeof ListingDebugAttributesSchema>

export const ListingExtraAttributesSchema = z.object({
  dealer_added_f: z
    .array(z.string())
    .meta({ description: 'List of dealer added features available with the car' })
    .exactOptional(),
  electronics_f: z
    .array(z.string())
    .meta({ description: 'List of electronic features available with the car' })
    .exactOptional(),
  exterior_f: z
    .array(z.string())
    .meta({ description: 'List of exterior features available with the car' })
    .exactOptional(),
  features: z
    .array(z.string())
    .meta({ description: 'List of Features available with the car' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    })
    .exactOptional(),
  interior_f: z
    .array(z.string())
    .meta({ description: 'List of interior features available with the car' })
    .exactOptional(),
  options: z
    .array(z.string())
    .meta({ description: 'Installed Options of the car' })
    .exactOptional(),
  safety_f: z
    .array(z.string())
    .meta({ description: 'List of safety features available with the car' })
    .exactOptional(),
  seller_cmts: z.string().meta({ description: 'Seller comment for the car' }).exactOptional(),
  standard_f: z
    .array(z.string())
    .meta({ description: 'List of standard features available with the car' })
    .exactOptional(),
  technical_f: z
    .array(z.string())
    .meta({ description: 'List of technical features available with the car' })
    .exactOptional(),
})

export type ListingExtraAttributes = z.infer<typeof ListingExtraAttributesSchema>

export const ListingMediaSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    })
    .exactOptional(),
  photo_links: z
    .array(z.string())
    .meta({ description: 'A list of photo urls for the car' })
    .exactOptional(),
  photo_url: z.string().meta({ description: 'Single photo url of the car' }).exactOptional(),
})

export type ListingMedia = z.infer<typeof ListingMediaSchema>

export const ListingVDPSchema = z
  .object({
    crawled_at: z
      .number()
      .meta({ description: 'The timestamp indicating the time when the VDP was cached' })
      .exactOptional(),
    html: z
      .string()
      .meta({ description: 'The HTML string for the listing web page' })
      .exactOptional(),
    vdp_url: z.string().meta({ description: 'The URL of the VDP' }).exactOptional(),
  })
  .meta({ description: 'Describes the VDP (Vehicle Details Page) HTML object' })

export type ListingVDP = z.infer<typeof ListingVDPSchema>

export const LocationSchema = z
  .object({
    city: z.string().meta({ description: 'City of the listing' }).exactOptional(),
    latitude: z
      .number()
      .meta({ description: 'Latitude component of the location' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'Longitude component of the location' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the listing' }).exactOptional(),
    zip: z.string().meta({ description: 'Zip of the listing' }).exactOptional(),
  })
  .meta({ description: 'Represents a location' })

export type Location = z.infer<typeof LocationSchema>

export const MakeModelSchema = z.object({
  make: z.string().exactOptional(),
  model: z.string().exactOptional(),
})

export type MakeModel = z.infer<typeof MakeModelSchema>

export const MdsSchema = z
  .object({
    make: z.string().meta({ description: 'Make of vin provided' }).exactOptional(),
    mds: z.int().meta({ description: 'Provides Market days supply count' }).exactOptional(),
    model: z.string().meta({ description: 'Model of vin provided' }).exactOptional(),
    sold_vins: z
      .array(z.string().meta({ description: 'Sold vins array' }))
      .meta({ description: 'Sold vins array' })
      .exactOptional(),
    total_active_cars_for_ymmt: z
      .int()
      .meta({ description: 'Active cars for ymmt combination' })
      .exactOptional(),
    total_cars_sold_in_last_45_days: z
      .int()
      .meta({ description: 'Cars sold in last 45 days' })
      .exactOptional(),
    trim: z.string().meta({ description: 'Trim of vin provided' }).exactOptional(),
    year: z.int().meta({ description: 'Year of vin provided' }).exactOptional(),
  })
  .meta({
    description: 'Describes Market days supply results for year make model trim combination',
  })

export type Mds = z.infer<typeof MdsSchema>

export const MotorcycleBuildSchema = z
  .object({
    body_type: z.string().meta({ description: 'Body type of the motorcycle' }).exactOptional(),
    cylinders: z.int().meta({ description: 'No of cylinders of the motorcycle' }).exactOptional(),
    drivetrain: z.string().meta({ description: 'Drivetrain of the motorcycle' }).exactOptional(),
    dry_weight: z.string().meta({ description: 'Dry weight of motorcycle' }).exactOptional(),
    engine: z.string().meta({ description: 'Engine of the motorcycle' }).exactOptional(),
    fuel_type: z.string().meta({ description: 'Fuel type of the motorcycle' }).exactOptional(),
    made_in: z.string().meta({ description: 'Made in of the motorcycle' }).exactOptional(),
    make: z.string().meta({ description: 'Motorcycle Make' }).exactOptional(),
    model: z.string().meta({ description: 'Motorcycle model' }).exactOptional(),
    transmission: z
      .string()
      .meta({ description: 'Transmission of the motorcycle' })
      .exactOptional(),
    trim: z.string().meta({ description: 'Trim of the motorcycle' }).exactOptional(),
    vehicle_type: z
      .string()
      .meta({ description: 'Vehicle type of the motorcycle' })
      .exactOptional(),
    year: z.int().meta({ description: 'Year of the motorcycle' }).exactOptional(),
  })
  .meta({ description: 'Describes the Motorcycle specification' })

export type MotorcycleBuild = z.infer<typeof MotorcycleBuildSchema>

export const MotorcycleBaseListingSchema = z
  .object({
    build: MotorcycleBuildSchema.exactOptional(),
    color: z.string().meta({ description: 'Color of the motorcycle' }).exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({
        description: "Distance of the motorcycle's location from the specified user lcoation",
      })
      .exactOptional(),
    dp_url: z
      .string()
      .meta({ description: 'Details Page url of the specific motorcycle' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    inventory_type: z
      .string()
      .meta({ description: 'Inventory type of motorcycle' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the motorcycle' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the motorcycle' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the motorcycle' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the motorcycle' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of motorcycle in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the Motorcycle' }).exactOptional(),
  })
  .meta({ description: 'Base motorcycle listing' })

export type MotorcycleBaseListing = z.infer<typeof MotorcycleBaseListingSchema>

export const MotorcycleListingSchema = z
  .object({
    build: MotorcycleBuildSchema.exactOptional(),
    color: z.string().meta({ description: 'Color of the motorcycle' }).exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dp_url: z
      .string()
      .meta({ description: 'Details Page url of the specific motorcycle' })
      .exactOptional(),
    extra: ListingNestExtraAttributesSchema.exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    inventory_type: z
      .string()
      .meta({ description: 'Inventory type of motorcycle' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the motorcycle' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the motorcycle' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the motorcycle' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the motorcycle' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of motorcycle in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the Motorcycle' }).exactOptional(),
  })
  .meta({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })

export type MotorcycleListing = z.infer<typeof MotorcycleListingSchema>

export const MotorcycleSearchFacetsSchema = z.object({
  body_type: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  color: z.array(FacetItemSchema).exactOptional(),
  cylinders: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  drivetrain: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  inventory_type: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  trim: z.array(FacetItemSchema).exactOptional(),
  vehicle_type: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
})

export type MotorcycleSearchFacets = z.infer<typeof MotorcycleSearchFacetsSchema>

export const MotorcycleSearchRangeFacetsSchema = z.object({
  miles: z.object({}).exactOptional(),
  price: z.object({}).exactOptional(),
})

export type MotorcycleSearchRangeFacets = z.infer<typeof MotorcycleSearchRangeFacetsSchema>

export const MotorcycleSearchStatsSchema = z.object({
  miles: StatsItemSchema.exactOptional(),
  price: StatsItemSchema.exactOptional(),
})

export type MotorcycleSearchStats = z.infer<typeof MotorcycleSearchStatsSchema>

export const MotorcycleSearchResponseSchema = z
  .object({
    facets: z.object({}).exactOptional(),
    listings: z.array(MotorcycleBaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: z.object({}).exactOptional(),
    stats: z.object({}).exactOptional(),
  })
  .meta({ description: 'Motorcycle search query response' })

export type MotorcycleSearchResponse = z.infer<typeof MotorcycleSearchResponseSchema>

export const NeoVINSchema = z
  .object({
    available_options_details: z
      .object({})
      .meta({
        description:
          'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
      })
      .exactOptional(),
    body_subtype: z
      .string()
      .meta({ description: 'Body subtype (cab) of the vehicle' })
      .exactOptional(),
    body_type: z.string().meta({ description: 'Body type of the vehicle' }).exactOptional(),
    city_mpg: z.number().meta({ description: 'City miles per gallon' }).exactOptional(),
    combined_msrp: z
      .number()
      .meta({
        description:
          'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
      })
      .exactOptional(),
    created_at: z.int().meta({ description: 'vin first decoded at timestamp' }).exactOptional(),
    created_at_date: z.string().meta({ description: 'vin first decoded at date' }).exactOptional(),
    decode_version: z
      .int()
      .meta({ description: 'This will represent if previous vin decode values are updated' })
      .exactOptional(),
    delivery_charges: z
      .number()
      .meta({ description: 'Manufacturer defined delivery charges' })
      .exactOptional(),
    doors: z.int().meta({ description: 'Number of doors on the vehicle' }).exactOptional(),
    drivetrain: z
      .string()
      .meta({ description: 'Identified drivetrain of the vehicle' })
      .exactOptional(),
    engine: z
      .string()
      .meta({
        description:
          'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
      })
      .exactOptional(),
    exterior_color: z
      .object({})
      .meta({
        description:
          'The manufacturer defined option code and name for the exterior color of the vehicle',
      })
      .exactOptional(),
    features: z
      .object({})
      .meta({
        description:
          'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
      })
      .exactOptional(),
    fuel_type: z
      .string()
      .meta({ description: 'Identified Fuel type of the vehicle' })
      .exactOptional(),
    height: z.number().meta({ description: 'Overall height of the vehicle (in)' }).exactOptional(),
    highway_mpg: z.number().meta({ description: 'Highway miles per gallon' }).exactOptional(),
    installed_equipment: z
      .object({})
      .meta({
        description:
          'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
      })
      .exactOptional(),
    installed_options_details: z
      .object({})
      .meta({
        description:
          'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
      })
      .exactOptional(),
    installed_options_msrp: z
      .number()
      .meta({
        description: 'Calculated combination of the MSRP for the installed options and packages',
      })
      .exactOptional(),
    interior_color: z
      .object({})
      .meta({
        description:
          'The manufacturer defined option code and name for the interior color of the vehicle',
      })
      .exactOptional(),
    length: z.number().meta({ description: 'Overall length of the vehicle (in)' }).exactOptional(),
    listing_confidence: z
      .string()
      .meta({
        description:
          'Identification of primary source data used for trim and installed colors and options',
      })
      .exactOptional(),
    make: z.string().meta({ description: 'Make of the vehicle' }).exactOptional(),
    manufacturer_code: z
      .string()
      .meta({ description: 'Manufacturer code of the vehicle' })
      .exactOptional(),
    model: z.string().meta({ description: 'Model of the vehicle' }).exactOptional(),
    msrp: z
      .number()
      .meta({
        description:
          'Base MSRP as defined for the defined version of that vehicle with no options installed',
      })
      .exactOptional(),
    options_packages: z
      .string()
      .meta({ description: 'Option and package codes installed on the vehicle' })
      .exactOptional(),
    package_code: z
      .string()
      .meta({
        description:
          'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
      })
      .exactOptional(),
    package_description: z
      .string()
      .meta({
        description:
          'Extracted manufacturer package code description (where available / applicable)',
      })
      .exactOptional(),
    seating_capacity: z
      .number()
      .meta({ description: 'Identified seating capacity of the vehicle' })
      .exactOptional(),
    squish_vin: z
      .string()
      .meta({ description: 'Vin prefix identification used in the decoding of the vehicle' })
      .exactOptional(),
    transmission: z
      .string()
      .meta({ description: 'Identified installed Transmission of the vehicle' })
      .exactOptional(),
    transmission_confidence: z
      .string()
      .meta({
        description:
          'Identification of confidence related to the selection of the installed transmission',
      })
      .exactOptional(),
    transmission_description: z
      .string()
      .meta({ description: 'The description of the installed transmission' })
      .exactOptional(),
    trim: z.string().meta({ description: 'Trim of the vehicle' }).exactOptional(),
    trim_confidence: z
      .string()
      .meta({ description: 'Identification of confidence related to the selection of the trim' })
      .exactOptional(),
    updated_at: z.int().meta({ description: 'vin last decoded at timestamp' }).exactOptional(),
    updated_at_date: z.string().meta({ description: 'vin last decoded at date' }).exactOptional(),
    version: z.string().meta({ description: 'Version Name of the vehicle' }).exactOptional(),
    version_confidence: z
      .string()
      .meta({
        description: 'Identification of confidence related to the selection of the vehicle version',
      })
      .exactOptional(),
    vin: z.string().meta({ description: '17 char long VIN of the vehicle' }).exactOptional(),
    weight: z.number().meta({ description: 'Gross vehicle weight (lbs)' }).exactOptional(),
    width: z.number().meta({ description: 'Overall width of the vehicle (in)' }).exactOptional(),
    year: z.int().meta({ description: 'Model Year of the vehicle' }).exactOptional(),
  })
  .meta({ description: 'Describes the NeoVIN specification' })

export type NeoVIN = z.infer<typeof NeoVINSchema>

export const PlotPointSchema = z.object({
  dom: z.number().meta({ description: 'DOM' }).exactOptional(),
  id: z.string().meta({ description: 'Listing id' }).exactOptional(),
  miles: z.number().meta({ description: 'Miles' }).exactOptional(),
  msrp: z.number().meta({ description: 'Msrp' }).exactOptional(),
  price: z.number().meta({ description: 'Price' }).exactOptional(),
  seller_name: z.string().meta({ description: 'Seller name' }).exactOptional(),
  vin: z.string().meta({ description: 'Vin' }).exactOptional(),
})

export type PlotPoint = z.infer<typeof PlotPointSchema>

export const PopularCarsSchema = z
  .object({
    new_top50: z
      .array(BasePopularSchema)
      .meta({ description: 'Array of all new top 50 cars' })
      .exactOptional(),
    used_top50: z
      .array(BasePopularSchema)
      .meta({ description: 'Array of all used top 50 cars' })
      .exactOptional(),
  })
  .meta({ description: 'Top 50 popular cars' })

export type PopularCars = z.infer<typeof PopularCarsSchema>

export const PopularityItemSchema = z.object({
  color: z
    .string()
    .meta({ description: 'Color depending upon left and right analysis numbers' })
    .exactOptional(),
  delta_percent: z.number().meta({ description: 'Delta percent' }).exactOptional(),
  difference: z
    .number()
    .meta({ description: 'Difference depending upon left and right analysis' })
    .exactOptional(),
  left: z
    .number()
    .meta({ description: 'Left side rating for above description (2016 ford F-150 Lariat)' })
    .exactOptional(),
  right: z
    .number()
    .meta({ description: 'Right side rating for above description (All Other Cars)' })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description:
        'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
    })
    .exactOptional(),
  thumbs: z
    .string()
    .meta({ description: 'Thumbs up/down depending upon left and right analysis numbers' })
    .exactOptional(),
})

export type PopularityItem = z.infer<typeof PopularityItemSchema>

export const PredictedSpecsSchema = z
  .object({
    base_exterior_color: z
      .string()
      .meta({ description: 'Base exterior color of vehicle' })
      .exactOptional(),
    base_interior_color: z
      .string()
      .meta({ description: 'base interior color of vehicle' })
      .exactOptional(),
    carfax_1_owner: z
      .boolean()
      .meta({ description: 'Indicates whether car has had only one owner or not' })
      .exactOptional(),
    carfax_clean_title: z
      .boolean()
      .meta({ description: 'Indicates whether car has clean ownership records' })
      .exactOptional(),
    city_mpg: z.number().meta({ description: 'City mileage' }).exactOptional(),
    cylinders: z.int().meta({ description: 'Number of cylinders' }).exactOptional(),
    doors: z.int().meta({ description: 'Number of doors' }).exactOptional(),
    drivetrain: z.string().meta({ description: 'Drivetrain of the vehicle' }).exactOptional(),
    engine_block: z.string().meta({ description: 'Engine block of the vehicle' }).exactOptional(),
    engine_size: z.number().meta({ description: 'Engine size' }).exactOptional(),
    highway_mpg: z.number().meta({ description: 'Highway mileage' }).exactOptional(),
    is_certified: z.boolean().meta({ description: 'Certified vehicle' }).exactOptional(),
    latitude: z.number().meta({ description: 'Latutide for the vehicle location' }).exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'Longitude for the vehicle location' })
      .exactOptional(),
    make: z.string().meta({ description: 'make' }).exactOptional(),
    miles: z.int().meta({ description: 'Miles' }).exactOptional(),
    model: z.string().meta({ description: 'model' }).exactOptional(),
    transmission: z.string().meta({ description: 'transmission' }).exactOptional(),
    trim: z.string().meta({ description: 'trim' }).exactOptional(),
    year: z.int().meta({ description: 'year' }).exactOptional(),
  })
  .meta({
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
  })

export type PredictedSpecs = z.infer<typeof PredictedSpecsSchema>

export const PricePredictionSchema = z
  .object({
    predicted_price: z
      .int()
      .meta({ description: 'Actual predicted price of a car' })
      .exactOptional(),
    price_range: z
      .object({
        lower_bound: z.int().meta({ description: 'Lower bound' }).exactOptional(),
        upper_bound: z.int().meta({ description: 'Upper bound' }).exactOptional(),
      })
      .meta({
        description:
          'Price range around the predicted price, estimating the error in predicted price',
      })
      .exactOptional(),
    specs: PredictedSpecsSchema.exactOptional(),
  })
  .meta({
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
  })

export type PricePrediction = z.infer<typeof PricePredictionSchema>

export const RVBaseListingSchema = z
  .object({
    build: RVBuildSchema.exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({ description: "Distance of the RV's location from the specified user lcoation" })
      .exactOptional(),
    dp_url: z.string().meta({ description: 'Details Page url of the specific RV' }).exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the RV' }).exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the RV' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of RV' }).exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the RV' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the RV' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the RV' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the RV' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of RV in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the RV' }).exactOptional(),
  })
  .meta({ description: 'Base RV listing' })

export type RVBaseListing = z.infer<typeof RVBaseListingSchema>

export const RVListingSchema = z
  .object({
    build: RVBuildSchema.exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dp_url: z.string().meta({ description: 'Details Page url of the specific RV' }).exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the RV' }).exactOptional(),
    extra: ListingNestExtraAttributesSchema.exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the RV' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of RV' }).exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the RV' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the RV' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the RV' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the RV' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of RV in dealers inventory' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the RV' }).exactOptional(),
  })
  .meta({
    description: 'Represents a full list of attributes available with Marketcheck for a car',
  })

export type RVListing = z.infer<typeof RVListingSchema>

export const RVSearchFacetsSchema = z.object({
  area: z.array(FacetItemSchema).exactOptional(),
  awnings: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  class: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  exterior_color: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  interior_color: z.array(FacetItemSchema).exactOptional(),
  inventory_type: z.array(FacetItemSchema).exactOptional(),
  length: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  sleeps: z.array(FacetItemSchema).exactOptional(),
  slideouts: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
})

export type RVSearchFacets = z.infer<typeof RVSearchFacetsSchema>

export const RVSearchResponseSchema = z
  .object({
    facets: z.object({}).exactOptional(),
    listings: z.array(RVBaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: z.object({}).exactOptional(),
    stats: z.object({}).exactOptional(),
  })
  .meta({ description: 'RV search query response' })

export type RVSearchResponse = z.infer<typeof RVSearchResponseSchema>

export const SafetyRatingSchema = z
  .object({
    driver_front_rating: z
      .number()
      .meta({ description: 'Driver front rating of the Listing on scale 1-5' })
      .exactOptional(),
    driver_side_rating: z
      .number()
      .meta({ description: 'Driver Side rating of the Listing on scale 1-5' })
      .exactOptional(),
    overall_rating: z
      .number()
      .meta({ description: 'Overall rating of the Listing on scale 1-5' })
      .exactOptional(),
    passenger_front_rating: z
      .number()
      .meta({ description: 'Passenger front rating of the Listing on scale 1-5' })
      .exactOptional(),
    roll_over_rating: z
      .number()
      .meta({ description: 'Roll Over rating of the Listing on scale 1-5' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the Safety Ratings of current listing' })

export type SafetyRating = z.infer<typeof SafetyRatingSchema>

export const SalesSchema = z
  .object({
    city: z.string().meta({ description: 'City' }).exactOptional(),
    counts: z.int().meta({ description: 'Sales count' }).exactOptional(),
    cpo: z.int().meta({ description: 'cpo sales count' }).exactOptional(),
    dom_stats: SalesStatsSchema.exactOptional(),
    inventory_type: z.string().meta({ description: 'inventory_type' }).exactOptional(),
    make: z.string().meta({ description: 'Make' }).exactOptional(),
    miles_stats: SalesStatsSchema.exactOptional(),
    model: z.string().meta({ description: 'model' }).exactOptional(),
    'non-cpo': z.int().meta({ description: 'Non-cpo sales count' }).exactOptional(),
    price_stats: SalesStatsSchema.exactOptional(),
    state: z.string().meta({ description: 'State' }).exactOptional(),
    taxonomy_vin: z.string().meta({ description: 'taxonomy_vin' }).exactOptional(),
    trim: z.string().meta({ description: 'trim' }).exactOptional(),
    year: z.string().meta({ description: 'year' }).exactOptional(),
  })
  .meta({ description: 'Sales count query response' })

export type Sales = z.infer<typeof SalesSchema>

export const SearchAutoCompleteResponseSchema = z
  .object({
    terms: z
      .array(
        z.object({
          count: z
            .int()
            .meta({ description: 'The number of listings with item as value for given field' })
            .exactOptional(),
          item: z
            .string()
            .meta({ description: 'The actual term that either has prefix or contains given input' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Search auto complete query response' })

export type SearchAutoCompleteResponse = z.infer<typeof SearchAutoCompleteResponseSchema>

export const SearchResponseSchema = z
  .object({
    facets: CarSearchFacetsSchema.exactOptional(),
    listings: z.array(BaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: CarSearchRangeFacetsSchema.exactOptional(),
    stats: CarSearchStatsSchema.exactOptional(),
  })
  .meta({ description: 'Search query response' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SetClientFiltersResponseSchema = z
  .object({
    message: z.string().meta({ description: 'Description of operation' }).exactOptional(),
    status: z.int().meta({ description: 'status code of operation' }).exactOptional(),
  })
  .meta({ description: 'A client filters response' })

export type SetClientFiltersResponse = z.infer<typeof SetClientFiltersResponseSchema>

export const SpecsAutoCompleteResponseSchema = z
  .object({
    terms: z
      .array(
        z
          .string()
          .meta({ description: 'The actual term that either has prefix or contains given input' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specs auto complete query response' })

export type SpecsAutoCompleteResponse = z.infer<typeof SpecsAutoCompleteResponseSchema>

export const TrendPointSchema = z.object({
  dom: z.number().meta({ description: 'Days on Market' }).exactOptional(),
  miles: z.number().meta({ description: 'Miles' }).exactOptional(),
  msrp: z.number().meta({ description: 'MSRP' }).exactOptional(),
  price: z.number().meta({ description: 'Price' }).exactOptional(),
  units: z.number().meta({ description: 'Units' }).exactOptional(),
})

export type TrendPoint = z.infer<typeof TrendPointSchema>

export const UKBaseListingSchema = z
  .object({
    base_ext_color: z
      .string()
      .meta({ description: 'Base exterior color of the car' })
      .exactOptional(),
    base_int_color: z
      .string()
      .meta({ description: 'Base interior color of the car' })
      .exactOptional(),
    build: BuildSchema.exactOptional(),
    car_location: CarLocationSchema.exactOptional(),
    carfax_1_owner: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_1_owner' })
      .exactOptional(),
    carfax_clean_title: z
      .boolean()
      .meta({ description: 'Flag to indicate whether listing is carfax_clean_title' })
      .exactOptional(),
    co2_emissions: z.string().meta({ description: 'CO2 emissions by car' }).exactOptional(),
    data_source: z.string().meta({ description: 'Data source of the listing' }).exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({ description: "Distance of the car's location from the specified user lcoation" })
      .exactOptional(),
    dom: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_180: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    dom_active: z
      .int()
      .meta({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      })
      .exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the car' }).exactOptional(),
    financing_options: z
      .array(ListingFinanceSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    in_transit: z.boolean().meta({ description: 'in_transit of the listing' }).exactOptional(),
    insurance_group: z.string().meta({ description: 'Insurance Group of car' }).exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the car' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of car' }).exactOptional(),
    is_certified: z.int().meta({ description: 'Certified car' }).exactOptional(),
    is_translated: z
      .boolean()
      .meta({ description: 'is_translated of the listing' })
      .exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    leasing_options: z
      .array(ListingLeaseSchema)
      .meta({ description: 'Array of all finance offers for this listing' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the car' })
      .exactOptional(),
    model_code: z.string().meta({ description: 'model_code of the listing' }).exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the car' }).exactOptional(),
    num_owners: z.string().meta({ description: 'Number of owners' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the car' }).exactOptional(),
    price_change_percent: z
      .number()
      .meta({
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      })
      .exactOptional(),
    ref_miles: z
      .string()
      .meta({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      })
      .exactOptional(),
    ref_miles_dt: z
      .int()
      .meta({
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    ref_price: z
      .string()
      .meta({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      })
      .exactOptional(),
    ref_price_dt: z
      .int()
      .meta({
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      })
      .exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the car' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of car in dealers inventory' })
      .exactOptional(),
    title_type: z.string().meta({ description: 'title_type of the listing' }).exactOptional(),
    uvc_id: z.string().meta({ description: 'UVC ID of the car' }).exactOptional(),
    vdp_url: z
      .string()
      .meta({ description: 'Vehicle Details Page url of the specific car' })
      .exactOptional(),
    vehicle_registration_mark: z
      .string()
      .meta({ description: ' Vehicle Registration Mark of the car' })
      .exactOptional(),
  })
  .meta({ description: 'Minimal set of attributes describing a listing' })

export type UKBaseListing = z.infer<typeof UKBaseListingSchema>

export const UKCarSearchFacetsSchema = z.object({
  base_exterior_color: z.array(FacetItemSchema).exactOptional(),
  base_interior_color: z.array(FacetItemSchema).exactOptional(),
  body_subtype: z.array(FacetItemSchema).exactOptional(),
  body_type: z.array(FacetItemSchema).exactOptional(),
  car_location_city: z.array(FacetItemSchema).exactOptional(),
  car_location_county: z.array(FacetItemSchema).exactOptional(),
  car_location_seller_name: z.array(FacetItemSchema).exactOptional(),
  car_location_street: z.array(FacetItemSchema).exactOptional(),
  car_location_zip: z.array(FacetItemSchema).exactOptional(),
  car_type: z.array(FacetItemSchema).exactOptional(),
  carfax_1_owner: z.array(FacetItemSchema).exactOptional(),
  carfax_clean_title: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  co2_emissions: z.array(FacetItemSchema).exactOptional(),
  cylinders: z.array(FacetItemSchema).exactOptional(),
  data_source: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  dealer_type: z.array(FacetItemSchema).exactOptional(),
  dealership_group_name: z.array(FacetItemSchema).exactOptional(),
  doors: z.array(FacetItemSchema).exactOptional(),
  drivetrain: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  engine_aspiration: z.array(FacetItemSchema).exactOptional(),
  engine_block: z.array(FacetItemSchema).exactOptional(),
  engine_size: z.array(FacetItemSchema).exactOptional(),
  exterior_color: z.array(FacetItemSchema).exactOptional(),
  fca_status: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  in_transit: z.array(FacetItemSchema).exactOptional(),
  insurance_group: z.array(FacetItemSchema).exactOptional(),
  interior_color: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  mas_code: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  num_owners: z.array(FacetItemSchema).exactOptional(),
  powertrain_type: z.array(FacetItemSchema).exactOptional(),
  seating_capacity: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  seller_type: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  trim: z.array(FacetItemSchema).exactOptional(),
  vehicle_registration_mark: z.array(FacetItemSchema).exactOptional(),
  vehicle_type: z.array(FacetItemSchema).exactOptional(),
  vrm: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
})

export type UKCarSearchFacets = z.infer<typeof UKCarSearchFacetsSchema>

export const UKRVBuildSchema = z
  .object({
    area: z.string().meta({ description: 'Area of the RV' }).exactOptional(),
    berths: z.string().meta({ description: 'berths of RV' }).exactOptional(),
    category: z.string().meta({ description: 'category of the RV' }).exactOptional(),
    chassis: z.string().meta({ description: 'chassis of RV' }).exactOptional(),
    drive_type: z.string().meta({ description: 'drive_type of RV' }).exactOptional(),
    drivetrain: z.string().meta({ description: 'Drivetrain of the RV' }).exactOptional(),
    engine: z.string().meta({ description: 'Engine of the RV' }).exactOptional(),
    engine_size: z.string().meta({ description: 'engine_size of RV' }).exactOptional(),
    exterior_length: z.string().meta({ description: 'exterior_length of RV' }).exactOptional(),
    floorplan: z.string().meta({ description: 'floorplan of RV' }).exactOptional(),
    floorplan_layout: z.string().meta({ description: 'floorplan_layout of RV' }).exactOptional(),
    fuel_type: z.string().meta({ description: 'Fuel type of the RV' }).exactOptional(),
    gvwr: z.string().meta({ description: 'Gross Vehicle Weight Ratio of RV' }).exactOptional(),
    interior_length: z.string().meta({ description: 'interior_length of RV' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of the RV' }).exactOptional(),
    make: z.string().meta({ description: 'RV Make' }).exactOptional(),
    model: z.string().meta({ description: 'RV model' }).exactOptional(),
    mtplm: z.string().meta({ description: 'mtplm of RV' }).exactOptional(),
    slideouts: z.string().meta({ description: 'Slideouts of the RV' }).exactOptional(),
    steering: z.string().meta({ description: 'steering of RV' }).exactOptional(),
    sub_category: z.string().meta({ description: 'sub_category of the RV' }).exactOptional(),
    transmission: z.string().meta({ description: 'Transmission of the RV' }).exactOptional(),
    width: z.string().meta({ description: 'width of RV' }).exactOptional(),
    year: z.int().meta({ description: 'Year of the RV' }).exactOptional(),
  })
  .meta({ description: 'Describes the RV specification' })

export type UKRVBuild = z.infer<typeof UKRVBuildSchema>

export const UKRVBaseListingSchema = z
  .object({
    availability_status: z
      .string()
      .meta({ description: 'availability_status of the listing' })
      .exactOptional(),
    build: UKRVBuildSchema.exactOptional(),
    currency_indicator: z
      .string()
      .meta({ description: 'currency_indicator of the listing' })
      .exactOptional(),
    dealer: NestDealerSchema.exactOptional(),
    dist: z
      .number()
      .meta({ description: "Distance of the RV's location from the specified user lcoation" })
      .exactOptional(),
    exterior_color: z.string().meta({ description: 'Exterior color of the RV' }).exactOptional(),
    first_seen_at: z
      .int()
      .meta({ description: 'Listing first seen at first scraped timestamp' })
      .exactOptional(),
    first_seen_at_date: z
      .string()
      .meta({ description: 'Listing first seen at first scraped date' })
      .exactOptional(),
    heading: z
      .string()
      .meta({ description: 'Listing title as displayed on the source website' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      })
      .exactOptional(),
    interior_color: z.string().meta({ description: 'Interior color of the RV' }).exactOptional(),
    inventory_type: z.string().meta({ description: 'Inventory type of RV' }).exactOptional(),
    last_seen_at: z
      .int()
      .meta({ description: 'Listing last seen at (most recent) timestamp' })
      .exactOptional(),
    last_seen_at_date: z
      .string()
      .meta({ description: 'Listing last seen at (most recent) date' })
      .exactOptional(),
    media: ListingNestMediaSchema.exactOptional(),
    miles: z
      .int()
      .meta({ description: 'Odometer reading / reported miles usage for the RV' })
      .exactOptional(),
    miles_indicator: z
      .string()
      .meta({ description: 'miles_indicator of the listing' })
      .exactOptional(),
    mot_expires: z.string().meta({ description: 'mot_expires of the listing' }).exactOptional(),
    motorhome_build: z
      .string()
      .meta({ description: 'motorhome_build of the listing' })
      .exactOptional(),
    msrp: z.int().meta({ description: 'MSRP for the RV' }).exactOptional(),
    origin: z.string().meta({ description: 'origin of the listing' }).exactOptional(),
    price: z.int().meta({ description: 'Asking price for the RV' }).exactOptional(),
    scraped_at: z
      .number()
      .meta({ description: 'Listing last seen at date timestamp' })
      .exactOptional(),
    scraped_at_date: z.string().meta({ description: 'Listing last seen at date' }).exactOptional(),
    seller_type: z.string().meta({ description: 'Seller type for the RV' }).exactOptional(),
    source: z.string().meta({ description: 'Source domain of the listing' }).exactOptional(),
    stock_no: z
      .string()
      .meta({ description: 'Stock number of RV in dealers inventory' })
      .exactOptional(),
    vdp_url: z
      .string()
      .meta({ description: 'Details Page url of the specific RV' })
      .exactOptional(),
    vin: z.string().meta({ description: 'VIN for the RV' }).exactOptional(),
  })
  .meta({ description: 'Base RV listing' })

export type UKRVBaseListing = z.infer<typeof UKRVBaseListingSchema>

export const UKRVSearchFacetsSchema = z.object({
  berths: z.array(FacetItemSchema).exactOptional(),
  category: z.array(FacetItemSchema).exactOptional(),
  chassis: z.array(FacetItemSchema).exactOptional(),
  city: z.array(FacetItemSchema).exactOptional(),
  dealer_id: z.array(FacetItemSchema).exactOptional(),
  drive_type: z.array(FacetItemSchema).exactOptional(),
  drivetrain: z.array(FacetItemSchema).exactOptional(),
  engine: z.array(FacetItemSchema).exactOptional(),
  exterior_color: z.array(FacetItemSchema).exactOptional(),
  fuel_type: z.array(FacetItemSchema).exactOptional(),
  interior_color: z.array(FacetItemSchema).exactOptional(),
  inventory_type: z.array(FacetItemSchema).exactOptional(),
  make: z.array(FacetItemSchema).exactOptional(),
  model: z.array(FacetItemSchema).exactOptional(),
  postal_code: z.array(FacetItemSchema).exactOptional(),
  seller_name: z.array(FacetItemSchema).exactOptional(),
  source: z.array(FacetItemSchema).exactOptional(),
  state: z.array(FacetItemSchema).exactOptional(),
  steering: z.array(FacetItemSchema).exactOptional(),
  sub_category: z.array(FacetItemSchema).exactOptional(),
  transmission: z.array(FacetItemSchema).exactOptional(),
  year: z.array(FacetItemSchema).exactOptional(),
  zip: z.array(FacetItemSchema).exactOptional(),
})

export type UKRVSearchFacets = z.infer<typeof UKRVSearchFacetsSchema>

export const UKRVSearchRangeFacetsSchema = z.object({
  exterior_length: z.object({}).exactOptional(),
  interior_length: z.object({}).exactOptional(),
  miles: z.object({}).exactOptional(),
  price: z.object({}).exactOptional(),
  width: z.object({}).exactOptional(),
})

export type UKRVSearchRangeFacets = z.infer<typeof UKRVSearchRangeFacetsSchema>

export const UKRVSearchResponseSchema = z
  .object({
    facets: z.object({}).exactOptional(),
    listings: z.array(UKRVBaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: z.object({}).exactOptional(),
    stats: z.object({}).exactOptional(),
  })
  .meta({ description: 'RV search query response' })

export type UKRVSearchResponse = z.infer<typeof UKRVSearchResponseSchema>

export const UKSearchResponseSchema = z
  .object({
    facets: UKCarSearchFacetsSchema.exactOptional(),
    listings: z.array(UKBaseListingSchema).exactOptional(),
    num_found: z.int().meta({ description: 'The number of listings found' }).exactOptional(),
    range_facets: CarSearchRangeFacetsSchema.exactOptional(),
    stats: CarSearchStatsSchema.exactOptional(),
  })
  .meta({ description: 'Search query response' })

export type UKSearchResponse = z.infer<typeof UKSearchResponseSchema>

export const VinReportSchema = z.object({
  icon: z.string().meta({ description: 'icon url' }).exactOptional(),
  some_text: z.string().meta({ description: 'Some descriptional text' }).exactOptional(),
})

export type VinReport = z.infer<typeof VinReportSchema>

export const ActiveInventoryDateRangeParamsSchema = z.string()
export const ApiKeyParamsSchema = z.string()
export const AppendApiKeyParamsSchema = z.stringbool().default(true)
export const BaseExteriorColorParamsSchema = z.string()
export const BaseInteriorColorParamsSchema = z.string()
export const BodySubtypeParamsSchema = z.string()
export const BodyTypeParamsSchema = z.string()
export const BoostParamsSchema = z
  .stringbool()
  .pipe(z.union([z.literal(true), z.literal(false)]))
  .default(true)
export const CarCarTypeParamsSchema = z.enum(['new', 'used', 'certified'])
export const CarCountryParamsSchema = z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US')
export const CarDealerIdParamsSchema = z.string()
export const CarDedupParamsSchema = z.stringbool()
export const CarIncludeFinanceParamsSchema = z.stringbool()
export const CarIncludeLeaseParamsSchema = z.stringbool()
export const CarLocationCityParamsSchema = z.string()
export const CarLocationCountyParamsSchema = z.string()
export const CarLocationLatitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const CarLocationLongitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const CarLocationSellerNameParamsSchema = z.string()
export const CarLocationStreetParamsSchema = z.string()
export const CarLocationZipParamsSchema = z.string()
export const CarNodedupParamsSchema = z.stringbool()
export const CarPlotParamsSchema = z.stringbool()
export const CarSellerTypeParamsSchema = z.string().default('dealer')
export const CarSourceParamsSchema = z.string()
export const CarTaxonomyVinsParamsSchema = z.string()
export const CarTypeParamsSchema = z.enum(['new', 'used'])
export const CarUkCountryParamsSchema = z
  .enum(['uk', 'england', 'scotland', 'northan ireland', 'wales'])
  .default('uk')
export const CarVinsParamsSchema = z.string()
export const Carfax1OwnerParamsSchema = z.enum(['true', 'false'])
export const CarfaxCleanTitleParamsSchema = z.enum(['true', 'false'])
export const CityParamsSchema = z.string()
export const CityMpgRangeParamsSchema = z.string()
export const ClientFiltersParamsSchema = z
  .stringbool()
  .pipe(z.union([z.literal(true), z.literal(false)]))
  .default(true)
export const ColorParamsSchema = z.string()
export const CountryParamsSchema = z.enum(['US', 'CA', 'us', 'ca']).default('US')
export const CountyParamsSchema = z.string()
export const CylindersParamsSchema = z.string()
export const DealerIdParamsSchema = z.string()
export const DealerNameParamsSchema = z.string()
export const DealerTypeParamsSchema = z.enum(['franchise', 'independent'])
export const DealershipGroupNameParamsSchema = z.string()
export const Dom180RangeParamsSchema = z.string()
export const DomActiveRangeParamsSchema = z.string()
export const DomRangeParamsSchema = z.string()
export const DoorsParamsSchema = z.string()
export const DrivetrainParamsSchema = z.string()
export const EngineParamsSchema = z.string()
export const EngineAspirationParamsSchema = z.string()
export const EngineBlockParamsSchema = z.string()
export const EngineSizeParamsSchema = z.string()
export const EngineSizeRangeParamsSchema = z.string()
export const ExcludeCertifiedParamsSchema = z.stringbool()
export const ExcludeDealerIdsParamsSchema = z.string()
export const ExcludeDealerListingsParamsSchema = z.stringbool()
export const ExcludeSourcesParamsSchema = z.string()
export const ExcludeWriteOffCategoryParamsSchema = z.string()
export const ExpiredParamsSchema = z.enum(['true', 'false'])
export const ExteriorColorParamsSchema = z.string()
export const FacetMinCountParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(1)
export const FacetSortParamsSchema = z.enum(['count', 'index']).default('count')
export const FacetsParamsSchema = z.string()
export const FcaStatusParamsSchema = z.string()
export const FinanceDownPaymentParamsSchema = z.string()
export const FinanceDownPaymentPerParamsSchema = z.string()
export const FinanceEmpParamsSchema = z.string()
export const FinanceLoanAprParamsSchema = z.string()
export const FinanceLoanTermParamsSchema = z.string()
export const FirstSeenAtMcDaysParamsSchema = z.string()
export const FirstSeenAtMcRangeParamsSchema = z.string()
export const FirstSeenAtSourceDaysParamsSchema = z.string()
export const FirstSeenAtSourceRangeParamsSchema = z.string()
export const FirstSeenDaysParamsSchema = z.string()
export const FirstSeenRangeParamsSchema = z.string()
export const FreshWaterCapacityParamsSchema = z.string()
export const FuelTypeParamsSchema = z.string()
export const GvwrParamsSchema = z.string()
export const HighValueFeaturesParamsSchema = z.string()
export const HighwayMpgRangeParamsSchema = z.string()
export const IdParamsSchema = z.string()
export const InTransitParamsSchema = z.enum(['true', 'false'])
export const IncludeNonVinListingsParamsSchema = z.stringbool().default(false)
export const IncludeRelevantLinksParamsSchema = z.stringbool().default(false)
export const InpathFullVinParamsSchema = z.string().min(10)
export const InpathVrmParamsSchema = z.string()
export const InsuranceGroupParamsSchema = z.string()
export const InteriorColorParamsSchema = z.string()
export const InventoryCountRangeParamsSchema = z.string()
export const InventoryTypeParamsSchema = z.enum(['used', 'new'])
export const InventoryUrlParamsSchema = z.string()
export const LastSeenDaysParamsSchema = z.string()
export const LastSeenRangeParamsSchema = z.string()
export const LatitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const LeaseDownPaymentParamsSchema = z.string()
export const LeaseEmpParamsSchema = z.string()
export const LeaseTermParamsSchema = z.string()
export const ListingCountRangeParamsSchema = z.string()
export const LongitudeParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const MakeParamsSchema = z.string()
export const MatchParamsSchema = z.string()
export const MilesRangeParamsSchema = z.string()
export const MinPhotoLinksParamsSchema = z.string()
export const MinPhotoLinksCachedParamsSchema = z.string()
export const MmParamsSchema = z.string()
export const ModelParamsSchema = z.string()
export const ModelOParamsSchema = z.string()
export const MsaCodeParamsSchema = z.string()
export const MsrpRangeParamsSchema = z.string()
export const NhtsaRecallNumberParamsSchema = z.string()
export const NonDefaultCountryParamsSchema = z.enum([
  'US',
  'CA',
  'us',
  'ca',
  'uk',
  'england',
  'scotland',
  'northan ireland',
  'wales',
])
export const NumOwnersParamsSchema = z.string()
export const NumberOfAwningsParamsSchema = z.string()
export const OwnedParamsSchema = z.stringbool()
export const PhotoLinksParamsSchema = z.stringbool()
export const PhotoLinksCachedParamsSchema = z.stringbool()
export const PostalCodeParamsSchema = z.string()
export const PowertrainTypeParamsSchema = z.string()
export const PriceChangeParamsSchema = z.enum(['positive', 'negative'])
export const PriceChangeRangeParamsSchema = z.string()
export const PriceRangeParamsSchema = z.string()
export const RadiusParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(0).max(7000),
)
export const RangeFacetsParamsSchema = z.string()
export const RankMilesRangeParamsSchema = z.string().default('1-')
export const RankPriceRangeParamsSchema = z.string().default('1-')
export const RowsParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0),
  )
  .default(10)
export const SearchTextParamsSchema = z.string()
export const SeatingCapacityParamsSchema = z.string()
export const SleepsParamsSchema = z.string()
export const SortByParamsSchema = z.string()
export const SortOrderParamsSchema = z.enum(['asc', 'desc', 'ASC', 'DESC'])
export const SourceParamsSchema = z.string()
export const StartParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0),
  )
  .default(0)
export const StateParamsSchema = z.string()
export const StatsParamsSchema = z.string()
export const StockNoParamsSchema = z.string()
export const TransmissionParamsSchema = z.string()
export const TrimParamsSchema = z.string()
export const TrimOParamsSchema = z.string()
export const TrimRParamsSchema = z.string()
export const UkCityMpgRangeParamsSchema = z.string()
export const UkCombinedMpgRangeParamsSchema = z.string()
export const UkHighwayMpgRangeParamsSchema = z.string()
export const UvcIdParamsSchema = z.string()
export const VariantParamsSchema = z.string()
export const VehicleTypeParamsSchema = z.string()
export const VinParamsSchema = z.string()
export const VrmParamsSchema = z.string()
export const WriteOffCategoryParamsSchema = z.string()
export const YearParamsSchema = z.string().min(4)
export const YearRangeParamsSchema = z.string()
export const YmmParamsSchema = z.string()
export const YmmtParamsSchema = z.string()
export const ZipParamsSchema = z.string()

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: CarRankRequestSchema } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}

export const getCarDealerInventoryActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    source: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    mm: z.string().exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealership_group_name: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    powertrain_type: z.string().exactOptional(),
    min_photo_links: z.string().exactOptional(),
    min_photo_links_cached: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getCarRecallVinHandler = defineHandler({
  param: z.object({ vin: z.string().min(10) }),
  query: z.object({
    api_key: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getClientConfigureGetHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
})

export const postClientConfigureSetHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
  form: z.object({ csvfile: z.file().meta({ description: 'csv file with filters' }) }),
})

export const getCrmCheckCarVinHandler = defineHandler({
  param: z.object({ vin: z.string().min(10) }),
  query: z.object({ api_key: z.string().exactOptional(), sale_date: z.string().min(8) }),
  response: CRMResponseSchema,
})

export const getDealerCarUkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
  }),
  response: DealerSchema,
})

export const getDealerCarIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
  }),
  response: DealerSchema,
})

export const getDealerHeavyEquipmentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
  }),
  response: DealerSchema,
})

export const getDealerMotorcycleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
  }),
  response: DealerSchema,
})

export const getDealerRvIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
  }),
  response: DealerSchema,
})

export const getDealersCarHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    country: z
      .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    listing_count_range: z.string().exactOptional(),
    inventory_url: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
  }),
  response: DealersResponseSchema,
})

export const getDealersCarUkHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    country: z
      .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    city: z.string().exactOptional(),
    county: z.string().exactOptional(),
    listing_count_range: z.string().exactOptional(),
    inventory_url: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
  }),
  response: DealersResponseSchema,
})

export const getDealersHeavyEquipmentHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    country: z
      .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    listing_count_range: z.string().exactOptional(),
    inventory_url: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
  }),
  response: DealersResponseSchema,
})

export const getDealersMotorcycleHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    country: z
      .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    listing_count_range: z.string().exactOptional(),
    inventory_url: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
  }),
  response: DealersResponseSchema,
})

export const getDealersRvHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    country: z
      .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    listing_count_range: z.string().exactOptional(),
    inventory_url: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    provider: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
  }),
  response: DealersResponseSchema,
})

export const getDecodeCarEpiVinSpecsHandler = defineHandler({
  param: z.object({ vin: z.string().min(10) }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: BuildSchema,
})

export const getDecodeCarNeovinVinSpecsHandler = defineHandler({
  param: z.object({ vin: z.string().min(10) }),
  query: z.object({
    api_key: z.string().exactOptional(),
    include_generic: z.stringbool().default(false).exactOptional(),
    force_decode: z.stringbool().default(false).exactOptional(),
  }),
  response: NeoVINSchema,
})

export const getDecodeCarVinSpecsHandler = defineHandler({
  param: z.object({ vin: z.string().min(17) }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: BuildSchema,
})

export const getHistoryCarUkVrmHandler = defineHandler({
  param: z.object({ vrm: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    include_duplicates: z.stringbool().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
  }),
  response: z.array(HistoricalListingSchema),
})

export const getHistoryCarVinHandler = defineHandler({
  param: z.object({ vin: z.string().min(10) }),
  query: z.object({
    api_key: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    include_duplicates: z.stringbool().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
  }),
  response: z.array(HistoricalListingSchema),
})

export const getImageCacheCarListingIDImageIDHandler = defineHandler({
  param: z.object({ listingID: z.string(), imageID: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: CacheImageResponseSchema,
})

export const getListingCarAuctionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
  }),
  response: ListingSchema,
})

export const getListingCarAuctionIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingCarAuctionIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingMediaSchema,
})

export const getListingCarFsboIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
  }),
  response: ListingSchema,
})

export const getListingCarFsboIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingCarFsboIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingMediaSchema,
})

export const getListingCarUkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingSchema,
})

export const getListingCarUkIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingCarUkIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingMediaSchema,
})

export const getListingCarIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
  }),
  response: ListingSchema,
})

export const getListingCarIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingCarIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  response: ListingMediaSchema,
})

export const getListingHeavyEquipmentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: HeavyEquipmentsListingSchema,
})

export const getListingHeavyEquipmentIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingHeavyEquipmentIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingMediaSchema,
})

export const getListingMotorcycleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: MotorcycleListingSchema,
})

export const getListingMotorcycleIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingMotorcycleIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingMediaSchema,
})

export const getListingRvUkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: RVListingSchema,
})

export const getListingRvUkIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingRvUkIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingMediaSchema,
})

export const getListingRvIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: RVListingSchema,
})

export const getListingRvIdExtraHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingExtraAttributesSchema,
})

export const getListingRvIdMediaHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional() }),
  response: ListingMediaSchema,
})

export const getMdsCarHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    vin: z.string().min(10).exactOptional(),
    exact: z.stringbool().default(false).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    debug: z.stringbool().default(false).exactOptional(),
    include_sold: z.stringbool().default(false).exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    source: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    dealership_group_name: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    engine_size_range: z.string().exactOptional(),
  }),
  response: MdsSchema,
})

export const getPopularCarsHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city_state: z.string().exactOptional(),
    car_type: z.enum(['new', 'used']),
    country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
  }),
  response: PopularCarsSchema,
})

export const getPredictCarPriceHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    car_type: z.enum(['used', 'new']),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    is_certified: z.stringbool().exactOptional(),
    carfax_1_owner: z.stringbool().exactOptional(),
    carfax_clean_title: z.stringbool().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
    drivetrain: z.enum(['4WD', 'AWD', 'FWD', 'RWD']).exactOptional(),
    engine_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    engine_block: z.enum(['I', 'V', 'H']).exactOptional(),
    cylinders: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    doors: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    highway_mpg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    city_mpg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    miles: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    country: z.enum(['us', 'ca']).default('us').exactOptional(),
  }),
  response: PricePredictionSchema,
})

export const getPredictCarUkFmvHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    vrm: z.string().exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    variant: z.string().exactOptional(),
    miles: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    postal_code: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: FareValueSchema,
})

export const getPredictCarUkPriceHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    vrm: z.string().exactOptional(),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
    drivetrain: z.string().exactOptional(),
    engine_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cylinders: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    doors: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fuel_type: z.string().exactOptional(),
    highway_mpg: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    city_mpg: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    combined_mpg: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    miles: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
  }),
  response: PricePredictionSchema,
})

export const getSalesCarHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    car_type: z.enum(['new', 'used']).default('used').exactOptional(),
    make: z.string().exactOptional(),
    mm: z.string().exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    taxonomy_vin: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city_state: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
  }),
  response: SalesSchema,
})

export const getSearchCarActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    mm: z.string().exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    powertrain_type: z.string().exactOptional(),
    price_change: z.enum(['positive', 'negative']).exactOptional(),
    price_change_range: z.string().exactOptional(),
    active_inventory_date_range: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    high_value_features: z.string().exactOptional(),
    min_photo_links: z.string().exactOptional(),
    min_photo_links_cached: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const postSearchCarActiveRankHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().default('1-').exactOptional(),
    price_range: z.string().default('1-').exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  json: CarRankRequestSchema,
  response: CarRankResponseSchema,
})

export const postSearchCarActiveRankListingsHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
  }),
  json: CarRankRequestSchema,
  response: CarRankResponseSchema,
})

export const getSearchCarAuctionActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    mm: z.string().exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    title_type: z.enum(['clean', 'salvage']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    min_photo_links: z.string().exactOptional(),
    min_photo_links_cached: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarAutoCompleteHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.enum([
      'ymm',
      'mm',
      'make',
      'model',
      'trim',
      'body_type',
      'body_subtype',
      'vehicle_type',
      'transmission',
      'drivetrain',
      'fuel_type',
      'exterior_color',
      'interior_color',
      'engine',
      'engine_size',
      'engine_block',
      'state',
      'city',
    ]),
    input: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
    car_type: z.enum(['new', 'used']).exactOptional(),
    include_non_vin_listings: z.enum(['true', 'false']).default('false').exactOptional(),
    ignore_case: z.stringbool().default(true).exactOptional(),
    term_counts: z.stringbool().default(false).exactOptional(),
    sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
    seller_type: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    facet_min_count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchCarFsboActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    mm: z.string().exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    exclude_dealer_listings: z.stringbool().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    min_photo_links: z.string().exactOptional(),
    min_photo_links_cached: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarIncentiveOemHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    offer_type: z.enum(['lease', 'finance', 'cash']).exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    msrp: z.string().exactOptional(),
    apr: z.string().exactOptional(),
    monthly: z.string().exactOptional(),
    monthly_per_thousand: z.string().exactOptional(),
    down_payment: z.string().exactOptional(),
    due_at_signing: z.string().exactOptional(),
    security_deposit: z.string().exactOptional(),
    disposition_fee: z.string().exactOptional(),
    acquisition_fee: z.string().exactOptional(),
    duration: z.string().exactOptional(),
    dealer_contribution: z.string().exactOptional(),
    mileage_charge: z.string().exactOptional(),
    mileage_charge_limit: z.string().exactOptional(),
    cashback_amount: z.string().exactOptional(),
    cashback_target_group: z.string().exactOptional(),
    lease_end_purchase_option: z.string().exactOptional(),
    net_capitalised_cost: z.string().exactOptional(),
    gross_capitalised_cost: z.string().exactOptional(),
    total_monthly_payment: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    search_text: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarRecentsHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    source: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z.enum(['US', 'CA', 'us', 'ca', 'all', 'ALL']).default('US').exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealership_group_name: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    sold: z.stringbool().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    expired: z.enum(['true', 'false']).exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    active_inventory_date_range: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    price_change_range: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarUkActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    postal_code: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    car_type: z.enum(['new', 'used']).exactOptional(),
    year: z.string().min(4).exactOptional(),
    year_range: z.string().exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    variant: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    msa_code: z.string().exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z
      .enum(['uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .default('uk')
      .exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    county: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    stock_no: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    co2_emissions: z.string().exactOptional(),
    insurance_group: z.string().exactOptional(),
    vehicle_registration_mark: z.string().exactOptional(),
    vehicle_registration_date_range: z.string().exactOptional(),
    num_owners: z.string().exactOptional(),
    inventory_count_range: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    cylinders: z.string().exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    write_off_category: z.string().exactOptional(),
    exclude_write_off_category: z.string().exactOptional(),
    fca_status: z.string().exactOptional(),
    seating_capacity: z.string().exactOptional(),
    vrm: z.string().exactOptional(),
    powertrain_type: z.string().exactOptional(),
    client_filters: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(true)
      .exactOptional(),
    boost: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(true)
      .exactOptional(),
    car_location_seller_name: z.string().exactOptional(),
    car_location_street: z.string().exactOptional(),
    car_location_city: z.string().exactOptional(),
    car_location_county: z.string().exactOptional(),
    car_location_zip: z.string().exactOptional(),
    car_location_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    car_location_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_change: z.enum(['positive', 'negative']).exactOptional(),
    price_change_range: z.string().exactOptional(),
    active_inventory_date_range: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    uvc_id: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    combined_mpg_range: z.string().exactOptional(),
    owned: z.stringbool().exactOptional(),
    min_photo_links: z.string().exactOptional(),
    min_photo_links_cached: z.string().exactOptional(),
  }),
  response: UKSearchResponseSchema,
})

export const getSearchCarUkRecentsHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    append_api_key: z.stringbool().default(true).exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    include_lease: z.stringbool().exactOptional(),
    include_finance: z.stringbool().exactOptional(),
    lease_term: z.string().exactOptional(),
    lease_down_payment: z.string().exactOptional(),
    lease_emp: z.string().exactOptional(),
    finance_loan_term: z.string().exactOptional(),
    finance_loan_apr: z.string().exactOptional(),
    finance_emp: z.string().exactOptional(),
    finance_down_payment: z.string().exactOptional(),
    finance_down_payment_per: z.string().exactOptional(),
    car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
    carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
    carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
    year_range: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    source: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    vins: z.string().exactOptional(),
    taxonomy_vins: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    match: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_aspiration: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    highway_mpg_range: z.string().exactOptional(),
    city_mpg_range: z.string().exactOptional(),
    combined_mpg_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    dom_range: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    first_seen_at_source_range: z.string().exactOptional(),
    first_seen_at_mc_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    first_seen_at_source_days: z.string().exactOptional(),
    first_seen_at_mc_days: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    include_non_vin_listings: z.stringbool().default(false).exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    country: z
      .enum(['uk', 'england', 'scotland', 'northan ireland', 'wales'])
      .default('uk')
      .exactOptional(),
    plot: z.stringbool().exactOptional(),
    nodedup: z.stringbool().exactOptional(),
    dedup: z.stringbool().exactOptional(),
    owned: z.stringbool().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealership_group_name: z.string().exactOptional(),
    trim_o: z.string().exactOptional(),
    trim_r: z.string().exactOptional(),
    dom_active_range: z.string().exactOptional(),
    dom_180_range: z.string().exactOptional(),
    exclude_certified: z.stringbool().exactOptional(),
    fuel_type: z.string().exactOptional(),
    dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
    photo_links: z.stringbool().exactOptional(),
    photo_links_cached: z.stringbool().exactOptional(),
    stock_no: z.string().exactOptional(),
    sold: z.stringbool().exactOptional(),
    include_relevant_links: z.stringbool().default(false).exactOptional(),
    expired: z.enum(['true', 'false']).exactOptional(),
    exclude_dealer_ids: z.string().exactOptional(),
    exclude_sources: z.string().exactOptional(),
    in_transit: z.enum(['true', 'false']).exactOptional(),
    seating_capacity: z.string().exactOptional(),
    insurance_group: z.string().exactOptional(),
    vrm: z.string().exactOptional(),
    num_owners: z.string().exactOptional(),
    variant: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    write_off_category: z.string().exactOptional(),
    fca_status: z.string().exactOptional(),
    active_inventory_date_range: z.string().exactOptional(),
    engine_size_range: z.string().exactOptional(),
    price_change_range: z.string().exactOptional(),
  }),
  response: UKSearchResponseSchema,
})

export const getSearchHeavyEquipmentActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    search_text: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    stock_no: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    category: z.string().exactOptional(),
    sub_category: z.string().exactOptional(),
    hours_used_range: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
  }),
  response: HeavyEquipmentsSearchResponseSchema,
})

export const getSearchHeavyEquipmentAutoCompleteHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.enum([
      'make',
      'model',
      'trim',
      'body_type',
      'transmission',
      'drivetrain',
      'fuel_type',
      'exterior_color',
      'interior_color',
      'engine',
      'category',
      'sub_category',
      'state',
      'city',
    ]),
    input: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    ignore_case: z.stringbool().default(true).exactOptional(),
    term_counts: z.stringbool().default(false).exactOptional(),
    sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
    seller_type: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    facet_min_count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchMotorcycleActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    search_text: z.string().exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    taxonomy_vin: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    stock_no: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    color: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
  }),
  response: MotorcycleSearchResponseSchema,
})

export const getSearchMotorcycleAutoCompleteHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.enum([
      'make',
      'model',
      'trim',
      'body_type',
      'vehicle_type',
      'transmission',
      'drivetrain',
      'fuel_type',
      'color',
      'engine',
      'state',
      'city',
    ]),
    input: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    ignore_case: z.stringbool().default(true).exactOptional(),
    term_counts: z.stringbool().default(false).exactOptional(),
    sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
    seller_type: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    facet_min_count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchRvActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    year_range: z.string().exactOptional(),
    search_text: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    model_o: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    stock_no: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    class: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    msa_code: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    slideouts: z.string().exactOptional(),
    length_range: z.string().exactOptional(),
    length: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    seating_capacity: z.string().exactOptional(),
    fresh_water_capacity: z.string().exactOptional(),
    sleeps: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    number_of_awnings: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    gvwr: z.string().exactOptional(),
  }),
  response: RVSearchResponseSchema,
})

export const getSearchRvAutoCompleteHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.enum([
      'make',
      'model',
      'trim',
      'class',
      'transmission',
      'fuel_type',
      'exterior_color',
      'interior_color',
      'engine',
      'state',
      'city',
    ]),
    input: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    color: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    ignore_case: z.stringbool().default(true).exactOptional(),
    term_counts: z.stringbool().default(false).exactOptional(),
    sort_by: z.enum(['index', 'count']).default('index').exactOptional(),
    seller_type: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    facet_min_count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchRvUkActiveHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    price_range: z.string().exactOptional(),
    miles_range: z.string().exactOptional(),
    msrp_range: z.string().exactOptional(),
    year_range: z.string().exactOptional(),
    search_text: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(7000),
      )
      .exactOptional(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    source: z.string().exactOptional(),
    dealer_name: z.string().exactOptional(),
    dealer_id: z.string().exactOptional(),
    exterior_color: z.string().exactOptional(),
    interior_color: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    category: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city: z.string().exactOptional(),
    county: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    facets: z.string().exactOptional(),
    range_facets: z.string().exactOptional(),
    facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
    stats: z.string().exactOptional(),
    last_seen_range: z.string().exactOptional(),
    first_seen_range: z.string().exactOptional(),
    last_seen_days: z.string().exactOptional(),
    first_seen_days: z.string().exactOptional(),
    base_exterior_color: z.string().exactOptional(),
    base_interior_color: z.string().exactOptional(),
    seating_capacity: z.string().exactOptional(),
    cylinders: z.string().exactOptional(),
    doors: z.string().exactOptional(),
    mtplm: z.string().exactOptional(),
    sub_category: z.string().exactOptional(),
    availability_status: z.string().exactOptional(),
    berths: z.string().exactOptional(),
    inventory_type: z.enum(['used', 'new']).exactOptional(),
    width_range: z.string().exactOptional(),
    exterior_length_range: z.string().exactOptional(),
    interior_length_range: z.string().exactOptional(),
    drive_type: z.string().exactOptional(),
    steering: z.string().exactOptional(),
    chassis: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
  }),
  response: UKRVSearchResponseSchema,
})

export const getSpecsCarAutoCompleteHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.enum([
      'make',
      'model',
      'trim',
      'body_type',
      'body_subtype',
      'vehicle_type',
      'transmission',
      'drivetrain',
      'fuel_type',
      'engine',
      'engine_size',
      'engine_block',
    ]),
    input: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
    ignore_case: z.stringbool().default(true).exactOptional(),
    facet_min_count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SpecsAutoCompleteResponseSchema,
})

export const getSpecsCarTermsHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    field: z.string(),
    year: z.string().min(4).exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    trim: z.string().exactOptional(),
    body_type: z.string().exactOptional(),
    body_subtype: z.string().exactOptional(),
    vehicle_type: z.string().exactOptional(),
    transmission: z.string().exactOptional(),
    drivetrain: z.string().exactOptional(),
    fuel_type: z.string().exactOptional(),
    engine: z.string().exactOptional(),
    engine_size: z.string().exactOptional(),
    engine_block: z.string().exactOptional(),
  }),
  response: SpecsAutoCompleteResponseSchema,
})

export const getStatsCarHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    country: z.enum(['us', 'ca']).default('us').exactOptional(),
    car_type: z.enum(['new', 'used']).default('used').exactOptional(),
    ymm: z.string().exactOptional(),
    ymmt: z.string().exactOptional(),
    taxonomy_vin: z.string().exactOptional(),
    vin: z.string().exactOptional(),
    state: z.string().exactOptional(),
    city_state: z.string().exactOptional(),
  }),
  response: DailyStatsSchema,
})
