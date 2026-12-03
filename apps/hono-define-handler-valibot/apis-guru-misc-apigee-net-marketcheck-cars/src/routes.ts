import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AveragesSchema = v.partial(
  v.object({
    age: v.pipe(v.number(), v.description('Average age of the car')),
    dom: v.pipe(
      v.number(),
      v.description(
        'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
      ),
    ),
    miles: v.pipe(v.number(), v.description('Mean miles value for the car')),
    msrp: v.pipe(v.number(), v.description('Mean msrp value for the car')),
    price: v.pipe(v.number(), v.description('Mean price value for the car')),
    units: v.pipe(v.number(), v.description('No of units for this car on the market')),
  }),
)

export type Averages = v.InferOutput<typeof AveragesSchema>

export const BuildSchema = v.pipe(
  v.partial(
    v.object({
      antibrake_sys: v.pipe(v.string(), v.description('Antibrake system of the car')),
      body_subtype: v.pipe(v.string(), v.description('Body subtype of the car')),
      body_type: v.pipe(v.string(), v.description('Body type of the car')),
      city_miles: v.pipe(v.string(), v.description('City miles of the car')),
      city_mpg: v.pipe(v.pipe(v.number(), v.integer()), v.description('City Mileage in MPG')),
      cylinders: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('No of cylinders of the car'),
      ),
      doors: v.pipe(v.pipe(v.number(), v.integer()), v.description('No of doors of the car')),
      drivetrain: v.pipe(v.string(), v.description('Drivetrain of the car')),
      engine: v.pipe(v.string(), v.description('Engine of the car')),
      engine_aspiration: v.pipe(v.string(), v.description('Engine aspiration of the car')),
      engine_block: v.pipe(v.string(), v.description('Engine block of the car')),
      engine_measure: v.pipe(v.string(), v.description('Engine block of the car')),
      engine_size: v.pipe(v.number(), v.description('Engine size of the car')),
      fuel_type: v.pipe(v.string(), v.description('Fuel type of the car')),
      highway_miles: v.pipe(v.string(), v.description('Highway miles of the car')),
      highway_mpg: v.pipe(v.pipe(v.number(), v.integer()), v.description('Highway Mileage in MPG')),
      made_in: v.pipe(v.string(), v.description('Made in of the car')),
      make: v.pipe(v.string(), v.description('Car Make')),
      model: v.pipe(v.string(), v.description('Car model')),
      opt_seating: v.pipe(v.string(), v.description('opt seating of the car')),
      overall_height: v.pipe(v.string(), v.description('Overall height of the car')),
      overall_length: v.pipe(v.string(), v.description('Overall length of the car')),
      overall_width: v.pipe(v.string(), v.description('Overall width of the car')),
      powertrain_type: v.pipe(v.string(), v.description('powertrain_type of the car')),
      short_trim: v.pipe(v.string(), v.description('Short trim of the car')),
      std_seating: v.pipe(v.string(), v.description('Std seating of the car')),
      steering_type: v.pipe(v.string(), v.description('Steering type of the car')),
      tank_size: v.pipe(v.string(), v.description('Tank size of the car')),
      transmission: v.pipe(v.string(), v.description('Transmission of the car')),
      trim: v.pipe(v.string(), v.description('Trim of the car')),
      trim_r: v.pipe(v.string(), v.description('Trim_r of the car')),
      vehicle_type: v.pipe(v.string(), v.description('Vehicle type of the car')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of the Car')),
    }),
  ),
  v.description('Describes the Car specification'),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const NestDealerSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('City of the dealer')),
    country: v.pipe(v.string(), v.description('country of the dealer')),
    county: v.pipe(v.string(), v.description('county of the dealer')),
    dealer_type: v.pipe(v.string(), v.description('Type of dealer (franchise/independent)')),
    dealership_group_name: v.pipe(v.string(), v.description('dealership_group_name of dealer')),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique id associated with the dealer in the Marketcheck database'),
    ),
    latitude: v.pipe(v.string(), v.description('Latutide for the dealer location')),
    longitude: v.pipe(v.string(), v.description('Longitude for the dealer location')),
    msa_code: v.pipe(v.string(), v.description('msa_code of the dealer')),
    name: v.pipe(v.string(), v.description('Name of the dealer')),
    phone: v.pipe(v.string(), v.description('Contact no of the dealer')),
    seller_email: v.pipe(v.string(), v.description('Contact email of the dealer')),
    state: v.pipe(v.string(), v.description('State of the dealer')),
    street: v.pipe(v.string(), v.description('Street of the dealer')),
    website: v.pipe(v.string(), v.description('Website of the dealer')),
    zip: v.pipe(v.string(), v.description('Zip of the dealer')),
  }),
)

export type NestDealer = v.InferOutput<typeof NestDealerSchema>

export const ListingFinanceSchema = v.partial(
  v.object({
    down_payment: v.pipe(v.number(), v.description('Down payment for this finance offer')),
    down_payment_percentage: v.pipe(
      v.number(),
      v.description('down payment percentage for this finance offer'),
    ),
    estimated_monthly_payment: v.pipe(
      v.number(),
      v.description('estimated monthly payment for this finance offer'),
    ),
    loan_apr: v.pipe(v.number(), v.description('Loan APR for this finance offer')),
    loan_term: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Loan term for this finance offer'),
    ),
  }),
)

export type ListingFinance = v.InferOutput<typeof ListingFinanceSchema>

export const ListingLeaseSchema = v.partial(
  v.object({
    down_payment: v.pipe(v.number(), v.description('Down payment for this lease offer')),
    estimated_monthly_payment: v.pipe(
      v.number(),
      v.description('estimated monthly payment for this lease offer'),
    ),
    lease_term: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Lease term for this lease offer'),
    ),
  }),
)

export type ListingLease = v.InferOutput<typeof ListingLeaseSchema>

export const ListingNestMediaSchema = v.partial(
  v.object({
    photo_links: v.pipe(v.array(v.string()), v.description('A list of photo urls for the car')),
    photo_links_cached: v.pipe(
      v.array(v.string()),
      v.description('A list of cached photo urls for the car'),
    ),
  }),
)

export type ListingNestMedia = v.InferOutput<typeof ListingNestMediaSchema>

export const BaseListingSchema = v.pipe(
  v.partial(
    v.object({
      base_ext_color: v.pipe(v.string(), v.description('Base exterior color of the car')),
      base_int_color: v.pipe(v.string(), v.description('Base interior color of the car')),
      build: BuildSchema,
      carfax_1_owner: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_1_owner'),
      ),
      carfax_clean_title: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_clean_title'),
      ),
      data_source: v.pipe(v.string(), v.description('Data source of the listing')),
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the car's location from the specified user lcoation"),
      ),
      dom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
        ),
      ),
      dom_180: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
        ),
      ),
      dom_active: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
        ),
      ),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the car')),
      financing_options: v.pipe(
        v.array(ListingFinanceSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      in_transit: v.pipe(v.boolean(), v.description('in_transit of the listing')),
      interior_color: v.pipe(v.string(), v.description('Interior color of the car')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of car')),
      is_certified: v.pipe(v.pipe(v.number(), v.integer()), v.description('Certified car')),
      is_translated: v.pipe(v.boolean(), v.description('is_translated of the listing')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      leasing_options: v.pipe(
        v.array(ListingLeaseSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the car'),
      ),
      model_code: v.pipe(v.string(), v.description('model_code of the listing')),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the car')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the car')),
      price_change_percent: v.pipe(
        v.number(),
        v.description(
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
        ),
      ),
      ref_miles: v.pipe(
        v.string(),
        v.description(
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
        ),
      ),
      ref_miles_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
        ),
      ),
      ref_price: v.pipe(
        v.string(),
        v.description(
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
        ),
      ),
      ref_price_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last price was reported online. This is earlier to last_seen_date',
        ),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the car')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of car in dealers inventory')),
      title_type: v.pipe(v.string(), v.description('title_type of the listing')),
      vdp_url: v.pipe(v.string(), v.description('Vehicle Details Page url of the specific car')),
      vin: v.pipe(v.string(), v.description('VIN for the car')),
    }),
  ),
  v.description('Minimal set of attributes describing a listing'),
)

export type BaseListing = v.InferOutput<typeof BaseListingSchema>

export const SalesStatsSchema = v.pipe(
  v.partial(
    v.object({
      absolute_mean_deviation: v.pipe(v.number(), v.description('absolute_mean_deviation')),
      iqr: v.pipe(v.number(), v.description('iqr')),
      mean: v.pipe(v.number(), v.description('mean')),
      median: v.pipe(v.number(), v.description('median')),
      population_standard_deviation: v.pipe(
        v.number(),
        v.description('population_standard_deviation'),
      ),
      standard_deviation: v.pipe(v.number(), v.description('standard_deviation')),
      trimmed_mean: v.pipe(v.number(), v.description('trimmed_mean')),
      variance: v.pipe(v.number(), v.description('variance')),
      weighted_mean: v.pipe(v.number(), v.description('weighted_mean')),
    }),
  ),
  v.description('Sales stats response'),
)

export type SalesStats = v.InferOutput<typeof SalesStatsSchema>

export const BasePopularSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('City')),
      counts: v.pipe(v.string(), v.description('Number of sold listings of this model')),
      dom_stats: SalesStatsSchema,
      inventoryType: v.pipe(v.string(), v.description('Inventory type')),
      make: v.pipe(v.string(), v.description('Make name')),
      miles_stats: SalesStatsSchema,
      model: v.pipe(v.string(), v.description('Model name')),
      price_stats: SalesStatsSchema,
      state: v.pipe(v.string(), v.description('State')),
    }),
  ),
  v.description('Single popular car in array'),
)

export type BasePopular = v.InferOutput<typeof BasePopularSchema>

export const CRMResponseSchema = v.partial(
  v.object({
    for_sale: v.pipe(
      v.string(),
      v.description(
        'Boolean to indicate whether given vin has had listing after given date or not',
      ),
    ),
  }),
)

export type CRMResponse = v.InferOutput<typeof CRMResponseSchema>

export const CacheImageResponseSchema = v.pipe(v.file(), v.description('Cached JPEG image'))

export type CacheImageResponse = v.InferOutput<typeof CacheImageResponseSchema>

export const ListingNestExtraAttributesSchema = v.partial(
  v.object({
    dealer_added_f: v.pipe(
      v.array(v.string()),
      v.description('List of dealer added features available with the car'),
    ),
    electronics_f: v.pipe(
      v.array(v.string()),
      v.description('List of electronic features available with the car'),
    ),
    exterior_f: v.pipe(
      v.array(v.string()),
      v.description('List of exterior features available with the car'),
    ),
    features: v.pipe(v.array(v.string()), v.description('List of Features available with the car')),
    interior_f: v.pipe(
      v.array(v.string()),
      v.description('List of interior features available with the car'),
    ),
    options: v.pipe(v.array(v.string()), v.description('Installed Options of the car')),
    safety_f: v.pipe(
      v.array(v.string()),
      v.description('List of safety features available with the car'),
    ),
    seller_comments: v.pipe(v.string(), v.description('Seller comments for the car')),
    standard_f: v.pipe(
      v.array(v.string()),
      v.description('List of standard features available with the car'),
    ),
    technical_f: v.pipe(
      v.array(v.string()),
      v.description('List of technical features available with the car'),
    ),
  }),
)

export type ListingNestExtraAttributes = v.InferOutput<typeof ListingNestExtraAttributesSchema>

export const ListingSchema = v.pipe(
  v.partial(
    v.object({
      base_ext_color: v.pipe(v.string(), v.description('Base exterior color of the car')),
      base_int_color: v.pipe(v.string(), v.description('Base interior color of the car')),
      build: BuildSchema,
      carfax_1_owner: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_1_owner'),
      ),
      carfax_clean_title: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_clean_title'),
      ),
      data_source: v.pipe(v.string(), v.description('Data source of the listing')),
      dealer: NestDealerSchema,
      dom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
        ),
      ),
      dom_180: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
        ),
      ),
      dom_active: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
        ),
      ),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the car')),
      extra: ListingNestExtraAttributesSchema,
      financing_options: v.pipe(
        v.array(ListingFinanceSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      first_seen_at_mc: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped at MC timestamp'),
      ),
      first_seen_at_mc_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped at MC date'),
      ),
      first_seen_at_source: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at source relisted timestamp'),
      ),
      first_seen_at_source_date: v.pipe(
        v.string(),
        v.description('Listing first seen at source relisted date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the car')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of car')),
      is_certified: v.pipe(v.pipe(v.number(), v.integer()), v.description('Certified car')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      leasing_options: v.pipe(
        v.array(ListingLeaseSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the car'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the car')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the car')),
      price_change_percent: v.pipe(
        v.number(),
        v.description(
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
        ),
      ),
      rank: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Relative rank of the listing determined by ranking service'),
      ),
      ref_miles: v.pipe(
        v.string(),
        v.description(
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
        ),
      ),
      ref_miles_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
        ),
      ),
      ref_price: v.pipe(
        v.string(),
        v.description(
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
        ),
      ),
      ref_price_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last price was reported online. This is earlier to last_seen_date',
        ),
      ),
      score: v.pipe(
        v.number(),
        v.description(
          'Score of the ranked listing as per the ranking criteria determined by ranking service',
        ),
      ),
      scraped_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at date timestamp'),
      ),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the car')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of car in dealers inventory')),
      vdp_url: v.pipe(v.string(), v.description('Vehicle Details Page url of the specific car')),
      vehicle_registration_mark: v.pipe(
        v.string(),
        v.description(' Vehicle Registration Mark of the car'),
      ),
      vin: v.pipe(v.string(), v.description('VIN for the car')),
    }),
  ),
  v.description('Represents a full list of attributes available with Marketcheck for a car'),
)

