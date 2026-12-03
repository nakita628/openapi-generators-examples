import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AveragesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Averages' }),
)

export type Averages = v.InferOutput<typeof AveragesSchema>

export const BuildSchema = v.pipe(
  v.pipe(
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
        highway_mpg: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Highway Mileage in MPG'),
        ),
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
  ),
  v.metadata({ ref: 'Build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const NestDealerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NestDealer' }),
)

export type NestDealer = v.InferOutput<typeof NestDealerSchema>

export const ListingFinanceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListingFinance' }),
)

export type ListingFinance = v.InferOutput<typeof ListingFinanceSchema>

export const ListingLeaseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListingLease' }),
)

export type ListingLease = v.InferOutput<typeof ListingLeaseSchema>

export const ListingNestMediaSchema = v.pipe(
  v.partial(
    v.object({
      photo_links: v.pipe(v.array(v.string()), v.description('A list of photo urls for the car')),
      photo_links_cached: v.pipe(
        v.array(v.string()),
        v.description('A list of cached photo urls for the car'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListingNestMedia' }),
)

export type ListingNestMedia = v.InferOutput<typeof ListingNestMediaSchema>

export const BaseListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BaseListing' }),
)

export type BaseListing = v.InferOutput<typeof BaseListingSchema>

export const SalesStatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SalesStats' }),
)

export type SalesStats = v.InferOutput<typeof SalesStatsSchema>

export const BasePopularSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BasePopular' }),
)

export type BasePopular = v.InferOutput<typeof BasePopularSchema>

export const CRMResponseSchema = v.pipe(
  v.partial(
    v.object({
      for_sale: v.pipe(
        v.string(),
        v.description(
          'Boolean to indicate whether given vin has had listing after given date or not',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CRMResponse' }),
)

export type CRMResponse = v.InferOutput<typeof CRMResponseSchema>

export const CacheImageResponseSchema = v.pipe(
  v.pipe(v.file(), v.description('Cached JPEG image')),
  v.metadata({ ref: 'CacheImageResponse' }),
)

export type CacheImageResponse = v.InferOutput<typeof CacheImageResponseSchema>

export const ListingNestExtraAttributesSchema = v.pipe(
  v.partial(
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
      features: v.pipe(
        v.array(v.string()),
        v.description('List of Features available with the car'),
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
  ),
  v.metadata({ ref: 'ListingNestExtraAttributes' }),
)

export type ListingNestExtraAttributes = v.InferOutput<typeof ListingNestExtraAttributesSchema>

export const ListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Listing' }),
)

export type Listing = v.InferOutput<typeof ListingSchema>

export const CarListingRankSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ranked_listing: v.object({}) })),
    v.description('Ranking query response'),
  ),
  v.metadata({ ref: 'CarListingRank' }),
)

export type CarListingRank = v.InferOutput<typeof CarListingRankSchema>

export const CarLocationSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('City of the car')),
      county: v.pipe(v.string(), v.description('County of the car')),
      latitude: v.pipe(v.string(), v.description('Latitude component of car location')),
      longitude: v.pipe(v.string(), v.description('Longitude component of car location')),
      seller_name: v.pipe(v.string(), v.description('Seller name of the car')),
      street: v.pipe(v.string(), v.description('Street address of the car')),
      zip: v.pipe(v.string(), v.description('Zip/Postal code of the car')),
    }),
  ),
  v.metadata({ ref: 'CarLocation' }),
)

export type CarLocation = v.InferOutput<typeof CarLocationSchema>

export const CarRankCriteriaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CarRankCriteria' }),
)

export type CarRankCriteria = v.InferOutput<typeof CarRankCriteriaSchema>

export const CarRankRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listing_ids: v.array(v.pipe(v.string(), v.description('MC active listing id'))),
        ranking_criteria: v.object({}),
      }),
    ),
    v.description('Ranking query request'),
  ),
  v.metadata({ ref: 'CarRankRequest' }),
)

export type CarRankRequest = v.InferOutput<typeof CarRankRequestSchema>

export const CarRankResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CarRankResponse' }),
)

export type CarRankResponse = v.InferOutput<typeof CarRankResponseSchema>

export const FacetItemSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Facet item count')),
      item: v.pipe(v.string(), v.description('Facet item')),
    }),
  ),
  v.metadata({ ref: 'FacetItem' }),
)

export type FacetItem = v.InferOutput<typeof FacetItemSchema>