export type Listing = v.InferOutput<typeof ListingSchema>

export const CarListingRankSchema = v.pipe(
  v.partial(v.object({ ranked_listing: v.object({}) })),
  v.description('Ranking query response'),
)

export type CarListingRank = v.InferOutput<typeof CarListingRankSchema>

export const CarLocationSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('City of the car')),
    county: v.pipe(v.string(), v.description('County of the car')),
    latitude: v.pipe(v.string(), v.description('Latitude component of car location')),
    longitude: v.pipe(v.string(), v.description('Longitude component of car location')),
    seller_name: v.pipe(v.string(), v.description('Seller name of the car')),
    street: v.pipe(v.string(), v.description('Street address of the car')),
    zip: v.pipe(v.string(), v.description('Zip/Postal code of the car')),
  }),
)

export type CarLocation = v.InferOutput<typeof CarLocationSchema>

export const CarRankCriteriaSchema = v.pipe(
  v.object({
    carfax_1_owner: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
      ),
    ),
    carfax_clean_title: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
      ),
    ),
    dom: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      ),
    ),
    dom_180: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      ),
    ),
    dom_active: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
      ),
    ),
    is_certified: v.pipe(
      v.optional(v.number(), 1),
      v.description('Certified car.Weight for this is ranking process between 0-1'),
    ),
    miles: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
      ),
    ),
    price: v.pipe(
      v.optional(v.number(), 0.9),
      v.description(
        'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
      ),
    ),
  }),
  v.description('Ranking query request'),
)

export type CarRankCriteria = v.InferOutput<typeof CarRankCriteriaSchema>

export const CarRankRequestSchema = v.pipe(
  v.partial(
    v.object({
      listing_ids: v.array(v.pipe(v.string(), v.description('MC active listing id'))),
      ranking_criteria: v.object({}),
    }),
  ),
  v.description('Ranking query request'),
)

export type CarRankRequest = v.InferOutput<typeof CarRankRequestSchema>

export const CarRankResponseSchema = v.pipe(
  v.partial(
    v.object({
      num_ranked: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings ranked'),
      ),
      ranked_listings: v.array(CarListingRankSchema),
    }),
  ),
  v.description('Ranking query response'),
)

export type CarRankResponse = v.InferOutput<typeof CarRankResponseSchema>

export const FacetItemSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Facet item count')),
    item: v.pipe(v.string(), v.description('Facet item')),
  }),
)

export type FacetItem = v.InferOutput<typeof FacetItemSchema>

export const CarSearchFacetsSchema = v.partial(
  v.object({
    base_exterior_color: v.array(FacetItemSchema),
    base_interior_color: v.array(FacetItemSchema),
    body_subtype: v.array(FacetItemSchema),
    body_type: v.array(FacetItemSchema),
    car_type: v.array(FacetItemSchema),
    carfax_1_owner: v.array(FacetItemSchema),
    carfax_clean_title: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    cylinders: v.array(FacetItemSchema),
    data_source: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    dealer_type: v.array(FacetItemSchema),
    doors: v.array(FacetItemSchema),
    drivetrain: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    engine_aspiration: v.array(FacetItemSchema),
    engine_block: v.array(FacetItemSchema),
    engine_size: v.array(FacetItemSchema),
    exterior_color: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    interior_color: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    seller_name_o: v.array(FacetItemSchema),
    seller_type: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    trim: v.array(FacetItemSchema),
    trim_o: v.array(FacetItemSchema),
    trim_r: v.array(FacetItemSchema),
    vehicle_type: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
  }),
)

export type CarSearchFacets = v.InferOutput<typeof CarSearchFacetsSchema>

export const RangeFacetItemSchema = v.partial(
  v.object({
    after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of listings that have field value after range end'),
    ),
    before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of listings that have field value before range start'),
    ),
    between: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of listings that have field value between range start and range end'),
    ),
    counts: v.array(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          lower_bound: v.pipe(v.number(), v.integer()),
          upper_bound: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    end: v.pipe(v.pipe(v.number(), v.integer()), v.description('The end of range')),
    gap: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The range gap applied for range faceting'),
    ),
    start: v.pipe(v.pipe(v.number(), v.integer()), v.description('The start of range')),
  }),
)

export type RangeFacetItem = v.InferOutput<typeof RangeFacetItemSchema>

export const CarSearchRangeFacetsSchema = v.partial(
  v.object({
    dom: v.object({}),
    dom_180: v.object({}),
    dom_active: v.object({}),
    finance_down_payment: v.object({}),
    finance_emp: v.object({}),
    finance_loan_apr: v.object({}),
    finance_loan_term: v.object({}),
    lease_down_payment: v.object({}),
    lease_emp: v.object({}),
    lease_term: v.object({}),
    miles: v.object({}),
    msrp: v.object({}),
    price: v.object({}),
  }),
)

export type CarSearchRangeFacets = v.InferOutput<typeof CarSearchRangeFacetsSchema>

export const StatsItemSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('count')),
    max: v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum value of the field')),
    mean: v.pipe(v.number(), v.description('Mean of the field')),
    median: v.pipe(v.number(), v.description('median of the field')),
    min: v.pipe(v.pipe(v.number(), v.integer()), v.description('Minimum value of the field')),
    missing: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('count of listings missing particular field'),
    ),
    stddev: v.pipe(v.number(), v.description('stddev of the field')),
    sum: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Summation of all values of the field'),
    ),
    sum_of_squares: v.pipe(v.number(), v.description('sum_of_squares of the field')),
  }),
)

export type StatsItem = v.InferOutput<typeof StatsItemSchema>

export const CarSearchStatsSchema = v.partial(
  v.object({
    dom: StatsItemSchema,
    dom_180: StatsItemSchema,
    dom_active: StatsItemSchema,
    finance_down_payment: StatsItemSchema,
    finance_down_payment_per: StatsItemSchema,
    finance_emp: StatsItemSchema,
    finance_loan_apr: StatsItemSchema,
    finance_loan_term: StatsItemSchema,
    lease_down_payment: StatsItemSchema,
    lease_emp: StatsItemSchema,
    lease_term: StatsItemSchema,
    miles: StatsItemSchema,
    msrp: StatsItemSchema,
    price: StatsItemSchema,
  }),
)

export type CarSearchStats = v.InferOutput<typeof CarSearchStatsSchema>

export const ClientFiltersRequestSchema = v.pipe(
  v.object({
    list: v.array(v.pipe(v.string(), v.description('List of string values for given field'))),
  }),
  v.description('A client filters request'),
)

export type ClientFiltersRequest = v.InferOutput<typeof ClientFiltersRequestSchema>

export const ComparisonPointSchema = v.partial(
  v.object({
    dealer_indicator: v.pipe(v.string(), v.description('Deal Indicator')),
    fair_deal_price: v.pipe(v.number(), v.description('Fair Deal Price')),
    similar_vehicles_count: v.pipe(v.number(), v.description('Similar Vehicles Count')),
    vin_price: v.pipe(v.number(), v.description('Price for Vin')),
  }),
)

export type ComparisonPoint = v.InferOutput<typeof ComparisonPointSchema>

export const CompetitorsCarDetailsSchema = v.partial(
  v.object({
    avg_market_value: v.pipe(v.string(), v.description('Estimated market value')),
    miles: v.pipe(v.string(), v.description('mileage of car')),
    name: v.pipe(v.string(), v.description('Current car name')),
    price: v.pipe(v.string(), v.description('price of car')),
  }),
)

export type CompetitorsCarDetails = v.InferOutput<typeof CompetitorsCarDetailsSchema>

export const CompetitorsSameCarsSchema = v.partial(
  v.object({
    avg_market_value: v.pipe(
      v.number(),
      v.description('Estimated market value of year make model combination'),
    ),
    avg_miles: v.pipe(v.number(), v.description('Mileage of year make model combination')),
    avg_price: v.pipe(v.number(), v.description('Price of year make model combination')),
    name: v.pipe(v.string(), v.description('ymm_comb_name')),
  }),
)

export type CompetitorsSameCars = v.InferOutput<typeof CompetitorsSameCarsSchema>

export const CompetitorsSimilarCarsSchema = v.partial(
  v.object({
    avg_market_value: v.pipe(
      v.number(),
      v.description('Average market value of year make model combination'),
    ),
    avg_miles: v.pipe(v.number(), v.description('Average mileage of year make model combination')),
    avg_price: v.pipe(v.number(), v.description('Average price of year make model combination')),
    name: v.pipe(v.string(), v.description('ymm_comb_name')),
  }),
)

export type CompetitorsSimilarCars = v.InferOutput<typeof CompetitorsSimilarCarsSchema>

export const CompetitorsPointSchema = v.partial(
  v.object({
    current_car: CompetitorsCarDetailsSchema,
    same_car_models: v.array(CompetitorsSameCarsSchema),
    similar_car_models: v.array(CompetitorsSimilarCarsSchema),
  }),
)

export type CompetitorsPoint = v.InferOutput<typeof CompetitorsPointSchema>

export const DailyStatsNestedJsonSchema = v.pipe(
  v.partial(
    v.object({
      interquartile_range: v.pipe(v.number(), v.description('Interquartile range')),
      mean: v.pipe(v.number(), v.description('Mean')),
      median: v.pipe(v.number(), v.description('Median')),
      population_standard_deviation: v.pipe(
        v.number(),
        v.description('population standard deviation'),
      ),
      standard_deviation: v.pipe(v.number(), v.description('Standard Deviation')),
      trimmed_mean: v.pipe(v.number(), v.description('Trimmed Mean')),
      variance: v.pipe(v.number(), v.description('variance')),
    }),
  ),
  v.description('All nested JSON of stats'),
)

export type DailyStatsNestedJson = v.InferOutput<typeof DailyStatsNestedJsonSchema>

export const DailyStatsSchema = v.partial(
  v.object({
    dom: DailyStatsNestedJsonSchema,
    miles_stats: DailyStatsNestedJsonSchema,
    price_stats: DailyStatsNestedJsonSchema,
    units_for_sale: v.pipe(
      v.number(),
      v.description('Number of units of this car for sale on the market'),
    ),
  }),
)

export type DailyStats = v.InferOutput<typeof DailyStatsSchema>

export const DealerSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('City of the dealer')),
    country: v.pipe(v.string(), v.description('country of the dealer')),
    data_source: v.pipe(v.string(), v.description('Datasource of the dealer')),
    dealer_type: v.pipe(v.string(), v.description('Type of dealer (franchise/independent)')),
    dealership_group_name: v.pipe(v.string(), v.description('Dealership group name of dealer')),
    distance: v.pipe(v.number(), v.description('Distance of dealer from given location')),
    id: v.pipe(
      v.string(),
      v.description('The unique id associated with the dealer in the Marketcheck database'),
    ),
    inventory_url: v.pipe(v.string(), v.description('Website of the dealer')),
    latitude: v.pipe(v.string(), v.description('Latutide for the dealer location')),
    listing_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Listing count of the dealer'),
    ),
    location_ll: v.pipe(v.string(), v.description('location_ll for the dealer location')),
    longitude: v.pipe(v.string(), v.description('Longitude for the dealer location')),
    seller_email: v.pipe(v.string(), v.description('Contact email of the dealer')),
    seller_name: v.pipe(v.string(), v.description('Name of the dealer')),
    seller_phone: v.pipe(v.string(), v.description('Contact no of the dealer')),
    state: v.pipe(v.string(), v.description('State of the dealer')),
    status: v.pipe(v.string(), v.description('Status of the dealer')),
    street: v.pipe(v.string(), v.description('Street of the dealer')),
    zip: v.pipe(v.string(), v.description('Zip of the dealer')),
  }),
)