export const CarSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CarSearchFacets' }),
)

export type CarSearchFacets = v.InferOutput<typeof CarSearchFacetsSchema>

export const RangeFacetItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RangeFacetItem' }),
)

export type RangeFacetItem = v.InferOutput<typeof RangeFacetItemSchema>

export const CarSearchRangeFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CarSearchRangeFacets' }),
)

export type CarSearchRangeFacets = v.InferOutput<typeof CarSearchRangeFacetsSchema>

export const StatsItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StatsItem' }),
)

export type StatsItem = v.InferOutput<typeof StatsItemSchema>

export const CarSearchStatsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CarSearchStats' }),
)

export type CarSearchStats = v.InferOutput<typeof CarSearchStatsSchema>

export const ClientFiltersRequestSchema = v.pipe(
  v.pipe(
    v.object({
      list: v.array(v.pipe(v.string(), v.description('List of string values for given field'))),
    }),
    v.description('A client filters request'),
  ),
  v.metadata({ ref: 'ClientFiltersRequest' }),
)

export type ClientFiltersRequest = v.InferOutput<typeof ClientFiltersRequestSchema>

export const ComparisonPointSchema = v.pipe(
  v.partial(
    v.object({
      dealer_indicator: v.pipe(v.string(), v.description('Deal Indicator')),
      fair_deal_price: v.pipe(v.number(), v.description('Fair Deal Price')),
      similar_vehicles_count: v.pipe(v.number(), v.description('Similar Vehicles Count')),
      vin_price: v.pipe(v.number(), v.description('Price for Vin')),
    }),
  ),
  v.metadata({ ref: 'ComparisonPoint' }),
)

export type ComparisonPoint = v.InferOutput<typeof ComparisonPointSchema>

export const CompetitorsCarDetailsSchema = v.pipe(
  v.partial(
    v.object({
      avg_market_value: v.pipe(v.string(), v.description('Estimated market value')),
      miles: v.pipe(v.string(), v.description('mileage of car')),
      name: v.pipe(v.string(), v.description('Current car name')),
      price: v.pipe(v.string(), v.description('price of car')),
    }),
  ),
  v.metadata({ ref: 'CompetitorsCarDetails' }),
)

export type CompetitorsCarDetails = v.InferOutput<typeof CompetitorsCarDetailsSchema>

export const CompetitorsSameCarsSchema = v.pipe(
  v.partial(
    v.object({
      avg_market_value: v.pipe(
        v.number(),
        v.description('Estimated market value of year make model combination'),
      ),
      avg_miles: v.pipe(v.number(), v.description('Mileage of year make model combination')),
      avg_price: v.pipe(v.number(), v.description('Price of year make model combination')),
      name: v.pipe(v.string(), v.description('ymm_comb_name')),
    }),
  ),
  v.metadata({ ref: 'CompetitorsSameCars' }),
)

export type CompetitorsSameCars = v.InferOutput<typeof CompetitorsSameCarsSchema>

export const CompetitorsSimilarCarsSchema = v.pipe(
  v.partial(
    v.object({
      avg_market_value: v.pipe(
        v.number(),
        v.description('Average market value of year make model combination'),
      ),
      avg_miles: v.pipe(
        v.number(),
        v.description('Average mileage of year make model combination'),
      ),
      avg_price: v.pipe(v.number(), v.description('Average price of year make model combination')),
      name: v.pipe(v.string(), v.description('ymm_comb_name')),
    }),
  ),
  v.metadata({ ref: 'CompetitorsSimilarCars' }),
)

export type CompetitorsSimilarCars = v.InferOutput<typeof CompetitorsSimilarCarsSchema>

export const CompetitorsPointSchema = v.pipe(
  v.partial(
    v.object({
      current_car: CompetitorsCarDetailsSchema,
      same_car_models: v.array(CompetitorsSameCarsSchema),
      similar_car_models: v.array(CompetitorsSimilarCarsSchema),
    }),
  ),
  v.metadata({ ref: 'CompetitorsPoint' }),
)

export type CompetitorsPoint = v.InferOutput<typeof CompetitorsPointSchema>

export const DailyStatsNestedJsonSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DailyStatsNestedJson' }),
)

export type DailyStatsNestedJson = v.InferOutput<typeof DailyStatsNestedJsonSchema>