export type Dealer = v.InferOutput<typeof DealerSchema>

export const DealerLandingPageSchema = v.pipe(
  v.partial(
    v.object({
      crawled_at: v.pipe(
        v.number(),
        v.description('The timestamp indicating the time when the SRP was cached'),
      ),
      html: v.pipe(v.string(), v.description('The HTML string for the listing web page')),
      srp_url: v.pipe(v.string(), v.description('The URL of the SRP')),
    }),
  ),
  v.description('Describes the dealer landing page (SRP) HTML object'),
)

export type DealerLandingPage = v.InferOutput<typeof DealerLandingPageSchema>

export const RatingComponentsSchema = v.partial(
  v.object({
    actual_rating: v.pipe(v.number(), v.description('rating of car on that condition')),
    rating_condition: v.pipe(v.string(), v.description('Specifices rating condition parameter')),
  }),
)

export type RatingComponents = v.InferOutput<typeof RatingComponentsSchema>

export const DealerRatingSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('City of the dealer')),
    latitude: v.pipe(v.string(), v.description('Latutide for the dealer location')),
    longitude: v.pipe(v.string(), v.description('Longitude for the dealer location')),
    name: v.pipe(v.string(), v.description('Name of the dealer')),
    overall_rating: v.pipe(
      v.number(),
      v.description('Overall rating of the dealership on scale 1-5'),
    ),
    rating_components: v.array(RatingComponentsSchema),
    state: v.pipe(v.string(), v.description('State of the dealer')),
    street: v.pipe(v.string(), v.description('Street of the dealer')),
    zip: v.pipe(v.string(), v.description('Zip of the dealer')),
  }),
)

export type DealerRating = v.InferOutput<typeof DealerRatingSchema>

export const ReviewComponentsSchema = v.partial(
  v.object({
    actual_review: v.pipe(v.string(), v.description('review of car given by current user')),
    user_name: v.pipe(v.string(), v.description('Name of user who has given review')),
    user_rating: v.pipe(
      v.number(),
      v.description('rating for dealer given by user ranging from 1-5'),
    ),
  }),
)

export type ReviewComponents = v.InferOutput<typeof ReviewComponentsSchema>

export const DealerReviewSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('City of the dealer')),
    latitude: v.pipe(v.string(), v.description('Latutide for the dealer location')),
    longitude: v.pipe(v.string(), v.description('Longitude for the dealer location')),
    name: v.pipe(v.string(), v.description('Name of the dealer')),
    overall_reviews: v.pipe(v.number(), v.description('Overall reviews of the dealership')),
    review_components: v.array(ReviewComponentsSchema),
    state: v.pipe(v.string(), v.description('State of the dealer')),
    street: v.pipe(v.string(), v.description('Street of the dealer')),
    zip: v.pipe(v.string(), v.description('Zip of the dealer')),
  }),
)

export type DealerReview = v.InferOutput<typeof DealerReviewSchema>

export const DealersResponseSchema = v.pipe(
  v.partial(
    v.object({
      dealers: v.array(DealerSchema),
      num_found: v.pipe(v.pipe(v.number(), v.integer()), v.description('number of dealers found')),
    }),
  ),
  v.description('Dealers Response'),
)

export type DealersResponse = v.InferOutput<typeof DealersResponseSchema>

export const DepreciationStatsSchema = v.partial(
  v.object({
    current_value: v.pipe(v.number(), v.description('Price of year make model combination')),
    five_year_from_now: v.pipe(v.number(), v.description('price after five year from now')),
    five_year_from_now_percent: v.pipe(
      v.number(),
      v.description('price depreciation percent after five year from now'),
    ),
    name: v.pipe(v.string(), v.description('ymm_comb_name')),
    one_year_from_now: v.pipe(v.number(), v.description('price after one year from now')),
    one_year_from_now_percent: v.pipe(
      v.number(),
      v.description('price depreciation percent after one year from now'),
    ),
    two_year_from_now: v.pipe(v.number(), v.description('price after two year from now')),
    two_year_from_now_percent: v.pipe(
      v.number(),
      v.description('price depreciation percent after two year from now'),
    ),
  }),
)

export type DepreciationStats = v.InferOutput<typeof DepreciationStatsSchema>

export const DepreciationPointSchema = v.partial(
  v.object({ similar_models: v.array(DepreciationStatsSchema) }),
)

export type DepreciationPoint = v.InferOutput<typeof DepreciationPointSchema>

export const EconomySchema = v.partial(
  v.object({
    ghg_emissions_indicator: v.pipe(
      v.string(),
      v.description('Contains text like bad|Good|Very Good| Excellent'),
    ),
    ghg_emissions_rating: v.pipe(
      v.number(),
      v.description(
        'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
      ),
    ),
    smog_indicator: v.pipe(
      v.string(),
      v.description('Contains text like bad|Good|Very Good| Excellent'),
    ),
    smog_rating: v.pipe(
      v.number(),
      v.description(
        "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
      ),
    ),
  }),
)

export type Economy = v.InferOutput<typeof EconomySchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
    message: v.pipe(v.string(), v.description('Error message')),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FareValueSchema = v.pipe(
  v.partial(
    v.object({
      avg_days_to_sold_local: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Average days to sold of car around given postal code & radius'),
      ),
      avg_days_to_sold_national: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Average days to sold of car for all available listings'),
      ),
      fmv_local: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Fare value calculated for all available listing around given postal code & radius',
        ),
      ),
      fmv_national: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Fare value calculated for all available listing'),
      ),
    }),
  ),
  v.description('Fare value of a car'),
  v.metadata({
    examples: [
      {
        avg_days_to_sold_local: 32,
        avg_days_to_sold_national: 42,
        fmv_local: 13854,
        fmv_national: 13915,
      },
    ],
  }),
)

export type FareValue = v.InferOutput<typeof FareValueSchema>

export const FuelEfficiencySchema = v.partial(
  v.object({
    annual_miles: v.pipe(v.number(), v.description('Annual Miles of Car')),
    city_mileage: v.pipe(v.string(), v.description('City Mileage in MPG')),
    combined_mileage: v.pipe(v.string(), v.description('Combined Mileage')),
    highway_mileage: v.pipe(v.string(), v.description('Highway Mileage in MPG')),
    monthly_fuel_expense: v.pipe(v.number(), v.description('Monthly fuel expense')),
  }),
)

export type FuelEfficiency = v.InferOutput<typeof FuelEfficiencySchema>

export const GetClientFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      list: v.pipe(v.string(), v.description('Description of operation')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('status code of operation')),
    }),
  ),
  v.description('A client filters response'),
)

export type GetClientFiltersResponse = v.InferOutput<typeof GetClientFiltersResponseSchema>

export const HeavyEquipmentsBuildSchema = v.pipe(
  v.partial(
    v.object({
      body_type: v.pipe(v.string(), v.description('Body type of the heavy equipment')),
      category: v.pipe(v.string(), v.description('Heavy equipment category')),
      condition: v.pipe(v.string(), v.description('Heavy equipment condition')),
      drivetrain: v.pipe(v.string(), v.description('Drivetrain of the heavy equipment')),
      engine: v.pipe(v.string(), v.description('Engine of the heavy equipment')),
      fuel_type: v.pipe(v.string(), v.description('Fuel type of the heavy equipment')),
      make: v.pipe(v.string(), v.description('Heavy equipment Make')),
      model: v.pipe(v.string(), v.description('Heavy equipment model')),
      sub_category: v.pipe(v.string(), v.description('Heavy equipment sub_category')),
      transmission: v.pipe(v.string(), v.description('Transmission of the heavy equipment')),
      trim: v.pipe(v.string(), v.description('Trim of the heavy equipment')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of the heavy equipment')),
    }),
  ),
  v.description('Describes the Heavy Equipments specification'),
)

export type HeavyEquipmentsBuild = v.InferOutput<typeof HeavyEquipmentsBuildSchema>

export const HeavyEquipmentsBaseListingSchema = v.pipe(
  v.partial(
    v.object({
      build: HeavyEquipmentsBuildSchema,
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the quipments's location from the specified user lcoation"),
      ),
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific heavy equipment')),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the heavy equipment')),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the heavy equipment')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of heavy equipment')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the heavy equipment'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the heavy equipment')),
      price: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Asking price for the heavy equipment'),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the heavy equipment')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(
        v.string(),
        v.description('Stock number of heavy equipment in dealers inventory'),
      ),
      vin: v.pipe(v.string(), v.description('VIN for the heavy equipment')),
    }),
  ),
  v.description('Base heavy equipment listing'),
)

export type HeavyEquipmentsBaseListing = v.InferOutput<typeof HeavyEquipmentsBaseListingSchema>

export const RVBuildSchema = v.pipe(
  v.partial(
    v.object({
      area: v.pipe(v.string(), v.description('Area of the RV')),
      class: v.pipe(v.string(), v.description('Class of the RV')),
      engine: v.pipe(v.string(), v.description('Engine of the RV')),
      fuel_type: v.pipe(v.string(), v.description('Fuel type of the RV')),
      gvwr: v.pipe(v.string(), v.description('Gross Vehicle Weight Ratio of RV')),
      length: v.pipe(v.string(), v.description('Length of the RV')),
      made_in: v.pipe(v.string(), v.description('Made in of the RV')),
      make: v.pipe(v.string(), v.description('RV Make')),
      model: v.pipe(v.string(), v.description('RV model')),
      sleeps: v.pipe(v.string(), v.description('Sleeps of the RV')),
      slideouts: v.pipe(v.string(), v.description('Slideouts of the RV')),
      transmission: v.pipe(v.string(), v.description('Transmission of the RV')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of the RV')),
    }),
  ),
  v.description('Describes the RV specification'),
)

export type RVBuild = v.InferOutput<typeof RVBuildSchema>

export const HeavyEquipmentsListingSchema = v.pipe(
  v.partial(
    v.object({
      build: RVBuildSchema,
      dealer: NestDealerSchema,
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific heavy equipment')),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the heavy equipment')),
      extra: ListingNestExtraAttributesSchema,
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the heavy equipment')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of heavy equipment')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the heavy equipment'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the heavy equipment')),
      price: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Asking price for the heavy equipment'),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the heavy equipment')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(
        v.string(),
        v.description('Stock number of heavy equipment in dealers inventory'),
      ),
      vin: v.pipe(v.string(), v.description('VIN for the heavy equipment')),
    }),
  ),
  v.description('Represents a full list of attributes available with Marketcheck for a car'),
)

export type HeavyEquipmentsListing = v.InferOutput<typeof HeavyEquipmentsListingSchema>

export const HeavyEquipmentsSearchFacetsSchema = v.partial(
  v.object({
    body_type: v.array(FacetItemSchema),
    category: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    cylinders: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    drivetrain: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    exterior_color: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    interior_color: v.array(FacetItemSchema),
    inventory_type: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    sub_category: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    trim: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
  }),
)

export type HeavyEquipmentsSearchFacets = v.InferOutput<typeof HeavyEquipmentsSearchFacetsSchema>

export const HeavyEquipmentsSearchRangeFacetsSchema = v.partial(
  v.object({ hours_used: v.object({}), miles: v.object({}), price: v.object({}) }),
)

export type HeavyEquipmentsSearchRangeFacets = v.InferOutput<
  typeof HeavyEquipmentsSearchRangeFacetsSchema
>

export const HeavyEquipmentsSearchStatsSchema = v.partial(
  v.object({ hours_used: StatsItemSchema, miles: StatsItemSchema, price: StatsItemSchema }),
)

export type HeavyEquipmentsSearchStats = v.InferOutput<typeof HeavyEquipmentsSearchStatsSchema>

export const HeavyEquipmentsSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: v.object({}),
      listings: v.array(HeavyEquipmentsBaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: v.object({}),
      stats: v.object({}),
    }),
  ),
  v.description('Heavy Equipments search query response'),
)

export type HeavyEquipmentsSearchResponse = v.InferOutput<
  typeof HeavyEquipmentsSearchResponseSchema
>