export const DailyStatsSchema = v.pipe(
  v.partial(
    v.object({
      dom: DailyStatsNestedJsonSchema,
      miles_stats: DailyStatsNestedJsonSchema,
      price_stats: DailyStatsNestedJsonSchema,
      units_for_sale: v.pipe(
        v.number(),
        v.description('Number of units of this car for sale on the market'),
      ),
    }),
  ),
  v.metadata({ ref: 'DailyStats' }),
)

export type DailyStats = v.InferOutput<typeof DailyStatsSchema>

export const DealerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Dealer' }),
)

export type Dealer = v.InferOutput<typeof DealerSchema>

export const DealerLandingPageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DealerLandingPage' }),
)

export type DealerLandingPage = v.InferOutput<typeof DealerLandingPageSchema>

export const RatingComponentsSchema = v.pipe(
  v.partial(
    v.object({
      actual_rating: v.pipe(v.number(), v.description('rating of car on that condition')),
      rating_condition: v.pipe(v.string(), v.description('Specifices rating condition parameter')),
    }),
  ),
  v.metadata({ ref: 'RatingComponents' }),
)

export type RatingComponents = v.InferOutput<typeof RatingComponentsSchema>

export const DealerRatingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DealerRating' }),
)

export type DealerRating = v.InferOutput<typeof DealerRatingSchema>

export const ReviewComponentsSchema = v.pipe(
  v.partial(
    v.object({
      actual_review: v.pipe(v.string(), v.description('review of car given by current user')),
      user_name: v.pipe(v.string(), v.description('Name of user who has given review')),
      user_rating: v.pipe(
        v.number(),
        v.description('rating for dealer given by user ranging from 1-5'),
      ),
    }),
  ),
  v.metadata({ ref: 'ReviewComponents' }),
)

export type ReviewComponents = v.InferOutput<typeof ReviewComponentsSchema>

export const DealerReviewSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DealerReview' }),
)

export type DealerReview = v.InferOutput<typeof DealerReviewSchema>

export const DealersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dealers: v.array(DealerSchema),
        num_found: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('number of dealers found'),
        ),
      }),
    ),
    v.description('Dealers Response'),
  ),
  v.metadata({ ref: 'DealersResponse' }),
)

export type DealersResponse = v.InferOutput<typeof DealersResponseSchema>

export const DepreciationStatsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DepreciationStats' }),
)

export type DepreciationStats = v.InferOutput<typeof DepreciationStatsSchema>

export const DepreciationPointSchema = v.pipe(
  v.partial(v.object({ similar_models: v.array(DepreciationStatsSchema) })),
  v.metadata({ ref: 'DepreciationPoint' }),
)

export type DepreciationPoint = v.InferOutput<typeof DepreciationPointSchema>

export const EconomySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Economy' }),
)

export type Economy = v.InferOutput<typeof EconomySchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
      message: v.pipe(v.string(), v.description('Error message')),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FareValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FareValue' }),
)

export type FareValue = v.InferOutput<typeof FareValueSchema>

export const FuelEfficiencySchema = v.pipe(
  v.partial(
    v.object({
      annual_miles: v.pipe(v.number(), v.description('Annual Miles of Car')),
      city_mileage: v.pipe(v.string(), v.description('City Mileage in MPG')),
      combined_mileage: v.pipe(v.string(), v.description('Combined Mileage')),
      highway_mileage: v.pipe(v.string(), v.description('Highway Mileage in MPG')),
      monthly_fuel_expense: v.pipe(v.number(), v.description('Monthly fuel expense')),
    }),
  ),
  v.metadata({ ref: 'FuelEfficiency' }),
)

export type FuelEfficiency = v.InferOutput<typeof FuelEfficiencySchema>

export const GetClientFiltersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        list: v.pipe(v.string(), v.description('Description of operation')),
        status: v.pipe(v.pipe(v.number(), v.integer()), v.description('status code of operation')),
      }),
    ),
    v.description('A client filters response'),
  ),
  v.metadata({ ref: 'GetClientFiltersResponse' }),
)

export type GetClientFiltersResponse = v.InferOutput<typeof GetClientFiltersResponseSchema>

export const HeavyEquipmentsBuildSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HeavyEquipmentsBuild' }),
)

export type HeavyEquipmentsBuild = v.InferOutput<typeof HeavyEquipmentsBuildSchema>

export const HeavyEquipmentsBaseListingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        build: HeavyEquipmentsBuildSchema,
        dealer: NestDealerSchema,
        dist: v.pipe(
          v.number(),
          v.description("Distance of the quipments's location from the specified user lcoation"),
        ),
        dp_url: v.pipe(
          v.string(),
          v.description('Details Page url of the specific heavy equipment'),
        ),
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
        msrp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('MSRP for the heavy equipment'),
        ),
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
  ),
  v.metadata({ ref: 'HeavyEquipmentsBaseListing' }),
)

export type HeavyEquipmentsBaseListing = v.InferOutput<typeof HeavyEquipmentsBaseListingSchema>

export const RVBuildSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RVBuild' }),
)

export type RVBuild = v.InferOutput<typeof RVBuildSchema>

export const HeavyEquipmentsListingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        build: RVBuildSchema,
        dealer: NestDealerSchema,
        dp_url: v.pipe(
          v.string(),
          v.description('Details Page url of the specific heavy equipment'),
        ),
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
        msrp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('MSRP for the heavy equipment'),
        ),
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
  ),
  v.metadata({ ref: 'HeavyEquipmentsListing' }),
)

export type HeavyEquipmentsListing = v.InferOutput<typeof HeavyEquipmentsListingSchema>

export const HeavyEquipmentsSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HeavyEquipmentsSearchFacets' }),
)

export type HeavyEquipmentsSearchFacets = v.InferOutput<typeof HeavyEquipmentsSearchFacetsSchema>

export const HeavyEquipmentsSearchRangeFacetsSchema = v.pipe(
  v.partial(v.object({ hours_used: v.object({}), miles: v.object({}), price: v.object({}) })),
  v.metadata({ ref: 'HeavyEquipmentsSearchRangeFacets' }),
)

export type HeavyEquipmentsSearchRangeFacets = v.InferOutput<
  typeof HeavyEquipmentsSearchRangeFacetsSchema
>

export const HeavyEquipmentsSearchStatsSchema = v.pipe(
  v.partial(
    v.object({ hours_used: StatsItemSchema, miles: StatsItemSchema, price: StatsItemSchema }),
  ),
  v.metadata({ ref: 'HeavyEquipmentsSearchStats' }),
)

export type HeavyEquipmentsSearchStats = v.InferOutput<typeof HeavyEquipmentsSearchStatsSchema>

export const HeavyEquipmentsSearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HeavyEquipmentsSearchResponse' }),
)

export type HeavyEquipmentsSearchResponse = v.InferOutput<
  typeof HeavyEquipmentsSearchResponseSchema
>

export const HistoricalListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HistoricalListing' }),
)

export type HistoricalListing = v.InferOutput<typeof HistoricalListingSchema>

export const ListingDebugAttributesSchema = v.pipe(
  v.partial(
    v.object({
      cycle_id: v.pipe(v.number(), v.description('Cycle id')),
      robot_id: v.pipe(v.number(), v.description('Robot id')),
      scraped_at: v.pipe(v.string(), v.description('Scraped date and time')),
      taxonomy_vin: v.pipe(v.string(), v.description('Taxonomy vin')),
      template_id: v.pipe(v.number(), v.description('Template id')),
      user_id: v.pipe(v.number(), v.description('User id')),
    }),
  ),
  v.metadata({ ref: 'ListingDebugAttributes' }),
)

export type ListingDebugAttributes = v.InferOutput<typeof ListingDebugAttributesSchema>

export const ListingExtraAttributesSchema = v.pipe(
  v.partial(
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
      features: v.pipe(
        v.array(v.string()),
        v.description('List of Features available with the car'),
      ),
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
  ),
  v.metadata({ ref: 'ListingExtraAttributes' }),
)

export type ListingExtraAttributes = v.InferOutput<typeof ListingExtraAttributesSchema>

export const ListingMediaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListingMedia' }),
)

export type ListingMedia = v.InferOutput<typeof ListingMediaSchema>

export const ListingVDPSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListingVDP' }),
)

export type ListingVDP = v.InferOutput<typeof ListingVDPSchema>

export const LocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const MakeModelSchema = v.pipe(
  v.partial(v.object({ make: v.string(), model: v.string() })),
  v.metadata({ ref: 'MakeModel' }),
)

export type MakeModel = v.InferOutput<typeof MakeModelSchema>

export const MdsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Mds' }),
)

export type Mds = v.InferOutput<typeof MdsSchema>

export const MotorcycleBuildSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotorcycleBuild' }),
)

export type MotorcycleBuild = v.InferOutput<typeof MotorcycleBuildSchema>

export const MotorcycleBaseListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotorcycleBaseListing' }),
)

export type MotorcycleBaseListing = v.InferOutput<typeof MotorcycleBaseListingSchema>

export const MotorcycleListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotorcycleListing' }),
)

export type MotorcycleListing = v.InferOutput<typeof MotorcycleListingSchema>

export const MotorcycleSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MotorcycleSearchFacets' }),
)

export type MotorcycleSearchFacets = v.InferOutput<typeof MotorcycleSearchFacetsSchema>

export const MotorcycleSearchRangeFacetsSchema = v.pipe(
  v.partial(v.object({ miles: v.object({}), price: v.object({}) })),
  v.metadata({ ref: 'MotorcycleSearchRangeFacets' }),
)

export type MotorcycleSearchRangeFacets = v.InferOutput<typeof MotorcycleSearchRangeFacetsSchema>

export const MotorcycleSearchStatsSchema = v.pipe(
  v.partial(v.object({ miles: StatsItemSchema, price: StatsItemSchema })),
  v.metadata({ ref: 'MotorcycleSearchStats' }),
)

export type MotorcycleSearchStats = v.InferOutput<typeof MotorcycleSearchStatsSchema>

export const MotorcycleSearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotorcycleSearchResponse' }),
)

export type MotorcycleSearchResponse = v.InferOutput<typeof MotorcycleSearchResponseSchema>

export const NeoVINSchema = v.pipe(
  v.pipe(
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
        delivery_charges: v.pipe(
          v.number(),
          v.description('Manufacturer defined delivery charges'),
        ),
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
          v.description(
            'Calculated combination of the MSRP for the installed options and packages',
          ),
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
  ),
  v.metadata({ ref: 'NeoVIN' }),
)

export type NeoVIN = v.InferOutput<typeof NeoVINSchema>

export const PlotPointSchema = v.pipe(
  v.partial(
    v.object({
      dom: v.pipe(v.number(), v.description('DOM')),
      id: v.pipe(v.string(), v.description('Listing id')),
      miles: v.pipe(v.number(), v.description('Miles')),
      msrp: v.pipe(v.number(), v.description('Msrp')),
      price: v.pipe(v.number(), v.description('Price')),
      seller_name: v.pipe(v.string(), v.description('Seller name')),
      vin: v.pipe(v.string(), v.description('Vin')),
    }),
  ),
  v.metadata({ ref: 'PlotPoint' }),
)

export type PlotPoint = v.InferOutput<typeof PlotPointSchema>

export const PopularCarsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        new_top50: v.pipe(
          v.array(BasePopularSchema),
          v.description('Array of all new top 50 cars'),
        ),
        used_top50: v.pipe(
          v.array(BasePopularSchema),
          v.description('Array of all used top 50 cars'),
        ),
      }),
    ),
    v.description('Top 50 popular cars'),
  ),
  v.metadata({ ref: 'PopularCars' }),
)

export type PopularCars = v.InferOutput<typeof PopularCarsSchema>

export const PopularityItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PopularityItem' }),
)

export type PopularityItem = v.InferOutput<typeof PopularityItemSchema>

export const PredictedSpecsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PredictedSpecs' }),
)

export type PredictedSpecs = v.InferOutput<typeof PredictedSpecsSchema>

export const PricePredictionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PricePrediction' }),
)

export type PricePrediction = v.InferOutput<typeof PricePredictionSchema>

export const RVBaseListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RVBaseListing' }),
)

export type RVBaseListing = v.InferOutput<typeof RVBaseListingSchema>

export const RVListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RVListing' }),
)

export type RVListing = v.InferOutput<typeof RVListingSchema>

export const RVSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RVSearchFacets' }),
)

export type RVSearchFacets = v.InferOutput<typeof RVSearchFacetsSchema>

export const RVSearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RVSearchResponse' }),
)

export type RVSearchResponse = v.InferOutput<typeof RVSearchResponseSchema>

export const SafetyRatingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SafetyRating' }),
)

export type SafetyRating = v.InferOutput<typeof SafetyRatingSchema>

export const SalesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Sales' }),
)

export type Sales = v.InferOutput<typeof SalesSchema>

export const SearchAutoCompleteResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SearchAutoCompleteResponse' }),
)