export const HistoricalListingSchema = v.pipe(
  v.partial(
    v.object({
      carfax_1_owner: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_1_owner'),
      ),
      carfax_clean_title: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_clean_title'),
      ),
      city: v.pipe(v.string(), v.description('City of the listing')),
      data_source: v.pipe(v.string(), v.description('Data source of the listing')),
      dealer_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique MC assigned dealers id for the listing'),
      ),
      dom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
        ),
      ),
      dom_180: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
        ),
      ),
      dom_active: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
        ),
      ),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the car')),
      financing_options: v.pipe(
        v.array(ListingFinanceSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the car')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of car')),
      is_certified: v.pipe(v.pipe(v.number(), v.integer()), v.description('Certified car')),
      is_searchable: v.pipe(
        v.string(),
        v.description('Flag to indicate listing is marked searchable or not'),
      ),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      latitude: v.pipe(v.string(), v.description('Latitude of the listing')),
      leasing_options: v.pipe(
        v.array(ListingLeaseSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      longitude: v.pipe(v.string(), v.description('Longitude of the listing')),
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the car'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the car')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the car')),
      ref_miles: v.pipe(
        v.string(),
        v.description(
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
        ),
      ),
      ref_miles_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
        ),
      ),
      ref_price: v.pipe(
        v.string(),
        v.description(
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
        ),
      ),
      ref_price_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last price was reported online. This is earlier to last_seen_date',
        ),
      ),
      scraped_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at date timestamp'),
      ),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_name: v.pipe(
        v.string(),
        v.description('Seller name of the listing from the Marketcheck database'),
      ),
      seller_name_o: v.pipe(
        v.string(),
        v.description('Seller name of the listing from the Marketcheck database'),
      ),
      seller_type: v.pipe(v.string(), v.description('Seller type for the car')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      state: v.pipe(v.string(), v.description('State of the listing')),
      status_date: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp of status date'),
      ),
      stock_no: v.pipe(v.string(), v.description('Stock number of car in dealers inventory')),
      street: v.pipe(v.string(), v.description('Street of the listing')),
      trim_r: v.pipe(v.string(), v.description('Trim of the car')),
      vdp_url: v.pipe(v.string(), v.description('Vehicle Details Page url of the specific car')),
      vin: v.pipe(v.string(), v.description('VIN for the car')),
      zip: v.pipe(v.string(), v.description('Zip of the listing')),
    }),
  ),
  v.description('Represents a car history entry'),
)

export type HistoricalListing = v.InferOutput<typeof HistoricalListingSchema>

export const ListingDebugAttributesSchema = v.partial(
  v.object({
    cycle_id: v.pipe(v.number(), v.description('Cycle id')),
    robot_id: v.pipe(v.number(), v.description('Robot id')),
    scraped_at: v.pipe(v.string(), v.description('Scraped date and time')),
    taxonomy_vin: v.pipe(v.string(), v.description('Taxonomy vin')),
    template_id: v.pipe(v.number(), v.description('Template id')),
    user_id: v.pipe(v.number(), v.description('User id')),
  }),
)

export type ListingDebugAttributes = v.InferOutput<typeof ListingDebugAttributesSchema>

export const ListingExtraAttributesSchema = v.partial(
  v.object({
    dealer_added_f: v.pipe(
      v.array(v.string()),
      v.description('List of dealer added features available with the car'),
    ),
    electronics_f: v.pipe(
      v.array(v.string()),
      v.description('List of electronic features available with the car'),
    ),
    exterior_f: v.pipe(
      v.array(v.string()),
      v.description('List of exterior features available with the car'),
    ),
    features: v.pipe(v.array(v.string()), v.description('List of Features available with the car')),
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier representing a specific listing from the Marketcheck database',
      ),
    ),
    interior_f: v.pipe(
      v.array(v.string()),
      v.description('List of interior features available with the car'),
    ),
    options: v.pipe(v.array(v.string()), v.description('Installed Options of the car')),
    safety_f: v.pipe(
      v.array(v.string()),
      v.description('List of safety features available with the car'),
    ),
    seller_cmts: v.pipe(v.string(), v.description('Seller comment for the car')),
    standard_f: v.pipe(
      v.array(v.string()),
      v.description('List of standard features available with the car'),
    ),
    technical_f: v.pipe(
      v.array(v.string()),
      v.description('List of technical features available with the car'),
    ),
  }),
)

export type ListingExtraAttributes = v.InferOutput<typeof ListingExtraAttributesSchema>

export const ListingMediaSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier representing a specific listing from the Marketcheck database',
      ),
    ),
    photo_links: v.pipe(v.array(v.string()), v.description('A list of photo urls for the car')),
    photo_url: v.pipe(v.string(), v.description('Single photo url of the car')),
  }),
)

export type ListingMedia = v.InferOutput<typeof ListingMediaSchema>

export const ListingVDPSchema = v.pipe(
  v.partial(
    v.object({
      crawled_at: v.pipe(
        v.number(),
        v.description('The timestamp indicating the time when the VDP was cached'),
      ),
      html: v.pipe(v.string(), v.description('The HTML string for the listing web page')),
      vdp_url: v.pipe(v.string(), v.description('The URL of the VDP')),
    }),
  ),
  v.description('Describes the VDP (Vehicle Details Page) HTML object'),
)

export type ListingVDP = v.InferOutput<typeof ListingVDPSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('City of the listing')),
      latitude: v.pipe(v.number(), v.description('Latitude component of the location')),
      longitude: v.pipe(v.number(), v.description('Longitude component of the location')),
      state: v.pipe(v.string(), v.description('State of the listing')),
      zip: v.pipe(v.string(), v.description('Zip of the listing')),
    }),
  ),
  v.description('Represents a location'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const MakeModelSchema = v.partial(v.object({ make: v.string(), model: v.string() }))

export type MakeModel = v.InferOutput<typeof MakeModelSchema>

export const MdsSchema = v.pipe(
  v.partial(
    v.object({
      make: v.pipe(v.string(), v.description('Make of vin provided')),
      mds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Provides Market days supply count'),
      ),
      model: v.pipe(v.string(), v.description('Model of vin provided')),
      sold_vins: v.pipe(
        v.array(v.pipe(v.string(), v.description('Sold vins array'))),
        v.description('Sold vins array'),
      ),
      total_active_cars_for_ymmt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Active cars for ymmt combination'),
      ),
      total_cars_sold_in_last_45_days: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Cars sold in last 45 days'),
      ),
      trim: v.pipe(v.string(), v.description('Trim of vin provided')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of vin provided')),
    }),
  ),
  v.description('Describes Market days supply results for year make model trim combination'),
)

export type Mds = v.InferOutput<typeof MdsSchema>

export const MotorcycleBuildSchema = v.pipe(
  v.partial(
    v.object({
      body_type: v.pipe(v.string(), v.description('Body type of the motorcycle')),
      cylinders: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('No of cylinders of the motorcycle'),
      ),
      drivetrain: v.pipe(v.string(), v.description('Drivetrain of the motorcycle')),
      dry_weight: v.pipe(v.string(), v.description('Dry weight of motorcycle')),
      engine: v.pipe(v.string(), v.description('Engine of the motorcycle')),
      fuel_type: v.pipe(v.string(), v.description('Fuel type of the motorcycle')),
      made_in: v.pipe(v.string(), v.description('Made in of the motorcycle')),
      make: v.pipe(v.string(), v.description('Motorcycle Make')),
      model: v.pipe(v.string(), v.description('Motorcycle model')),
      transmission: v.pipe(v.string(), v.description('Transmission of the motorcycle')),
      trim: v.pipe(v.string(), v.description('Trim of the motorcycle')),
      vehicle_type: v.pipe(v.string(), v.description('Vehicle type of the motorcycle')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of the motorcycle')),
    }),
  ),
  v.description('Describes the Motorcycle specification'),
)

export type MotorcycleBuild = v.InferOutput<typeof MotorcycleBuildSchema>

export const MotorcycleBaseListingSchema = v.pipe(
  v.partial(
    v.object({
      build: MotorcycleBuildSchema,
      color: v.pipe(v.string(), v.description('Color of the motorcycle')),
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the motorcycle's location from the specified user lcoation"),
      ),
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific motorcycle')),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of motorcycle')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the motorcycle'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the motorcycle')),
      price: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Asking price for the motorcycle'),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the motorcycle')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(
        v.string(),
        v.description('Stock number of motorcycle in dealers inventory'),
      ),
      vin: v.pipe(v.string(), v.description('VIN for the Motorcycle')),
    }),
  ),
  v.description('Base motorcycle listing'),
)

export type MotorcycleBaseListing = v.InferOutput<typeof MotorcycleBaseListingSchema>

export const MotorcycleListingSchema = v.pipe(
  v.partial(
    v.object({
      build: MotorcycleBuildSchema,
      color: v.pipe(v.string(), v.description('Color of the motorcycle')),
      dealer: NestDealerSchema,
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific motorcycle')),
      extra: ListingNestExtraAttributesSchema,
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of motorcycle')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the motorcycle'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the motorcycle')),
      price: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Asking price for the motorcycle'),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the motorcycle')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(
        v.string(),
        v.description('Stock number of motorcycle in dealers inventory'),
      ),
      vin: v.pipe(v.string(), v.description('VIN for the Motorcycle')),
    }),
  ),
  v.description('Represents a full list of attributes available with Marketcheck for a car'),
)

export type MotorcycleListing = v.InferOutput<typeof MotorcycleListingSchema>

export const MotorcycleSearchFacetsSchema = v.partial(
  v.object({
    body_type: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    color: v.array(FacetItemSchema),
    cylinders: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    drivetrain: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    inventory_type: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    trim: v.array(FacetItemSchema),
    vehicle_type: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
  }),
)

export type MotorcycleSearchFacets = v.InferOutput<typeof MotorcycleSearchFacetsSchema>

export const MotorcycleSearchRangeFacetsSchema = v.partial(
  v.object({ miles: v.object({}), price: v.object({}) }),
)

export type MotorcycleSearchRangeFacets = v.InferOutput<typeof MotorcycleSearchRangeFacetsSchema>

export const MotorcycleSearchStatsSchema = v.partial(
  v.object({ miles: StatsItemSchema, price: StatsItemSchema }),
)

export type MotorcycleSearchStats = v.InferOutput<typeof MotorcycleSearchStatsSchema>

export const MotorcycleSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: v.object({}),
      listings: v.array(MotorcycleBaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: v.object({}),
      stats: v.object({}),
    }),
  ),
  v.description('Motorcycle search query response'),
)

export type MotorcycleSearchResponse = v.InferOutput<typeof MotorcycleSearchResponseSchema>

export const NeoVINSchema = v.pipe(
  v.partial(
    v.object({
      available_options_details: v.pipe(
        v.object({}),
        v.description(
          'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
        ),
      ),
      body_subtype: v.pipe(v.string(), v.description('Body subtype (cab) of the vehicle')),
      body_type: v.pipe(v.string(), v.description('Body type of the vehicle')),
      city_mpg: v.pipe(v.number(), v.description('City miles per gallon')),
      combined_msrp: v.pipe(
        v.number(),
        v.description(
          'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
        ),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('vin first decoded at timestamp'),
      ),
      created_at_date: v.pipe(v.string(), v.description('vin first decoded at date')),
      decode_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('This will represent if previous vin decode values are updated'),
      ),
      delivery_charges: v.pipe(v.number(), v.description('Manufacturer defined delivery charges')),
      doors: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of doors on the vehicle'),
      ),
      drivetrain: v.pipe(v.string(), v.description('Identified drivetrain of the vehicle')),
      engine: v.pipe(
        v.string(),
        v.description(
          'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
        ),
      ),
      exterior_color: v.pipe(
        v.object({}),
        v.description(
          'The manufacturer defined option code and name for the exterior color of the vehicle',
        ),
      ),
      features: v.pipe(
        v.object({}),
        v.description(
          'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        ),
      ),
      fuel_type: v.pipe(v.string(), v.description('Identified Fuel type of the vehicle')),
      height: v.pipe(v.number(), v.description('Overall height of the vehicle (in)')),
      highway_mpg: v.pipe(v.number(), v.description('Highway miles per gallon')),
      installed_equipment: v.pipe(
        v.object({}),
        v.description(
          'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        ),
      ),
      installed_options_details: v.pipe(
        v.object({}),
        v.description(
          'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
        ),
      ),
      installed_options_msrp: v.pipe(
        v.number(),
        v.description('Calculated combination of the MSRP for the installed options and packages'),
      ),
      interior_color: v.pipe(
        v.object({}),
        v.description(
          'The manufacturer defined option code and name for the interior color of the vehicle',
        ),
      ),
      length: v.pipe(v.number(), v.description('Overall length of the vehicle (in)')),
      listing_confidence: v.pipe(
        v.string(),
        v.description(
          'Identification of primary source data used for trim and installed colors and options',
        ),
      ),
      make: v.pipe(v.string(), v.description('Make of the vehicle')),
      manufacturer_code: v.pipe(v.string(), v.description('Manufacturer code of the vehicle')),
      model: v.pipe(v.string(), v.description('Model of the vehicle')),
      msrp: v.pipe(
        v.number(),
        v.description(
          'Base MSRP as defined for the defined version of that vehicle with no options installed',
        ),
      ),
      options_packages: v.pipe(
        v.string(),
        v.description('Option and package codes installed on the vehicle'),
      ),
      package_code: v.pipe(
        v.string(),
        v.description(
          'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
        ),
      ),
      package_description: v.pipe(
        v.string(),
        v.description(
          'Extracted manufacturer package code description (where available / applicable)',
        ),
      ),
      seating_capacity: v.pipe(
        v.number(),
        v.description('Identified seating capacity of the vehicle'),
      ),
      squish_vin: v.pipe(
        v.string(),
        v.description('Vin prefix identification used in the decoding of the vehicle'),
      ),
      transmission: v.pipe(
        v.string(),
        v.description('Identified installed Transmission of the vehicle'),
      ),
      transmission_confidence: v.pipe(
        v.string(),
        v.description(
          'Identification of confidence related to the selection of the installed transmission',
        ),
      ),
      transmission_description: v.pipe(
        v.string(),
        v.description('The description of the installed transmission'),
      ),
      trim: v.pipe(v.string(), v.description('Trim of the vehicle')),
      trim_confidence: v.pipe(
        v.string(),
        v.description('Identification of confidence related to the selection of the trim'),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('vin last decoded at timestamp'),
      ),
      updated_at_date: v.pipe(v.string(), v.description('vin last decoded at date')),
      version: v.pipe(v.string(), v.description('Version Name of the vehicle')),
      version_confidence: v.pipe(
        v.string(),
        v.description(
          'Identification of confidence related to the selection of the vehicle version',
        ),
      ),
      vin: v.pipe(v.string(), v.description('17 char long VIN of the vehicle')),
      weight: v.pipe(v.number(), v.description('Gross vehicle weight (lbs)')),
      width: v.pipe(v.number(), v.description('Overall width of the vehicle (in)')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Model Year of the vehicle')),
    }),
  ),
  v.description('Describes the NeoVIN specification'),
)

export type NeoVIN = v.InferOutput<typeof NeoVINSchema>

export const PlotPointSchema = v.partial(
  v.object({
    dom: v.pipe(v.number(), v.description('DOM')),
    id: v.pipe(v.string(), v.description('Listing id')),
    miles: v.pipe(v.number(), v.description('Miles')),
    msrp: v.pipe(v.number(), v.description('Msrp')),
    price: v.pipe(v.number(), v.description('Price')),
    seller_name: v.pipe(v.string(), v.description('Seller name')),
    vin: v.pipe(v.string(), v.description('Vin')),
  }),
)

export type PlotPoint = v.InferOutput<typeof PlotPointSchema>

export const PopularCarsSchema = v.pipe(
  v.partial(
    v.object({
      new_top50: v.pipe(v.array(BasePopularSchema), v.description('Array of all new top 50 cars')),
      used_top50: v.pipe(
        v.array(BasePopularSchema),
        v.description('Array of all used top 50 cars'),
      ),
    }),
  ),
  v.description('Top 50 popular cars'),
)

export type PopularCars = v.InferOutput<typeof PopularCarsSchema>

export const PopularityItemSchema = v.partial(
  v.object({
    color: v.pipe(
      v.string(),
      v.description('Color depending upon left and right analysis numbers'),
    ),
    delta_percent: v.pipe(v.number(), v.description('Delta percent')),
    difference: v.pipe(
      v.number(),
      v.description('Difference depending upon left and right analysis'),
    ),
    left: v.pipe(
      v.number(),
      v.description('Left side rating for above description (2016 ford F-150 Lariat)'),
    ),
    right: v.pipe(
      v.number(),
      v.description('Right side rating for above description (All Other Cars)'),
    ),
    text: v.pipe(
      v.string(),
      v.description(
        'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
      ),
    ),
    thumbs: v.pipe(
      v.string(),
      v.description('Thumbs up/down depending upon left and right analysis numbers'),
    ),
  }),
)

export type PopularityItem = v.InferOutput<typeof PopularityItemSchema>

export const PredictedSpecsSchema = v.pipe(
  v.partial(
    v.object({
      base_exterior_color: v.pipe(v.string(), v.description('Base exterior color of vehicle')),
      base_interior_color: v.pipe(v.string(), v.description('base interior color of vehicle')),
      carfax_1_owner: v.pipe(
        v.boolean(),
        v.description('Indicates whether car has had only one owner or not'),
      ),
      carfax_clean_title: v.pipe(
        v.boolean(),
        v.description('Indicates whether car has clean ownership records'),
      ),
      city_mpg: v.pipe(v.number(), v.description('City mileage')),
      cylinders: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of cylinders')),
      doors: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of doors')),
      drivetrain: v.pipe(v.string(), v.description('Drivetrain of the vehicle')),
      engine_block: v.pipe(v.string(), v.description('Engine block of the vehicle')),
      engine_size: v.pipe(v.number(), v.description('Engine size')),
      highway_mpg: v.pipe(v.number(), v.description('Highway mileage')),
      is_certified: v.pipe(v.boolean(), v.description('Certified vehicle')),
      latitude: v.pipe(v.number(), v.description('Latutide for the vehicle location')),
      longitude: v.pipe(v.number(), v.description('Longitude for the vehicle location')),
      make: v.pipe(v.string(), v.description('make')),
      miles: v.pipe(v.pipe(v.number(), v.integer()), v.description('Miles')),
      model: v.pipe(v.string(), v.description('model')),
      transmission: v.pipe(v.string(), v.description('transmission')),
      trim: v.pipe(v.string(), v.description('trim')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('year')),
    }),
  ),
  v.description('Specs of predicted vehicle'),
  v.metadata({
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
  }),
)

export type PredictedSpecs = v.InferOutput<typeof PredictedSpecsSchema>

export const PricePredictionSchema = v.pipe(
  v.partial(
    v.object({
      predicted_price: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Actual predicted price of a car'),
      ),
      price_range: v.pipe(
        v.partial(
          v.object({
            lower_bound: v.pipe(v.pipe(v.number(), v.integer()), v.description('Lower bound')),
            upper_bound: v.pipe(v.pipe(v.number(), v.integer()), v.description('Upper bound')),
          }),
        ),
        v.description(
          'Price range around the predicted price, estimating the error in predicted price',
        ),
      ),
      specs: PredictedSpecsSchema,
    }),
  ),
  v.description('Predicted price of a car'),
  v.metadata({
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
  }),
)

export type PricePrediction = v.InferOutput<typeof PricePredictionSchema>

export const RVBaseListingSchema = v.pipe(
  v.partial(
    v.object({
      build: RVBuildSchema,
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the RV's location from the specified user lcoation"),
      ),
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific RV')),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the RV')),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the RV')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of RV')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the RV'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the RV')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the RV')),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the RV')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of RV in dealers inventory')),
      vin: v.pipe(v.string(), v.description('VIN for the RV')),
    }),
  ),
  v.description('Base RV listing'),
)

export type RVBaseListing = v.InferOutput<typeof RVBaseListingSchema>

export const RVListingSchema = v.pipe(
  v.partial(
    v.object({
      build: RVBuildSchema,
      dealer: NestDealerSchema,
      dp_url: v.pipe(v.string(), v.description('Details Page url of the specific RV')),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the RV')),
      extra: ListingNestExtraAttributesSchema,
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the RV')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of RV')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the RV'),
      ),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the RV')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the RV')),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the RV')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of RV in dealers inventory')),
      vin: v.pipe(v.string(), v.description('VIN for the RV')),
    }),
  ),
  v.description('Represents a full list of attributes available with Marketcheck for a car'),
)

export type RVListing = v.InferOutput<typeof RVListingSchema>

export const RVSearchFacetsSchema = v.partial(
  v.object({
    area: v.array(FacetItemSchema),
    awnings: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    class: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    exterior_color: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    interior_color: v.array(FacetItemSchema),
    inventory_type: v.array(FacetItemSchema),
    length: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    sleeps: v.array(FacetItemSchema),
    slideouts: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
  }),
)

export type RVSearchFacets = v.InferOutput<typeof RVSearchFacetsSchema>

export const RVSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: v.object({}),
      listings: v.array(RVBaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: v.object({}),
      stats: v.object({}),
    }),
  ),
  v.description('RV search query response'),
)

export type RVSearchResponse = v.InferOutput<typeof RVSearchResponseSchema>

export const SafetyRatingSchema = v.pipe(
  v.partial(
    v.object({
      driver_front_rating: v.pipe(
        v.number(),
        v.description('Driver front rating of the Listing on scale 1-5'),
      ),
      driver_side_rating: v.pipe(
        v.number(),
        v.description('Driver Side rating of the Listing on scale 1-5'),
      ),
      overall_rating: v.pipe(
        v.number(),
        v.description('Overall rating of the Listing on scale 1-5'),
      ),
      passenger_front_rating: v.pipe(
        v.number(),
        v.description('Passenger front rating of the Listing on scale 1-5'),
      ),
      roll_over_rating: v.pipe(
        v.number(),
        v.description('Roll Over rating of the Listing on scale 1-5'),
      ),
    }),
  ),
  v.description('Describes the Safety Ratings of current listing'),
)

export type SafetyRating = v.InferOutput<typeof SafetyRatingSchema>

export const SalesSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('City')),
      counts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sales count')),
      cpo: v.pipe(v.pipe(v.number(), v.integer()), v.description('cpo sales count')),
      dom_stats: SalesStatsSchema,
      inventory_type: v.pipe(v.string(), v.description('inventory_type')),
      make: v.pipe(v.string(), v.description('Make')),
      miles_stats: SalesStatsSchema,
      model: v.pipe(v.string(), v.description('model')),
      'non-cpo': v.pipe(v.pipe(v.number(), v.integer()), v.description('Non-cpo sales count')),
      price_stats: SalesStatsSchema,
      state: v.pipe(v.string(), v.description('State')),
      taxonomy_vin: v.pipe(v.string(), v.description('taxonomy_vin')),
      trim: v.pipe(v.string(), v.description('trim')),
      year: v.pipe(v.string(), v.description('year')),
    }),
  ),
  v.description('Sales count query response'),
)

export type Sales = v.InferOutput<typeof SalesSchema>

export const SearchAutoCompleteResponseSchema = v.pipe(
  v.partial(
    v.object({
      terms: v.array(
        v.partial(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of listings with item as value for given field'),
            ),
            item: v.pipe(
              v.string(),
              v.description('The actual term that either has prefix or contains given input'),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description('Search auto complete query response'),
)

export type SearchAutoCompleteResponse = v.InferOutput<typeof SearchAutoCompleteResponseSchema>

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: CarSearchFacetsSchema,
      listings: v.array(BaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: CarSearchRangeFacetsSchema,
      stats: CarSearchStatsSchema,
    }),
  ),
  v.description('Search query response'),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SetClientFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Description of operation')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('status code of operation')),
    }),
  ),
  v.description('A client filters response'),
)

export type SetClientFiltersResponse = v.InferOutput<typeof SetClientFiltersResponseSchema>

export const SpecsAutoCompleteResponseSchema = v.pipe(
  v.partial(
    v.object({
      terms: v.array(
        v.pipe(
          v.string(),
          v.description('The actual term that either has prefix or contains given input'),
        ),
      ),
    }),
  ),
  v.description('Specs auto complete query response'),
)

export type SpecsAutoCompleteResponse = v.InferOutput<typeof SpecsAutoCompleteResponseSchema>

export const TrendPointSchema = v.partial(
  v.object({
    dom: v.pipe(v.number(), v.description('Days on Market')),
    miles: v.pipe(v.number(), v.description('Miles')),
    msrp: v.pipe(v.number(), v.description('MSRP')),
    price: v.pipe(v.number(), v.description('Price')),
    units: v.pipe(v.number(), v.description('Units')),
  }),
)

export type TrendPoint = v.InferOutput<typeof TrendPointSchema>