export type SearchAutoCompleteResponse = v.InferOutput<typeof SearchAutoCompleteResponseSchema>

export const SearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SetClientFiltersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(v.string(), v.description('Description of operation')),
        status: v.pipe(v.pipe(v.number(), v.integer()), v.description('status code of operation')),
      }),
    ),
    v.description('A client filters response'),
  ),
  v.metadata({ ref: 'SetClientFiltersResponse' }),
)

export type SetClientFiltersResponse = v.InferOutput<typeof SetClientFiltersResponseSchema>

export const SpecsAutoCompleteResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SpecsAutoCompleteResponse' }),
)

export type SpecsAutoCompleteResponse = v.InferOutput<typeof SpecsAutoCompleteResponseSchema>

export const TrendPointSchema = v.pipe(
  v.partial(
    v.object({
      dom: v.pipe(v.number(), v.description('Days on Market')),
      miles: v.pipe(v.number(), v.description('Miles')),
      msrp: v.pipe(v.number(), v.description('MSRP')),
      price: v.pipe(v.number(), v.description('Price')),
      units: v.pipe(v.number(), v.description('Units')),
    }),
  ),
  v.metadata({ ref: 'TrendPoint' }),
)

export type TrendPoint = v.InferOutput<typeof TrendPointSchema>

export const UKBaseListingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UKBaseListing' }),
)

export type UKBaseListing = v.InferOutput<typeof UKBaseListingSchema>

export const UKCarSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UKCarSearchFacets' }),
)

export type UKCarSearchFacets = v.InferOutput<typeof UKCarSearchFacetsSchema>

export const UKRVBuildSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UKRVBuild' }),
)

export type UKRVBuild = v.InferOutput<typeof UKRVBuildSchema>

export const UKRVBaseListingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availability_status: v.pipe(
          v.string(),
          v.description('availability_status of the listing'),
        ),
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
  ),
  v.metadata({ ref: 'UKRVBaseListing' }),
)

export type UKRVBaseListing = v.InferOutput<typeof UKRVBaseListingSchema>

export const UKRVSearchFacetsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UKRVSearchFacets' }),
)

export type UKRVSearchFacets = v.InferOutput<typeof UKRVSearchFacetsSchema>

export const UKRVSearchRangeFacetsSchema = v.pipe(
  v.partial(
    v.object({
      exterior_length: v.object({}),
      interior_length: v.object({}),
      miles: v.object({}),
      price: v.object({}),
      width: v.object({}),
    }),
  ),
  v.metadata({ ref: 'UKRVSearchRangeFacets' }),
)

export type UKRVSearchRangeFacets = v.InferOutput<typeof UKRVSearchRangeFacetsSchema>

export const UKRVSearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UKRVSearchResponse' }),
)

export type UKRVSearchResponse = v.InferOutput<typeof UKRVSearchResponseSchema>

export const UKSearchResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UKSearchResponse' }),
)

export type UKSearchResponse = v.InferOutput<typeof UKSearchResponseSchema>

export const VinReportSchema = v.pipe(
  v.partial(
    v.object({
      icon: v.pipe(v.string(), v.description('icon url')),
      some_text: v.pipe(v.string(), v.description('Some descriptional text')),
    }),
  ),
  v.metadata({ ref: 'VinReport' }),
)

export type VinReport = v.InferOutput<typeof VinReportSchema>