export const UKBaseListingSchema = v.pipe(
  v.partial(
    v.object({
      base_ext_color: v.pipe(v.string(), v.description('Base exterior color of the car')),
      base_int_color: v.pipe(v.string(), v.description('Base interior color of the car')),
      build: BuildSchema,
      car_location: CarLocationSchema,
      carfax_1_owner: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_1_owner'),
      ),
      carfax_clean_title: v.pipe(
        v.boolean(),
        v.description('Flag to indicate whether listing is carfax_clean_title'),
      ),
      co2_emissions: v.pipe(v.string(), v.description('CO2 emissions by car')),
      data_source: v.pipe(v.string(), v.description('Data source of the listing')),
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the car's location from the specified user lcoation"),
      ),
      dom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
        ),
      ),
      dom_180: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
        ),
      ),
      dom_active: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
        ),
      ),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the car')),
      financing_options: v.pipe(
        v.array(ListingFinanceSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      in_transit: v.pipe(v.boolean(), v.description('in_transit of the listing')),
      insurance_group: v.pipe(v.string(), v.description('Insurance Group of car')),
      interior_color: v.pipe(v.string(), v.description('Interior color of the car')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of car')),
      is_certified: v.pipe(v.pipe(v.number(), v.integer()), v.description('Certified car')),
      is_translated: v.pipe(v.boolean(), v.description('is_translated of the listing')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      leasing_options: v.pipe(
        v.array(ListingLeaseSchema),
        v.description('Array of all finance offers for this listing'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the car'),
      ),
      model_code: v.pipe(v.string(), v.description('model_code of the listing')),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the car')),
      num_owners: v.pipe(v.string(), v.description('Number of owners')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the car')),
      price_change_percent: v.pipe(
        v.number(),
        v.description(
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
        ),
      ),
      ref_miles: v.pipe(
        v.string(),
        v.description(
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
        ),
      ),
      ref_miles_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
        ),
      ),
      ref_price: v.pipe(
        v.string(),
        v.description(
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
        ),
      ),
      ref_price_dt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The date at which the last price was reported online. This is earlier to last_seen_date',
        ),
      ),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the car')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of car in dealers inventory')),
      title_type: v.pipe(v.string(), v.description('title_type of the listing')),
      uvc_id: v.pipe(v.string(), v.description('UVC ID of the car')),
      vdp_url: v.pipe(v.string(), v.description('Vehicle Details Page url of the specific car')),
      vehicle_registration_mark: v.pipe(
        v.string(),
        v.description(' Vehicle Registration Mark of the car'),
      ),
    }),
  ),
  v.description('Minimal set of attributes describing a listing'),
)

export type UKBaseListing = v.InferOutput<typeof UKBaseListingSchema>

export const UKCarSearchFacetsSchema = v.partial(
  v.object({
    base_exterior_color: v.array(FacetItemSchema),
    base_interior_color: v.array(FacetItemSchema),
    body_subtype: v.array(FacetItemSchema),
    body_type: v.array(FacetItemSchema),
    car_location_city: v.array(FacetItemSchema),
    car_location_county: v.array(FacetItemSchema),
    car_location_seller_name: v.array(FacetItemSchema),
    car_location_street: v.array(FacetItemSchema),
    car_location_zip: v.array(FacetItemSchema),
    car_type: v.array(FacetItemSchema),
    carfax_1_owner: v.array(FacetItemSchema),
    carfax_clean_title: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    co2_emissions: v.array(FacetItemSchema),
    cylinders: v.array(FacetItemSchema),
    data_source: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    dealer_type: v.array(FacetItemSchema),
    dealership_group_name: v.array(FacetItemSchema),
    doors: v.array(FacetItemSchema),
    drivetrain: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    engine_aspiration: v.array(FacetItemSchema),
    engine_block: v.array(FacetItemSchema),
    engine_size: v.array(FacetItemSchema),
    exterior_color: v.array(FacetItemSchema),
    fca_status: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    in_transit: v.array(FacetItemSchema),
    insurance_group: v.array(FacetItemSchema),
    interior_color: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    mas_code: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    num_owners: v.array(FacetItemSchema),
    powertrain_type: v.array(FacetItemSchema),
    seating_capacity: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    seller_type: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    trim: v.array(FacetItemSchema),
    vehicle_registration_mark: v.array(FacetItemSchema),
    vehicle_type: v.array(FacetItemSchema),
    vrm: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
  }),
)

export type UKCarSearchFacets = v.InferOutput<typeof UKCarSearchFacetsSchema>

export const UKRVBuildSchema = v.pipe(
  v.partial(
    v.object({
      area: v.pipe(v.string(), v.description('Area of the RV')),
      berths: v.pipe(v.string(), v.description('berths of RV')),
      category: v.pipe(v.string(), v.description('category of the RV')),
      chassis: v.pipe(v.string(), v.description('chassis of RV')),
      drive_type: v.pipe(v.string(), v.description('drive_type of RV')),
      drivetrain: v.pipe(v.string(), v.description('Drivetrain of the RV')),
      engine: v.pipe(v.string(), v.description('Engine of the RV')),
      engine_size: v.pipe(v.string(), v.description('engine_size of RV')),
      exterior_length: v.pipe(v.string(), v.description('exterior_length of RV')),
      floorplan: v.pipe(v.string(), v.description('floorplan of RV')),
      floorplan_layout: v.pipe(v.string(), v.description('floorplan_layout of RV')),
      fuel_type: v.pipe(v.string(), v.description('Fuel type of the RV')),
      gvwr: v.pipe(v.string(), v.description('Gross Vehicle Weight Ratio of RV')),
      interior_length: v.pipe(v.string(), v.description('interior_length of RV')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of the RV')),
      make: v.pipe(v.string(), v.description('RV Make')),
      model: v.pipe(v.string(), v.description('RV model')),
      mtplm: v.pipe(v.string(), v.description('mtplm of RV')),
      slideouts: v.pipe(v.string(), v.description('Slideouts of the RV')),
      steering: v.pipe(v.string(), v.description('steering of RV')),
      sub_category: v.pipe(v.string(), v.description('sub_category of the RV')),
      transmission: v.pipe(v.string(), v.description('Transmission of the RV')),
      width: v.pipe(v.string(), v.description('width of RV')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of the RV')),
    }),
  ),
  v.description('Describes the RV specification'),
)

export type UKRVBuild = v.InferOutput<typeof UKRVBuildSchema>

export const UKRVBaseListingSchema = v.pipe(
  v.partial(
    v.object({
      availability_status: v.pipe(v.string(), v.description('availability_status of the listing')),
      build: UKRVBuildSchema,
      currency_indicator: v.pipe(v.string(), v.description('currency_indicator of the listing')),
      dealer: NestDealerSchema,
      dist: v.pipe(
        v.number(),
        v.description("Distance of the RV's location from the specified user lcoation"),
      ),
      exterior_color: v.pipe(v.string(), v.description('Exterior color of the RV')),
      first_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing first seen at first scraped timestamp'),
      ),
      first_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing first seen at first scraped date'),
      ),
      heading: v.pipe(
        v.string(),
        v.description('Listing title as displayed on the source website'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier representing a specific listing from the Marketcheck database',
        ),
      ),
      interior_color: v.pipe(v.string(), v.description('Interior color of the RV')),
      inventory_type: v.pipe(v.string(), v.description('Inventory type of RV')),
      last_seen_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Listing last seen at (most recent) timestamp'),
      ),
      last_seen_at_date: v.pipe(
        v.string(),
        v.description('Listing last seen at (most recent) date'),
      ),
      media: ListingNestMediaSchema,
      miles: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Odometer reading / reported miles usage for the RV'),
      ),
      miles_indicator: v.pipe(v.string(), v.description('miles_indicator of the listing')),
      mot_expires: v.pipe(v.string(), v.description('mot_expires of the listing')),
      motorhome_build: v.pipe(v.string(), v.description('motorhome_build of the listing')),
      msrp: v.pipe(v.pipe(v.number(), v.integer()), v.description('MSRP for the RV')),
      origin: v.pipe(v.string(), v.description('origin of the listing')),
      price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Asking price for the RV')),
      scraped_at: v.pipe(v.number(), v.description('Listing last seen at date timestamp')),
      scraped_at_date: v.pipe(v.string(), v.description('Listing last seen at date')),
      seller_type: v.pipe(v.string(), v.description('Seller type for the RV')),
      source: v.pipe(v.string(), v.description('Source domain of the listing')),
      stock_no: v.pipe(v.string(), v.description('Stock number of RV in dealers inventory')),
      vdp_url: v.pipe(v.string(), v.description('Details Page url of the specific RV')),
      vin: v.pipe(v.string(), v.description('VIN for the RV')),
    }),
  ),
  v.description('Base RV listing'),
)

export type UKRVBaseListing = v.InferOutput<typeof UKRVBaseListingSchema>

export const UKRVSearchFacetsSchema = v.partial(
  v.object({
    berths: v.array(FacetItemSchema),
    category: v.array(FacetItemSchema),
    chassis: v.array(FacetItemSchema),
    city: v.array(FacetItemSchema),
    dealer_id: v.array(FacetItemSchema),
    drive_type: v.array(FacetItemSchema),
    drivetrain: v.array(FacetItemSchema),
    engine: v.array(FacetItemSchema),
    exterior_color: v.array(FacetItemSchema),
    fuel_type: v.array(FacetItemSchema),
    interior_color: v.array(FacetItemSchema),
    inventory_type: v.array(FacetItemSchema),
    make: v.array(FacetItemSchema),
    model: v.array(FacetItemSchema),
    postal_code: v.array(FacetItemSchema),
    seller_name: v.array(FacetItemSchema),
    source: v.array(FacetItemSchema),
    state: v.array(FacetItemSchema),
    steering: v.array(FacetItemSchema),
    sub_category: v.array(FacetItemSchema),
    transmission: v.array(FacetItemSchema),
    year: v.array(FacetItemSchema),
    zip: v.array(FacetItemSchema),
  }),
)

export type UKRVSearchFacets = v.InferOutput<typeof UKRVSearchFacetsSchema>

export const UKRVSearchRangeFacetsSchema = v.partial(
  v.object({
    exterior_length: v.object({}),
    interior_length: v.object({}),
    miles: v.object({}),
    price: v.object({}),
    width: v.object({}),
  }),
)

export type UKRVSearchRangeFacets = v.InferOutput<typeof UKRVSearchRangeFacetsSchema>

export const UKRVSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: v.object({}),
      listings: v.array(UKRVBaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: v.object({}),
      stats: v.object({}),
    }),
  ),
  v.description('RV search query response'),
)

export type UKRVSearchResponse = v.InferOutput<typeof UKRVSearchResponseSchema>

export const UKSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      facets: UKCarSearchFacetsSchema,
      listings: v.array(UKBaseListingSchema),
      num_found: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of listings found'),
      ),
      range_facets: CarSearchRangeFacetsSchema,
      stats: CarSearchStatsSchema,
    }),
  ),
  v.description('Search query response'),
)

export type UKSearchResponse = v.InferOutput<typeof UKSearchResponseSchema>

export const VinReportSchema = v.partial(
  v.object({
    icon: v.pipe(v.string(), v.description('icon url')),
    some_text: v.pipe(v.string(), v.description('Some descriptional text')),
  }),
)

export type VinReport = v.InferOutput<typeof VinReportSchema>

export const ActiveInventoryDateRangeParamsSchema = v.string()
export const ApiKeyParamsSchema = v.string()
export const AppendApiKeyParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const BaseExteriorColorParamsSchema = v.string()
export const BaseInteriorColorParamsSchema = v.string()
export const BodySubtypeParamsSchema = v.string()
export const BodyTypeParamsSchema = v.string()
export const BoostParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    v.union([v.literal(true), v.literal(false)]),
  ),
  'true',
)
export const CarCarTypeParamsSchema = v.picklist(['new', 'used', 'certified'])
export const CarCountryParamsSchema = v.optional(
  v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']),
  'US',
)
export const CarDealerIdParamsSchema = v.string()
export const CarDedupParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CarIncludeFinanceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CarIncludeLeaseParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CarLocationCityParamsSchema = v.string()
export const CarLocationCountyParamsSchema = v.string()
export const CarLocationLatitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const CarLocationLongitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const CarLocationSellerNameParamsSchema = v.string()
export const CarLocationStreetParamsSchema = v.string()
export const CarLocationZipParamsSchema = v.string()
export const CarNodedupParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CarPlotParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CarSellerTypeParamsSchema = v.optional(v.string(), 'dealer')
export const CarSourceParamsSchema = v.string()
export const CarTaxonomyVinsParamsSchema = v.string()
export const CarTypeParamsSchema = v.picklist(['new', 'used'])
export const CarUkCountryParamsSchema = v.optional(
  v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']),
  'uk',
)
export const CarVinsParamsSchema = v.string()
export const Carfax1OwnerParamsSchema = v.picklist(['true', 'false'])
export const CarfaxCleanTitleParamsSchema = v.picklist(['true', 'false'])
export const CityParamsSchema = v.string()
export const CityMpgRangeParamsSchema = v.string()
export const ClientFiltersParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    v.union([v.literal(true), v.literal(false)]),
  ),
  'true',
)
export const ColorParamsSchema = v.string()
export const CountryParamsSchema = v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US')
export const CountyParamsSchema = v.string()
export const CylindersParamsSchema = v.string()
export const DealerIdParamsSchema = v.string()
export const DealerNameParamsSchema = v.string()
export const DealerTypeParamsSchema = v.picklist(['franchise', 'independent'])
export const DealershipGroupNameParamsSchema = v.string()
export const Dom180RangeParamsSchema = v.string()
export const DomActiveRangeParamsSchema = v.string()
export const DomRangeParamsSchema = v.string()
export const DoorsParamsSchema = v.string()
export const DrivetrainParamsSchema = v.string()
export const EngineParamsSchema = v.string()
export const EngineAspirationParamsSchema = v.string()
export const EngineBlockParamsSchema = v.string()
export const EngineSizeParamsSchema = v.string()
export const EngineSizeRangeParamsSchema = v.string()
export const ExcludeCertifiedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ExcludeDealerIdsParamsSchema = v.string()
export const ExcludeDealerListingsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ExcludeSourcesParamsSchema = v.string()
export const ExcludeWriteOffCategoryParamsSchema = v.string()
export const ExpiredParamsSchema = v.picklist(['true', 'false'])
export const ExteriorColorParamsSchema = v.string()
export const FacetMinCountParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const FacetSortParamsSchema = v.optional(v.picklist(['count', 'index']), 'count')
export const FacetsParamsSchema = v.string()
export const FcaStatusParamsSchema = v.string()
export const FinanceDownPaymentParamsSchema = v.string()
export const FinanceDownPaymentPerParamsSchema = v.string()
export const FinanceEmpParamsSchema = v.string()
export const FinanceLoanAprParamsSchema = v.string()
export const FinanceLoanTermParamsSchema = v.string()
export const FirstSeenAtMcDaysParamsSchema = v.string()
export const FirstSeenAtMcRangeParamsSchema = v.string()
export const FirstSeenAtSourceDaysParamsSchema = v.string()
export const FirstSeenAtSourceRangeParamsSchema = v.string()
export const FirstSeenDaysParamsSchema = v.string()
export const FirstSeenRangeParamsSchema = v.string()
export const FreshWaterCapacityParamsSchema = v.string()
export const FuelTypeParamsSchema = v.string()
export const GvwrParamsSchema = v.string()
export const HighValueFeaturesParamsSchema = v.string()
export const HighwayMpgRangeParamsSchema = v.string()
export const IdParamsSchema = v.string()
export const InTransitParamsSchema = v.picklist(['true', 'false'])
export const IncludeNonVinListingsParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const IncludeRelevantLinksParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const InpathFullVinParamsSchema = v.pipe(v.string(), v.minCodePoints(10))
export const InpathVrmParamsSchema = v.string()
export const InsuranceGroupParamsSchema = v.string()
export const InteriorColorParamsSchema = v.string()
export const InventoryCountRangeParamsSchema = v.string()
export const InventoryTypeParamsSchema = v.picklist(['used', 'new'])
export const InventoryUrlParamsSchema = v.string()
export const LastSeenDaysParamsSchema = v.string()
export const LastSeenRangeParamsSchema = v.string()
export const LatitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const LeaseDownPaymentParamsSchema = v.string()
export const LeaseEmpParamsSchema = v.string()
export const LeaseTermParamsSchema = v.string()
export const ListingCountRangeParamsSchema = v.string()
export const LongitudeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const MakeParamsSchema = v.string()
export const MatchParamsSchema = v.string()
export const MilesRangeParamsSchema = v.string()
export const MinPhotoLinksParamsSchema = v.string()
export const MinPhotoLinksCachedParamsSchema = v.string()
export const MmParamsSchema = v.string()
export const ModelParamsSchema = v.string()
export const ModelOParamsSchema = v.string()
export const MsaCodeParamsSchema = v.string()
export const MsrpRangeParamsSchema = v.string()
export const NhtsaRecallNumberParamsSchema = v.string()
export const NonDefaultCountryParamsSchema = v.picklist([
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
export const NumOwnersParamsSchema = v.string()
export const NumberOfAwningsParamsSchema = v.string()
export const OwnedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PhotoLinksParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PhotoLinksCachedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PostalCodeParamsSchema = v.string()
export const PowertrainTypeParamsSchema = v.string()
export const PriceChangeParamsSchema = v.picklist(['positive', 'negative'])
export const PriceChangeRangeParamsSchema = v.string()
export const PriceRangeParamsSchema = v.string()
export const RadiusParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
  v.minValue(0),
  v.maxValue(7000),
)
export const RangeFacetsParamsSchema = v.string()
export const RankMilesRangeParamsSchema = v.optional(v.string(), '1-')
export const RankPriceRangeParamsSchema = v.optional(v.string(), '1-')
export const RowsParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const SearchTextParamsSchema = v.string()
export const SeatingCapacityParamsSchema = v.string()
export const SleepsParamsSchema = v.string()
export const SortByParamsSchema = v.string()
export const SortOrderParamsSchema = v.picklist(['asc', 'desc', 'ASC', 'DESC'])
export const SourceParamsSchema = v.string()
export const StartParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const StateParamsSchema = v.string()
export const StatsParamsSchema = v.string()
export const StockNoParamsSchema = v.string()
export const TransmissionParamsSchema = v.string()
export const TrimParamsSchema = v.string()
export const TrimOParamsSchema = v.string()
export const TrimRParamsSchema = v.string()
export const UkCityMpgRangeParamsSchema = v.string()
export const UkCombinedMpgRangeParamsSchema = v.string()
export const UkHighwayMpgRangeParamsSchema = v.string()
export const UvcIdParamsSchema = v.string()
export const VariantParamsSchema = v.string()
export const VehicleTypeParamsSchema = v.string()
export const VinParamsSchema = v.string()
export const VrmParamsSchema = v.string()
export const WriteOffCategoryParamsSchema = v.string()
export const YearParamsSchema = v.pipe(v.string(), v.minCodePoints(4))
export const YearRangeParamsSchema = v.string()
export const YmmParamsSchema = v.string()
export const YmmtParamsSchema = v.string()
export const ZipParamsSchema = v.string()

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: CarRankRequestSchema } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}

export const getCarDealerInventoryActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    vin: v.optional(v.string()),
    source: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    mm: v.optional(v.string()),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealership_group_name: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    inventory_count_range: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    seating_capacity: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    powertrain_type: v.optional(v.string()),
    min_photo_links: v.optional(v.string()),
    min_photo_links_cached: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const getCarRecallVinHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) }),
  query: v.partial(
    v.object({
      api_key: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: SearchResponseSchema,
})

export const getClientConfigureGetHandler = defineHandler({
  query: v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
})

export const postClientConfigureSetHandler = defineHandler({
  query: v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
  form: v.object({ csvfile: v.pipe(v.file(), v.description('csv file with filters')) }),
})

export const getCrmCheckCarVinHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) }),
  query: v.object({
    api_key: v.optional(v.string()),
    sale_date: v.pipe(v.string(), v.minCodePoints(8)),
  }),
  response: CRMResponseSchema,
})

export const getDealerCarUkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DealerSchema,
})

export const getDealerCarIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DealerSchema,
})

export const getDealerHeavyEquipmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DealerSchema,
})

export const getDealerMotorcycleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DealerSchema,
})

export const getDealerRvIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DealerSchema,
})

export const getDealersCarHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    country: v.optional(
      v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
    ),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    listing_count_range: v.optional(v.string()),
    inventory_url: v.optional(v.string()),
    zip: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
  }),
  response: DealersResponseSchema,
})

export const getDealersCarUkHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    country: v.optional(
      v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
    ),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    city: v.optional(v.string()),
    county: v.optional(v.string()),
    listing_count_range: v.optional(v.string()),
    inventory_url: v.optional(v.string()),
    postal_code: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
  }),
  response: DealersResponseSchema,
})

export const getDealersHeavyEquipmentHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    country: v.optional(
      v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
    ),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    listing_count_range: v.optional(v.string()),
    inventory_url: v.optional(v.string()),
    zip: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
  }),
  response: DealersResponseSchema,
})

export const getDealersMotorcycleHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    country: v.optional(
      v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
    ),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    listing_count_range: v.optional(v.string()),
    inventory_url: v.optional(v.string()),
    zip: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
  }),
  response: DealersResponseSchema,
})

export const getDealersRvHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    country: v.optional(
      v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
    ),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    listing_count_range: v.optional(v.string()),
    inventory_url: v.optional(v.string()),
    zip: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
  }),
  response: DealersResponseSchema,
})

export const getDecodeCarEpiVinSpecsHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: BuildSchema,
})

export const getDecodeCarNeovinVinSpecsHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) }),
  query: v.object({
    api_key: v.optional(v.string()),
    include_generic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_decode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: NeoVINSchema,
})

export const getDecodeCarVinSpecsHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(17)) }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: BuildSchema,
})

export const getHistoryCarUkVrmHandler = defineHandler({
  param: v.object({ vrm: v.string() }),
  query: v.partial(
    v.object({
      api_key: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      include_duplicates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
    }),
  ),
  response: v.array(HistoricalListingSchema),
})

export const getHistoryCarVinHandler = defineHandler({
  param: v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) }),
  query: v.partial(
    v.object({
      api_key: v.string(),
      fields: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      include_duplicates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
    }),
  ),
  response: v.array(HistoricalListingSchema),
})

export const getImageCacheCarListingIDImageIDHandler = defineHandler({
  param: v.object({ listingID: v.string(), imageID: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: CacheImageResponseSchema,
})

export const getListingCarAuctionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ListingSchema,
})

export const getListingCarAuctionIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingCarAuctionIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ListingMediaSchema,
})

export const getListingCarFsboIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ListingSchema,
})

export const getListingCarFsboIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingCarFsboIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ListingMediaSchema,
})

export const getListingCarUkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ListingSchema,
})

export const getListingCarUkIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingCarUkIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ListingMediaSchema,
})

export const getListingCarIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ListingSchema,
})

export const getListingCarIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingCarIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ListingMediaSchema,
})

export const getListingHeavyEquipmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: HeavyEquipmentsListingSchema,
})

export const getListingHeavyEquipmentIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingHeavyEquipmentIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingMediaSchema,
})

export const getListingMotorcycleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: MotorcycleListingSchema,
})

export const getListingMotorcycleIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingMotorcycleIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingMediaSchema,
})

export const getListingRvUkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: RVListingSchema,
})

export const getListingRvUkIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingRvUkIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingMediaSchema,
})

export const getListingRvIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: RVListingSchema,
})

export const getListingRvIdExtraHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingExtraAttributesSchema,
})

export const getListingRvIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ api_key: v.string() })),
  response: ListingMediaSchema,
})

export const getMdsCarHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    vin: v.optional(v.pipe(v.string(), v.minCodePoints(10))),
    exact: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    zip: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    debug: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    include_sold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US'),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    source: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    dealership_group_name: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    engine_size_range: v.optional(v.string()),
  }),
  response: MdsSchema,
})

export const getPopularCarsHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    state: v.optional(v.string()),
    city_state: v.optional(v.string()),
    car_type: v.picklist(['new', 'used']),
    country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
  }),
  response: PopularCarsSchema,
})

export const getPredictCarPriceHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    vin: v.optional(v.string()),
    car_type: v.picklist(['used', 'new']),
    year: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    is_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    carfax_1_owner: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    carfax_clean_title: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    transmission: v.optional(v.picklist(['Manual', 'Automatic'])),
    drivetrain: v.optional(v.picklist(['4WD', 'AWD', 'FWD', 'RWD'])),
    engine_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    engine_block: v.optional(v.picklist(['I', 'V', 'H'])),
    cylinders: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    doors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    highway_mpg: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    city_mpg: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    miles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    zip: v.optional(v.string()),
    country: v.optional(v.picklist(['us', 'ca']), 'us'),
  }),
  response: PricePredictionSchema,
})

export const getPredictCarUkFmvHandler = defineHandler({
  query: v.partial(
    v.object({
      api_key: v.string(),
      vrm: v.string(),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      make: v.string(),
      model: v.string(),
      variant: v.string(),
      miles: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      postal_code: v.string(),
      radius: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FareValueSchema,
})

export const getPredictCarUkPriceHandler = defineHandler({
  query: v.partial(
    v.object({
      api_key: v.string(),
      vrm: v.string(),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      make: v.string(),
      model: v.string(),
      trim: v.string(),
      base_exterior_color: v.string(),
      transmission: v.picklist(['Manual', 'Automatic']),
      drivetrain: v.string(),
      engine_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cylinders: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      doors: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fuel_type: v.string(),
      highway_mpg: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      city_mpg: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      combined_mpg: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      miles: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      zip: v.string(),
    }),
  ),
  response: PricePredictionSchema,
})

export const getSalesCarHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used']), 'used'),
    make: v.optional(v.string()),
    mm: v.optional(v.string()),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    taxonomy_vin: v.optional(v.string()),
    state: v.optional(v.string()),
    city_state: v.optional(v.string()),
    vin: v.optional(v.string()),
    country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
  }),
  response: SalesSchema,
})