export const ActiveInventoryDateRangeParamsSchema = resolver(v.string())
export const ApiKeyParamsSchema = resolver(v.string())
export const AppendApiKeyParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const BaseExteriorColorParamsSchema = resolver(v.string())
export const BaseInteriorColorParamsSchema = resolver(v.string())
export const BodySubtypeParamsSchema = resolver(v.string())
export const BodyTypeParamsSchema = resolver(v.string())
export const BoostParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.union([v.literal(true), v.literal(false)]),
    ),
    'true',
  ),
)
export const CarCarTypeParamsSchema = resolver(v.picklist(['new', 'used', 'certified']))
export const CarCountryParamsSchema = resolver(
  v.optional(v.picklist(['US', 'CA', 'us', 'ca', 'all', 'ALL']), 'US'),
)
export const CarDealerIdParamsSchema = resolver(v.string())
export const CarDedupParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CarIncludeFinanceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CarIncludeLeaseParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CarLocationCityParamsSchema = resolver(v.string())
export const CarLocationCountyParamsSchema = resolver(v.string())
export const CarLocationLatitudeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const CarLocationLongitudeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const CarLocationSellerNameParamsSchema = resolver(v.string())
export const CarLocationStreetParamsSchema = resolver(v.string())
export const CarLocationZipParamsSchema = resolver(v.string())
export const CarNodedupParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CarPlotParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CarSellerTypeParamsSchema = resolver(v.optional(v.string(), 'dealer'))
export const CarSourceParamsSchema = resolver(v.string())
export const CarTaxonomyVinsParamsSchema = resolver(v.string())
export const CarTypeParamsSchema = resolver(v.picklist(['new', 'used']))
export const CarUkCountryParamsSchema = resolver(
  v.optional(v.picklist(['uk', 'england', 'scotland', 'northan ireland', 'wales']), 'uk'),
)
export const CarVinsParamsSchema = resolver(v.string())
export const Carfax1OwnerParamsSchema = resolver(v.picklist(['true', 'false']))
export const CarfaxCleanTitleParamsSchema = resolver(v.picklist(['true', 'false']))
export const CityParamsSchema = resolver(v.string())
export const CityMpgRangeParamsSchema = resolver(v.string())
export const ClientFiltersParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.union([v.literal(true), v.literal(false)]),
    ),
    'true',
  ),
)
export const ColorParamsSchema = resolver(v.string())
export const CountryParamsSchema = resolver(v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US'))
export const CountyParamsSchema = resolver(v.string())
export const CylindersParamsSchema = resolver(v.string())
export const DealerIdParamsSchema = resolver(v.string())
export const DealerNameParamsSchema = resolver(v.string())
export const DealerTypeParamsSchema = resolver(v.picklist(['franchise', 'independent']))
export const DealershipGroupNameParamsSchema = resolver(v.string())
export const Dom180RangeParamsSchema = resolver(v.string())
export const DomActiveRangeParamsSchema = resolver(v.string())
export const DomRangeParamsSchema = resolver(v.string())
export const DoorsParamsSchema = resolver(v.string())
export const DrivetrainParamsSchema = resolver(v.string())
export const EngineParamsSchema = resolver(v.string())
export const EngineAspirationParamsSchema = resolver(v.string())
export const EngineBlockParamsSchema = resolver(v.string())
export const EngineSizeParamsSchema = resolver(v.string())
export const EngineSizeRangeParamsSchema = resolver(v.string())
export const ExcludeCertifiedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ExcludeDealerIdsParamsSchema = resolver(v.string())
export const ExcludeDealerListingsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ExcludeSourcesParamsSchema = resolver(v.string())
export const ExcludeWriteOffCategoryParamsSchema = resolver(v.string())
export const ExpiredParamsSchema = resolver(v.picklist(['true', 'false']))
export const ExteriorColorParamsSchema = resolver(v.string())
export const FacetMinCountParamsSchema = resolver(
  v.pipe(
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
)
export const FacetSortParamsSchema = resolver(v.optional(v.picklist(['count', 'index']), 'count'))
export const FacetsParamsSchema = resolver(v.string())
export const FcaStatusParamsSchema = resolver(v.string())
export const FinanceDownPaymentParamsSchema = resolver(v.string())
export const FinanceDownPaymentPerParamsSchema = resolver(v.string())
export const FinanceEmpParamsSchema = resolver(v.string())
export const FinanceLoanAprParamsSchema = resolver(v.string())
export const FinanceLoanTermParamsSchema = resolver(v.string())
export const FirstSeenAtMcDaysParamsSchema = resolver(v.string())
export const FirstSeenAtMcRangeParamsSchema = resolver(v.string())
export const FirstSeenAtSourceDaysParamsSchema = resolver(v.string())
export const FirstSeenAtSourceRangeParamsSchema = resolver(v.string())
export const FirstSeenDaysParamsSchema = resolver(v.string())
export const FirstSeenRangeParamsSchema = resolver(v.string())
export const FreshWaterCapacityParamsSchema = resolver(v.string())
export const FuelTypeParamsSchema = resolver(v.string())
export const GvwrParamsSchema = resolver(v.string())
export const HighValueFeaturesParamsSchema = resolver(v.string())
export const HighwayMpgRangeParamsSchema = resolver(v.string())
export const IdParamsSchema = resolver(v.string())
export const InTransitParamsSchema = resolver(v.picklist(['true', 'false']))
export const IncludeNonVinListingsParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const IncludeRelevantLinksParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const InpathFullVinParamsSchema = resolver(v.pipe(v.string(), v.minCodePoints(10)))
export const InpathVrmParamsSchema = resolver(v.string())
export const InsuranceGroupParamsSchema = resolver(v.string())
export const InteriorColorParamsSchema = resolver(v.string())
export const InventoryCountRangeParamsSchema = resolver(v.string())
export const InventoryTypeParamsSchema = resolver(v.picklist(['used', 'new']))
export const InventoryUrlParamsSchema = resolver(v.string())
export const LastSeenDaysParamsSchema = resolver(v.string())
export const LastSeenRangeParamsSchema = resolver(v.string())
export const LatitudeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const LeaseDownPaymentParamsSchema = resolver(v.string())
export const LeaseEmpParamsSchema = resolver(v.string())
export const LeaseTermParamsSchema = resolver(v.string())
export const ListingCountRangeParamsSchema = resolver(v.string())
export const LongitudeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const MakeParamsSchema = resolver(v.string())
export const MatchParamsSchema = resolver(v.string())
export const MilesRangeParamsSchema = resolver(v.string())
export const MinPhotoLinksParamsSchema = resolver(v.string())
export const MinPhotoLinksCachedParamsSchema = resolver(v.string())
export const MmParamsSchema = resolver(v.string())
export const ModelParamsSchema = resolver(v.string())
export const ModelOParamsSchema = resolver(v.string())
export const MsaCodeParamsSchema = resolver(v.string())
export const MsrpRangeParamsSchema = resolver(v.string())
export const NhtsaRecallNumberParamsSchema = resolver(v.string())
export const NonDefaultCountryParamsSchema = resolver(
  v.picklist(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales']),
)
export const NumOwnersParamsSchema = resolver(v.string())
export const NumberOfAwningsParamsSchema = resolver(v.string())
export const OwnedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PhotoLinksParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PhotoLinksCachedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PostalCodeParamsSchema = resolver(v.string())
export const PowertrainTypeParamsSchema = resolver(v.string())
export const PriceChangeParamsSchema = resolver(v.picklist(['positive', 'negative']))
export const PriceChangeRangeParamsSchema = resolver(v.string())
export const PriceRangeParamsSchema = resolver(v.string())
export const RadiusParamsSchema = resolver(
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
)
export const RangeFacetsParamsSchema = resolver(v.string())
export const RankMilesRangeParamsSchema = resolver(v.optional(v.string(), '1-'))
export const RankPriceRangeParamsSchema = resolver(v.optional(v.string(), '1-'))
export const RowsParamsSchema = resolver(
  v.pipe(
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
)
export const SearchTextParamsSchema = resolver(v.string())
export const SeatingCapacityParamsSchema = resolver(v.string())
export const SleepsParamsSchema = resolver(v.string())
export const SortByParamsSchema = resolver(v.string())
export const SortOrderParamsSchema = resolver(v.picklist(['asc', 'desc', 'ASC', 'DESC']))
export const SourceParamsSchema = resolver(v.string())
export const StartParamsSchema = resolver(
  v.pipe(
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
)
export const StateParamsSchema = resolver(v.string())
export const StatsParamsSchema = resolver(v.string())
export const StockNoParamsSchema = resolver(v.string())
export const TransmissionParamsSchema = resolver(v.string())
export const TrimParamsSchema = resolver(v.string())
export const TrimOParamsSchema = resolver(v.string())
export const TrimRParamsSchema = resolver(v.string())
export const UkCityMpgRangeParamsSchema = resolver(v.string())
export const UkCombinedMpgRangeParamsSchema = resolver(v.string())
export const UkHighwayMpgRangeParamsSchema = resolver(v.string())
export const UvcIdParamsSchema = resolver(v.string())
export const VariantParamsSchema = resolver(v.string())
export const VehicleTypeParamsSchema = resolver(v.string())
export const VinParamsSchema = resolver(v.string())
export const VrmParamsSchema = resolver(v.string())
export const WriteOffCategoryParamsSchema = resolver(v.string())
export const YearParamsSchema = resolver(v.pipe(v.string(), v.minCodePoints(4)))
export const YearRangeParamsSchema = resolver(v.string())
export const YmmParamsSchema = resolver(v.string())
export const YmmtParamsSchema = resolver(v.string())
export const ZipParamsSchema = resolver(v.string())

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CarRankRequestSchema) } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}