export const getSearchCarActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    mm: v.optional(v.string()),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    source: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    inventory_count_range: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    seating_capacity: v.optional(v.string()),
    powertrain_type: v.optional(v.string()),
    price_change: v.optional(v.picklist(['positive', 'negative'])),
    price_change_range: v.optional(v.string()),
    active_inventory_date_range: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    high_value_features: v.optional(v.string()),
    min_photo_links: v.optional(v.string()),
    min_photo_links_cached: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const postSearchCarActiveRankHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string(), '1-'),
    price_range: v.optional(v.string(), '1-'),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  json: CarRankRequestSchema,
  response: CarRankResponseSchema,
})

export const postSearchCarActiveRankListingsHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: CarRankRequestSchema,
  response: CarRankResponseSchema,
})

export const getSearchCarAuctionActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    mm: v.optional(v.string()),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    inventory_count_range: v.optional(v.string()),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    title_type: v.optional(v.picklist(['clean', 'salvage'])),
    seating_capacity: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    min_photo_links: v.optional(v.string()),
    min_photo_links_cached: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarAutoCompleteHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.picklist([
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
    input: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US'),
    car_type: v.optional(v.picklist(['new', 'used'])),
    include_non_vin_listings: v.optional(v.picklist(['true', 'false']), 'false'),
    ignore_case: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    term_counts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_by: v.optional(v.picklist(['index', 'count']), 'index'),
    seller_type: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    inventory_count_range: v.optional(v.string()),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    facet_min_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchCarFsboActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    mm: v.optional(v.string()),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    inventory_count_range: v.optional(v.string()),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    exclude_dealer_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    seating_capacity: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    min_photo_links: v.optional(v.string()),
    min_photo_links_cached: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarIncentiveOemHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    offer_type: v.optional(v.picklist(['lease', 'finance', 'cash'])),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    msrp: v.optional(v.string()),
    apr: v.optional(v.string()),
    monthly: v.optional(v.string()),
    monthly_per_thousand: v.optional(v.string()),
    down_payment: v.optional(v.string()),
    due_at_signing: v.optional(v.string()),
    security_deposit: v.optional(v.string()),
    disposition_fee: v.optional(v.string()),
    acquisition_fee: v.optional(v.string()),
    duration: v.optional(v.string()),
    dealer_contribution: v.optional(v.string()),
    mileage_charge: v.optional(v.string()),
    mileage_charge_limit: v.optional(v.string()),
    cashback_amount: v.optional(v.string()),
    cashback_target_group: v.optional(v.string()),
    lease_end_purchase_option: v.optional(v.string()),
    net_capitalised_cost: v.optional(v.string()),
    gross_capitalised_cost: v.optional(v.string()),
    total_monthly_payment: v.optional(v.string()),
    zip: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US'),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    search_text: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarRecentsHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(100),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    vin: v.optional(v.string()),
    source: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealership_group_name: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    sold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expired: v.optional(v.picklist(['true', 'false'])),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    seating_capacity: v.optional(v.string()),
    active_inventory_date_range: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    price_change_range: v.optional(v.string()),
  }),
  response: SearchResponseSchema,
})

export const getSearchCarUkActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    postal_code: v.optional(v.string()),
    zip: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used'])),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    year_range: v.optional(v.string()),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    variant: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    body_type: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    msa_code: v.optional(v.string()),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(
      v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']),
      'uk',
    ),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    county: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    stock_no: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    co2_emissions: v.optional(v.string()),
    insurance_group: v.optional(v.string()),
    vehicle_registration_mark: v.optional(v.string()),
    vehicle_registration_date_range: v.optional(v.string()),
    num_owners: v.optional(v.string()),
    inventory_count_range: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    exclude_dealer_ids: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cylinders: v.optional(v.string()),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    write_off_category: v.optional(v.string()),
    exclude_write_off_category: v.optional(v.string()),
    fca_status: v.optional(v.string()),
    seating_capacity: v.optional(v.string()),
    vrm: v.optional(v.string()),
    powertrain_type: v.optional(v.string()),
    client_filters: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
      'true',
    ),
    boost: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
      'true',
    ),
    car_location_seller_name: v.optional(v.string()),
    car_location_street: v.optional(v.string()),
    car_location_city: v.optional(v.string()),
    car_location_county: v.optional(v.string()),
    car_location_zip: v.optional(v.string()),
    car_location_latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    car_location_longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price_change: v.optional(v.picklist(['positive', 'negative'])),
    price_change_range: v.optional(v.string()),
    active_inventory_date_range: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    uvc_id: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    combined_mpg_range: v.optional(v.string()),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    min_photo_links: v.optional(v.string()),
    min_photo_links_cached: v.optional(v.string()),
  }),
  response: UKSearchResponseSchema,
})

export const getSearchCarUkRecentsHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    append_api_key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(100),
      ),
    ),
    zip: v.optional(v.string()),
    include_lease: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_finance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lease_term: v.optional(v.string()),
    lease_down_payment: v.optional(v.string()),
    lease_emp: v.optional(v.string()),
    finance_loan_term: v.optional(v.string()),
    finance_loan_apr: v.optional(v.string()),
    finance_emp: v.optional(v.string()),
    finance_down_payment: v.optional(v.string()),
    finance_down_payment_per: v.optional(v.string()),
    car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
    carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
    carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
    year_range: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    vin: v.optional(v.string()),
    source: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    vins: v.optional(v.string()),
    taxonomy_vins: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    match: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    transmission: v.optional(v.string()),
    doors: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_aspiration: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    highway_mpg_range: v.optional(v.string()),
    city_mpg_range: v.optional(v.string()),
    combined_mpg_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    price_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    dom_range: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    first_seen_at_source_range: v.optional(v.string()),
    first_seen_at_mc_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    first_seen_at_source_days: v.optional(v.string()),
    first_seen_at_mc_days: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include_non_vin_listings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    country: v.optional(
      v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']),
      'uk',
    ),
    plot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nodedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dedup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    owned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealership_group_name: v.optional(v.string()),
    trim_o: v.optional(v.string()),
    trim_r: v.optional(v.string()),
    dom_active_range: v.optional(v.string()),
    dom_180_range: v.optional(v.string()),
    exclude_certified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fuel_type: v.optional(v.string()),
    dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
    photo_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    photo_links_cached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    stock_no: v.optional(v.string()),
    sold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_relevant_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expired: v.optional(v.picklist(['true', 'false'])),
    exclude_dealer_ids: v.optional(v.string()),
    exclude_sources: v.optional(v.string()),
    in_transit: v.optional(v.picklist(['true', 'false'])),
    seating_capacity: v.optional(v.string()),
    insurance_group: v.optional(v.string()),
    vrm: v.optional(v.string()),
    num_owners: v.optional(v.string()),
    variant: v.optional(v.string()),
    postal_code: v.optional(v.string()),
    write_off_category: v.optional(v.string()),
    fca_status: v.optional(v.string()),
    active_inventory_date_range: v.optional(v.string()),
    engine_size_range: v.optional(v.string()),
    price_change_range: v.optional(v.string()),
  }),
  response: UKSearchResponseSchema,
})

export const getSearchHeavyEquipmentActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    price_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    search_text: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    stock_no: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    body_type: v.optional(v.string()),
    category: v.optional(v.string()),
    sub_category: v.optional(v.string()),
    hours_used_range: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    zip: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
  }),
  response: HeavyEquipmentsSearchResponseSchema,
})

export const getSearchHeavyEquipmentAutoCompleteHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.picklist([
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
    input: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    color: v.optional(v.string()),
    engine: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    ignore_case: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    term_counts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_by: v.optional(v.picklist(['index', 'count']), 'index'),
    seller_type: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    facet_min_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchMotorcycleActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    price_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    search_text: v.optional(v.string()),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    vin: v.optional(v.string()),
    taxonomy_vin: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    stock_no: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    color: v.optional(v.string()),
    body_type: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    engine: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    zip: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
  }),
  response: MotorcycleSearchResponseSchema,
})

export const getSearchMotorcycleAutoCompleteHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.picklist([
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
    input: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    color: v.optional(v.string()),
    engine: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    ignore_case: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    term_counts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_by: v.optional(v.picklist(['index', 'count']), 'index'),
    seller_type: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    facet_min_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchRvActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    price_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    year_range: v.optional(v.string()),
    search_text: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    model_o: v.optional(v.string()),
    vin: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    stock_no: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    engine: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    class: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    zip: v.optional(v.string()),
    msa_code: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    slideouts: v.optional(v.string()),
    length_range: v.optional(v.string()),
    length: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    seating_capacity: v.optional(v.string()),
    fresh_water_capacity: v.optional(v.string()),
    sleeps: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    number_of_awnings: v.optional(v.string()),
    doors: v.optional(v.string()),
    gvwr: v.optional(v.string()),
  }),
  response: RVSearchResponseSchema,
})

export const getSearchRvAutoCompleteHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.picklist([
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
    input: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    color: v.optional(v.string()),
    engine: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    ignore_case: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    term_counts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_by: v.optional(v.picklist(['index', 'count']), 'index'),
    seller_type: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    zip: v.optional(v.string()),
    facet_min_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: SearchAutoCompleteResponseSchema,
})

export const getSearchRvUkActiveHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    price_range: v.optional(v.string()),
    miles_range: v.optional(v.string()),
    msrp_range: v.optional(v.string()),
    year_range: v.optional(v.string()),
    search_text: v.optional(v.string()),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(7000),
      ),
    ),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    vin: v.optional(v.string()),
    source: v.optional(v.string()),
    dealer_name: v.optional(v.string()),
    dealer_id: v.optional(v.string()),
    exterior_color: v.optional(v.string()),
    interior_color: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    category: v.optional(v.string()),
    state: v.optional(v.string()),
    city: v.optional(v.string()),
    county: v.optional(v.string()),
    postal_code: v.optional(v.string()),
    zip: v.optional(v.string()),
    sort_by: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    facets: v.optional(v.string()),
    range_facets: v.optional(v.string()),
    facet_sort: v.optional(v.picklist(['count', 'index']), 'count'),
    stats: v.optional(v.string()),
    last_seen_range: v.optional(v.string()),
    first_seen_range: v.optional(v.string()),
    last_seen_days: v.optional(v.string()),
    first_seen_days: v.optional(v.string()),
    base_exterior_color: v.optional(v.string()),
    base_interior_color: v.optional(v.string()),
    seating_capacity: v.optional(v.string()),
    cylinders: v.optional(v.string()),
    doors: v.optional(v.string()),
    mtplm: v.optional(v.string()),
    sub_category: v.optional(v.string()),
    availability_status: v.optional(v.string()),
    berths: v.optional(v.string()),
    inventory_type: v.optional(v.picklist(['used', 'new'])),
    width_range: v.optional(v.string()),
    exterior_length_range: v.optional(v.string()),
    interior_length_range: v.optional(v.string()),
    drive_type: v.optional(v.string()),
    steering: v.optional(v.string()),
    chassis: v.optional(v.string()),
    transmission: v.optional(v.string()),
  }),
  response: UKRVSearchResponseSchema,
})

export const getSpecsCarAutoCompleteHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.picklist([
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
    input: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_block: v.optional(v.string()),
    ignore_case: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    facet_min_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: SpecsAutoCompleteResponseSchema,
})

export const getSpecsCarTermsHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    field: v.string(),
    year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    trim: v.optional(v.string()),
    body_type: v.optional(v.string()),
    body_subtype: v.optional(v.string()),
    vehicle_type: v.optional(v.string()),
    transmission: v.optional(v.string()),
    drivetrain: v.optional(v.string()),
    fuel_type: v.optional(v.string()),
    engine: v.optional(v.string()),
    engine_size: v.optional(v.string()),
    engine_block: v.optional(v.string()),
  }),
  response: SpecsAutoCompleteResponseSchema,
})

export const getStatsCarHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    country: v.optional(v.picklist(['us', 'ca']), 'us'),
    car_type: v.optional(v.picklist(['new', 'used']), 'used'),
    ymm: v.optional(v.string()),
    ymmt: v.optional(v.string()),
    taxonomy_vin: v.optional(v.string()),
    vin: v.optional(v.string()),
    state: v.optional(v.string()),
    city_state: v.optional(v.string()),
  }),
  response: DailyStatsSchema,
})
