import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AveragesSchema = type({
  'age?': type('number').describe('Average age of the car'),
  'dom?': type('number').describe(
    'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
  ),
  'miles?': type('number').describe('Mean miles value for the car'),
  'msrp?': type('number').describe('Mean msrp value for the car'),
  'price?': type('number').describe('Mean price value for the car'),
  'units?': type('number').describe('No of units for this car on the market'),
}).configure({ ref: 'Averages' })

export type Averages = typeof AveragesSchema.infer

export const BuildSchema = type({
  'antibrake_sys?': type('string').describe('Antibrake system of the car'),
  'body_subtype?': type('string').describe('Body subtype of the car'),
  'body_type?': type('string').describe('Body type of the car'),
  'city_miles?': type('string').describe('City miles of the car'),
  'city_mpg?': type('number.integer').describe('City Mileage in MPG'),
  'cylinders?': type('number.integer').describe('No of cylinders of the car'),
  'doors?': type('number.integer').describe('No of doors of the car'),
  'drivetrain?': type('string').describe('Drivetrain of the car'),
  'engine?': type('string').describe('Engine of the car'),
  'engine_aspiration?': type('string').describe('Engine aspiration of the car'),
  'engine_block?': type('string').describe('Engine block of the car'),
  'engine_measure?': type('string').describe('Engine block of the car'),
  'engine_size?': type('number').describe('Engine size of the car'),
  'fuel_type?': type('string').describe('Fuel type of the car'),
  'highway_miles?': type('string').describe('Highway miles of the car'),
  'highway_mpg?': type('number.integer').describe('Highway Mileage in MPG'),
  'made_in?': type('string').describe('Made in of the car'),
  'make?': type('string').describe('Car Make'),
  'model?': type('string').describe('Car model'),
  'opt_seating?': type('string').describe('opt seating of the car'),
  'overall_height?': type('string').describe('Overall height of the car'),
  'overall_length?': type('string').describe('Overall length of the car'),
  'overall_width?': type('string').describe('Overall width of the car'),
  'powertrain_type?': type('string').describe('powertrain_type of the car'),
  'short_trim?': type('string').describe('Short trim of the car'),
  'std_seating?': type('string').describe('Std seating of the car'),
  'steering_type?': type('string').describe('Steering type of the car'),
  'tank_size?': type('string').describe('Tank size of the car'),
  'transmission?': type('string').describe('Transmission of the car'),
  'trim?': type('string').describe('Trim of the car'),
  'trim_r?': type('string').describe('Trim_r of the car'),
  'vehicle_type?': type('string').describe('Vehicle type of the car'),
  'year?': type('number.integer').describe('Year of the Car'),
})
  .describe('Describes the Car specification')
  .configure({ ref: 'Build' })

export type Build = typeof BuildSchema.infer

export const NestDealerSchema = type({
  'city?': type('string').describe('City of the dealer'),
  'country?': type('string').describe('country of the dealer'),
  'county?': type('string').describe('county of the dealer'),
  'dealer_type?': type('string').describe('Type of dealer (franchise/independent)'),
  'dealership_group_name?': type('string').describe('dealership_group_name of dealer'),
  'id?': type('number.integer').describe(
    'The unique id associated with the dealer in the Marketcheck database',
  ),
  'latitude?': type('string').describe('Latutide for the dealer location'),
  'longitude?': type('string').describe('Longitude for the dealer location'),
  'msa_code?': type('string').describe('msa_code of the dealer'),
  'name?': type('string').describe('Name of the dealer'),
  'phone?': type('string').describe('Contact no of the dealer'),
  'seller_email?': type('string').describe('Contact email of the dealer'),
  'state?': type('string').describe('State of the dealer'),
  'street?': type('string').describe('Street of the dealer'),
  'website?': type('string').describe('Website of the dealer'),
  'zip?': type('string').describe('Zip of the dealer'),
}).configure({ ref: 'NestDealer' })

export type NestDealer = typeof NestDealerSchema.infer

export const ListingFinanceSchema = type({
  'down_payment?': type('number').describe('Down payment for this finance offer'),
  'down_payment_percentage?': type('number').describe(
    'down payment percentage for this finance offer',
  ),
  'estimated_monthly_payment?': type('number').describe(
    'estimated monthly payment for this finance offer',
  ),
  'loan_apr?': type('number').describe('Loan APR for this finance offer'),
  'loan_term?': type('number.integer').describe('Loan term for this finance offer'),
}).configure({ ref: 'ListingFinance' })

export type ListingFinance = typeof ListingFinanceSchema.infer

export const ListingLeaseSchema = type({
  'down_payment?': type('number').describe('Down payment for this lease offer'),
  'estimated_monthly_payment?': type('number').describe(
    'estimated monthly payment for this lease offer',
  ),
  'lease_term?': type('number.integer').describe('Lease term for this lease offer'),
}).configure({ ref: 'ListingLease' })

export type ListingLease = typeof ListingLeaseSchema.infer

export const ListingNestMediaSchema = type({
  'photo_links?': type('string[]').describe('A list of photo urls for the car'),
  'photo_links_cached?': type('string[]').describe('A list of cached photo urls for the car'),
}).configure({ ref: 'ListingNestMedia' })

export type ListingNestMedia = typeof ListingNestMediaSchema.infer

export const BaseListingSchema = type({
  'base_ext_color?': type('string').describe('Base exterior color of the car'),
  'base_int_color?': type('string').describe('Base interior color of the car'),
  'build?': BuildSchema,
  'carfax_1_owner?': type('boolean').describe('Flag to indicate whether listing is carfax_1_owner'),
  'carfax_clean_title?': type('boolean').describe(
    'Flag to indicate whether listing is carfax_clean_title',
  ),
  'data_source?': type('string').describe('Data source of the listing'),
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the car's location from the specified user lcoation",
  ),
  'dom?': type('number.integer').describe(
    'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
  ),
  'dom_180?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
  ),
  'dom_active?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
  ),
  'exterior_color?': type('string').describe('Exterior color of the car'),
  'financing_options?': type(ListingFinanceSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'in_transit?': type('boolean').describe('in_transit of the listing'),
  'interior_color?': type('string').describe('Interior color of the car'),
  'inventory_type?': type('string').describe('Inventory type of car'),
  'is_certified?': type('number.integer').describe('Certified car'),
  'is_translated?': type('boolean').describe('is_translated of the listing'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'leasing_options?': type(ListingLeaseSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the car'),
  'model_code?': type('string').describe('model_code of the listing'),
  'msrp?': type('number.integer').describe('MSRP for the car'),
  'price?': type('number.integer').describe('Asking price for the car'),
  'price_change_percent?': type('number').describe(
    "Percentage difference between the cars's current price and ref_price i.e. last reported price",
  ),
  'ref_miles?': type('string').describe(
    'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
  ),
  'ref_miles_dt?': type('number.integer').describe(
    'The date at which the last miles was reported online. This is earlier to last_seen_date',
  ),
  'ref_price?': type('string').describe(
    'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
  ),
  'ref_price_dt?': type('number.integer').describe(
    'The date at which the last price was reported online. This is earlier to last_seen_date',
  ),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the car'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of car in dealers inventory'),
  'title_type?': type('string').describe('title_type of the listing'),
  'vdp_url?': type('string').describe('Vehicle Details Page url of the specific car'),
  'vin?': type('string').describe('VIN for the car'),
})
  .describe('Minimal set of attributes describing a listing')
  .configure({ ref: 'BaseListing' })

export type BaseListing = typeof BaseListingSchema.infer

export const SalesStatsSchema = type({
  'absolute_mean_deviation?': type('number').describe('absolute_mean_deviation'),
  'iqr?': type('number').describe('iqr'),
  'mean?': type('number').describe('mean'),
  'median?': type('number').describe('median'),
  'population_standard_deviation?': type('number').describe('population_standard_deviation'),
  'standard_deviation?': type('number').describe('standard_deviation'),
  'trimmed_mean?': type('number').describe('trimmed_mean'),
  'variance?': type('number').describe('variance'),
  'weighted_mean?': type('number').describe('weighted_mean'),
})
  .describe('Sales stats response')
  .configure({ ref: 'SalesStats' })

export type SalesStats = typeof SalesStatsSchema.infer

export const BasePopularSchema = type({
  'city?': type('string').describe('City'),
  'counts?': type('string').describe('Number of sold listings of this model'),
  'dom_stats?': SalesStatsSchema,
  'inventoryType?': type('string').describe('Inventory type'),
  'make?': type('string').describe('Make name'),
  'miles_stats?': SalesStatsSchema,
  'model?': type('string').describe('Model name'),
  'price_stats?': SalesStatsSchema,
  'state?': type('string').describe('State'),
})
  .describe('Single popular car in array')
  .configure({ ref: 'BasePopular' })

export type BasePopular = typeof BasePopularSchema.infer

export const CRMResponseSchema = type({
  'for_sale?': type('string').describe(
    'Boolean to indicate whether given vin has had listing after given date or not',
  ),
}).configure({ ref: 'CRMResponse' })

export type CRMResponse = typeof CRMResponseSchema.infer

export const CacheImageResponseSchema = type('File')
  .describe('Cached JPEG image')
  .configure({ ref: 'CacheImageResponse' })

export type CacheImageResponse = typeof CacheImageResponseSchema.infer

export const ListingNestExtraAttributesSchema = type({
  'dealer_added_f?': type('string[]').describe(
    'List of dealer added features available with the car',
  ),
  'electronics_f?': type('string[]').describe('List of electronic features available with the car'),
  'exterior_f?': type('string[]').describe('List of exterior features available with the car'),
  'features?': type('string[]').describe('List of Features available with the car'),
  'interior_f?': type('string[]').describe('List of interior features available with the car'),
  'options?': type('string[]').describe('Installed Options of the car'),
  'safety_f?': type('string[]').describe('List of safety features available with the car'),
  'seller_comments?': type('string').describe('Seller comments for the car'),
  'standard_f?': type('string[]').describe('List of standard features available with the car'),
  'technical_f?': type('string[]').describe('List of technical features available with the car'),
}).configure({ ref: 'ListingNestExtraAttributes' })

export type ListingNestExtraAttributes = typeof ListingNestExtraAttributesSchema.infer

export const ListingSchema = type({
  'base_ext_color?': type('string').describe('Base exterior color of the car'),
  'base_int_color?': type('string').describe('Base interior color of the car'),
  'build?': BuildSchema,
  'carfax_1_owner?': type('boolean').describe('Flag to indicate whether listing is carfax_1_owner'),
  'carfax_clean_title?': type('boolean').describe(
    'Flag to indicate whether listing is carfax_clean_title',
  ),
  'data_source?': type('string').describe('Data source of the listing'),
  'dealer?': NestDealerSchema,
  'dom?': type('number.integer').describe(
    'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
  ),
  'dom_180?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
  ),
  'dom_active?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
  ),
  'exterior_color?': type('string').describe('Exterior color of the car'),
  'extra?': ListingNestExtraAttributesSchema,
  'financing_options?': type(ListingFinanceSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'first_seen_at_mc?': type('number.integer').describe(
    'Listing first seen at first scraped at MC timestamp',
  ),
  'first_seen_at_mc_date?': type('string').describe(
    'Listing first seen at first scraped at MC date',
  ),
  'first_seen_at_source?': type('number.integer').describe(
    'Listing first seen at source relisted timestamp',
  ),
  'first_seen_at_source_date?': type('string').describe(
    'Listing first seen at source relisted date',
  ),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the car'),
  'inventory_type?': type('string').describe('Inventory type of car'),
  'is_certified?': type('number.integer').describe('Certified car'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'leasing_options?': type(ListingLeaseSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the car'),
  'msrp?': type('number.integer').describe('MSRP for the car'),
  'price?': type('number.integer').describe('Asking price for the car'),
  'price_change_percent?': type('number').describe(
    "Percentage difference between the cars's current price and ref_price i.e. last reported price",
  ),
  'rank?': type('number.integer').describe(
    'Relative rank of the listing determined by ranking service',
  ),
  'ref_miles?': type('string').describe(
    'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
  ),
  'ref_miles_dt?': type('number.integer').describe(
    'The date at which the last miles was reported online. This is earlier to last_seen_date',
  ),
  'ref_price?': type('string').describe(
    'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
  ),
  'ref_price_dt?': type('number.integer').describe(
    'The date at which the last price was reported online. This is earlier to last_seen_date',
  ),
  'score?': type('number').describe(
    'Score of the ranked listing as per the ranking criteria determined by ranking service',
  ),
  'scraped_at?': type('number.integer').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the car'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of car in dealers inventory'),
  'vdp_url?': type('string').describe('Vehicle Details Page url of the specific car'),
  'vehicle_registration_mark?': type('string').describe(' Vehicle Registration Mark of the car'),
  'vin?': type('string').describe('VIN for the car'),
})
  .describe('Represents a full list of attributes available with Marketcheck for a car')
  .configure({ ref: 'Listing' })

export type Listing = typeof ListingSchema.infer

export const CarListingRankSchema = type({ 'ranked_listing?': type({}) })
  .describe('Ranking query response')
  .configure({ ref: 'CarListingRank' })

export type CarListingRank = typeof CarListingRankSchema.infer

export const CarLocationSchema = type({
  'city?': type('string').describe('City of the car'),
  'county?': type('string').describe('County of the car'),
  'latitude?': type('string').describe('Latitude component of car location'),
  'longitude?': type('string').describe('Longitude component of car location'),
  'seller_name?': type('string').describe('Seller name of the car'),
  'street?': type('string').describe('Street address of the car'),
  'zip?': type('string').describe('Zip/Postal code of the car'),
}).configure({ ref: 'CarLocation' })

export type CarLocation = typeof CarLocationSchema.infer

export const CarRankCriteriaSchema = type({
  'carfax_1_owner?': type('number').describe(
    'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
  ),
  'carfax_clean_title?': type('number').describe(
    'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
  ),
  'dom?': type('number').describe(
    'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  ),
  'dom_180?': type('number').describe(
    'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  ),
  'dom_active?': type('number').describe(
    'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
  ),
  'is_certified?': type('number').describe(
    'Certified car.Weight for this is ranking process between 0-1',
  ),
  'miles?': type('number').describe(
    'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
  ),
  'price?': type('number').describe(
    'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
  ),
})
  .describe('Ranking query request')
  .configure({ ref: 'CarRankCriteria' })

export type CarRankCriteria = typeof CarRankCriteriaSchema.infer

export const CarRankRequestSchema = type({
  'listing_ids?': type(type('string').describe('MC active listing id')).array(),
  'ranking_criteria?': type({}),
})
  .describe('Ranking query request')
  .configure({ ref: 'CarRankRequest' })

export type CarRankRequest = typeof CarRankRequestSchema.infer

export const CarRankResponseSchema = type({
  'num_ranked?': type('number.integer').describe('The number of listings ranked'),
  'ranked_listings?': type(CarListingRankSchema).array(),
})
  .describe('Ranking query response')
  .configure({ ref: 'CarRankResponse' })

export type CarRankResponse = typeof CarRankResponseSchema.infer

export const FacetItemSchema = type({
  'count?': type('number.integer').describe('Facet item count'),
  'item?': type('string').describe('Facet item'),
}).configure({ ref: 'FacetItem' })

export type FacetItem = typeof FacetItemSchema.infer

export const CarSearchFacetsSchema = type({
  'base_exterior_color?': type(FacetItemSchema).array(),
  'base_interior_color?': type(FacetItemSchema).array(),
  'body_subtype?': type(FacetItemSchema).array(),
  'body_type?': type(FacetItemSchema).array(),
  'car_type?': type(FacetItemSchema).array(),
  'carfax_1_owner?': type(FacetItemSchema).array(),
  'carfax_clean_title?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'cylinders?': type(FacetItemSchema).array(),
  'data_source?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'dealer_type?': type(FacetItemSchema).array(),
  'doors?': type(FacetItemSchema).array(),
  'drivetrain?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'engine_aspiration?': type(FacetItemSchema).array(),
  'engine_block?': type(FacetItemSchema).array(),
  'engine_size?': type(FacetItemSchema).array(),
  'exterior_color?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'interior_color?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'seller_name_o?': type(FacetItemSchema).array(),
  'seller_type?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'trim?': type(FacetItemSchema).array(),
  'trim_o?': type(FacetItemSchema).array(),
  'trim_r?': type(FacetItemSchema).array(),
  'vehicle_type?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
}).configure({ ref: 'CarSearchFacets' })

export type CarSearchFacets = typeof CarSearchFacetsSchema.infer

export const RangeFacetItemSchema = type({
  'after?': type('number.integer').describe(
    'Number of listings that have field value after range end',
  ),
  'before?': type('number.integer').describe(
    'Number of listings that have field value before range start',
  ),
  'between?': type('number.integer').describe(
    'Number of listings that have field value between range start and range end',
  ),
  'counts?': type(
    type({
      'count?': 'number.integer',
      'lower_bound?': 'number.integer',
      'upper_bound?': 'number.integer',
    }),
  ).array(),
  'end?': type('number.integer').describe('The end of range'),
  'gap?': type('number.integer').describe('The range gap applied for range faceting'),
  'start?': type('number.integer').describe('The start of range'),
}).configure({ ref: 'RangeFacetItem' })

export type RangeFacetItem = typeof RangeFacetItemSchema.infer

export const CarSearchRangeFacetsSchema = type({
  'dom?': type({}),
  'dom_180?': type({}),
  'dom_active?': type({}),
  'finance_down_payment?': type({}),
  'finance_emp?': type({}),
  'finance_loan_apr?': type({}),
  'finance_loan_term?': type({}),
  'lease_down_payment?': type({}),
  'lease_emp?': type({}),
  'lease_term?': type({}),
  'miles?': type({}),
  'msrp?': type({}),
  'price?': type({}),
}).configure({ ref: 'CarSearchRangeFacets' })

export type CarSearchRangeFacets = typeof CarSearchRangeFacetsSchema.infer

export const StatsItemSchema = type({
  'count?': type('number.integer').describe('count'),
  'max?': type('number.integer').describe('Maximum value of the field'),
  'mean?': type('number').describe('Mean of the field'),
  'median?': type('number').describe('median of the field'),
  'min?': type('number.integer').describe('Minimum value of the field'),
  'missing?': type('number.integer').describe('count of listings missing particular field'),
  'stddev?': type('number').describe('stddev of the field'),
  'sum?': type('number.integer').describe('Summation of all values of the field'),
  'sum_of_squares?': type('number').describe('sum_of_squares of the field'),
}).configure({ ref: 'StatsItem' })

export type StatsItem = typeof StatsItemSchema.infer

export const CarSearchStatsSchema = type({
  'dom?': StatsItemSchema,
  'dom_180?': StatsItemSchema,
  'dom_active?': StatsItemSchema,
  'finance_down_payment?': StatsItemSchema,
  'finance_down_payment_per?': StatsItemSchema,
  'finance_emp?': StatsItemSchema,
  'finance_loan_apr?': StatsItemSchema,
  'finance_loan_term?': StatsItemSchema,
  'lease_down_payment?': StatsItemSchema,
  'lease_emp?': StatsItemSchema,
  'lease_term?': StatsItemSchema,
  'miles?': StatsItemSchema,
  'msrp?': StatsItemSchema,
  'price?': StatsItemSchema,
}).configure({ ref: 'CarSearchStats' })

export type CarSearchStats = typeof CarSearchStatsSchema.infer

export const ClientFiltersRequestSchema = type({
  list: type(type('string').describe('List of string values for given field')).array(),
})
  .describe('A client filters request')
  .configure({ ref: 'ClientFiltersRequest' })

export type ClientFiltersRequest = typeof ClientFiltersRequestSchema.infer

export const ComparisonPointSchema = type({
  'dealer_indicator?': type('string').describe('Deal Indicator'),
  'fair_deal_price?': type('number').describe('Fair Deal Price'),
  'similar_vehicles_count?': type('number').describe('Similar Vehicles Count'),
  'vin_price?': type('number').describe('Price for Vin'),
}).configure({ ref: 'ComparisonPoint' })

export type ComparisonPoint = typeof ComparisonPointSchema.infer

export const CompetitorsCarDetailsSchema = type({
  'avg_market_value?': type('string').describe('Estimated market value'),
  'miles?': type('string').describe('mileage of car'),
  'name?': type('string').describe('Current car name'),
  'price?': type('string').describe('price of car'),
}).configure({ ref: 'CompetitorsCarDetails' })

export type CompetitorsCarDetails = typeof CompetitorsCarDetailsSchema.infer

export const CompetitorsSameCarsSchema = type({
  'avg_market_value?': type('number').describe(
    'Estimated market value of year make model combination',
  ),
  'avg_miles?': type('number').describe('Mileage of year make model combination'),
  'avg_price?': type('number').describe('Price of year make model combination'),
  'name?': type('string').describe('ymm_comb_name'),
}).configure({ ref: 'CompetitorsSameCars' })

export type CompetitorsSameCars = typeof CompetitorsSameCarsSchema.infer

export const CompetitorsSimilarCarsSchema = type({
  'avg_market_value?': type('number').describe(
    'Average market value of year make model combination',
  ),
  'avg_miles?': type('number').describe('Average mileage of year make model combination'),
  'avg_price?': type('number').describe('Average price of year make model combination'),
  'name?': type('string').describe('ymm_comb_name'),
}).configure({ ref: 'CompetitorsSimilarCars' })

export type CompetitorsSimilarCars = typeof CompetitorsSimilarCarsSchema.infer

export const CompetitorsPointSchema = type({
  'current_car?': CompetitorsCarDetailsSchema,
  'same_car_models?': type(CompetitorsSameCarsSchema).array(),
  'similar_car_models?': type(CompetitorsSimilarCarsSchema).array(),
}).configure({ ref: 'CompetitorsPoint' })

export type CompetitorsPoint = typeof CompetitorsPointSchema.infer

export const DailyStatsNestedJsonSchema = type({
  'interquartile_range?': type('number').describe('Interquartile range'),
  'mean?': type('number').describe('Mean'),
  'median?': type('number').describe('Median'),
  'population_standard_deviation?': type('number').describe('population standard deviation'),
  'standard_deviation?': type('number').describe('Standard Deviation'),
  'trimmed_mean?': type('number').describe('Trimmed Mean'),
  'variance?': type('number').describe('variance'),
})
  .describe('All nested JSON of stats')
  .configure({ ref: 'DailyStatsNestedJson' })

export type DailyStatsNestedJson = typeof DailyStatsNestedJsonSchema.infer

export const DailyStatsSchema = type({
  'dom?': DailyStatsNestedJsonSchema,
  'miles_stats?': DailyStatsNestedJsonSchema,
  'price_stats?': DailyStatsNestedJsonSchema,
  'units_for_sale?': type('number').describe('Number of units of this car for sale on the market'),
}).configure({ ref: 'DailyStats' })

export type DailyStats = typeof DailyStatsSchema.infer

export const DealerSchema = type({
  'city?': type('string').describe('City of the dealer'),
  'country?': type('string').describe('country of the dealer'),
  'data_source?': type('string').describe('Datasource of the dealer'),
  'dealer_type?': type('string').describe('Type of dealer (franchise/independent)'),
  'dealership_group_name?': type('string').describe('Dealership group name of dealer'),
  'distance?': type('number').describe('Distance of dealer from given location'),
  'id?': type('string').describe(
    'The unique id associated with the dealer in the Marketcheck database',
  ),
  'inventory_url?': type('string').describe('Website of the dealer'),
  'latitude?': type('string').describe('Latutide for the dealer location'),
  'listing_count?': type('number.integer').describe('Listing count of the dealer'),
  'location_ll?': type('string').describe('location_ll for the dealer location'),
  'longitude?': type('string').describe('Longitude for the dealer location'),
  'seller_email?': type('string').describe('Contact email of the dealer'),
  'seller_name?': type('string').describe('Name of the dealer'),
  'seller_phone?': type('string').describe('Contact no of the dealer'),
  'state?': type('string').describe('State of the dealer'),
  'status?': type('string').describe('Status of the dealer'),
  'street?': type('string').describe('Street of the dealer'),
  'zip?': type('string').describe('Zip of the dealer'),
}).configure({ ref: 'Dealer' })

export type Dealer = typeof DealerSchema.infer

export const DealerLandingPageSchema = type({
  'crawled_at?': type('number').describe(
    'The timestamp indicating the time when the SRP was cached',
  ),
  'html?': type('string').describe('The HTML string for the listing web page'),
  'srp_url?': type('string').describe('The URL of the SRP'),
})
  .describe('Describes the dealer landing page (SRP) HTML object')
  .configure({ ref: 'DealerLandingPage' })

export type DealerLandingPage = typeof DealerLandingPageSchema.infer

export const RatingComponentsSchema = type({
  'actual_rating?': type('number').describe('rating of car on that condition'),
  'rating_condition?': type('string').describe('Specifices rating condition parameter'),
}).configure({ ref: 'RatingComponents' })

export type RatingComponents = typeof RatingComponentsSchema.infer

export const DealerRatingSchema = type({
  'city?': type('string').describe('City of the dealer'),
  'latitude?': type('string').describe('Latutide for the dealer location'),
  'longitude?': type('string').describe('Longitude for the dealer location'),
  'name?': type('string').describe('Name of the dealer'),
  'overall_rating?': type('number').describe('Overall rating of the dealership on scale 1-5'),
  'rating_components?': type(RatingComponentsSchema).array(),
  'state?': type('string').describe('State of the dealer'),
  'street?': type('string').describe('Street of the dealer'),
  'zip?': type('string').describe('Zip of the dealer'),
}).configure({ ref: 'DealerRating' })

export type DealerRating = typeof DealerRatingSchema.infer

export const ReviewComponentsSchema = type({
  'actual_review?': type('string').describe('review of car given by current user'),
  'user_name?': type('string').describe('Name of user who has given review'),
  'user_rating?': type('number').describe('rating for dealer given by user ranging from 1-5'),
}).configure({ ref: 'ReviewComponents' })

export type ReviewComponents = typeof ReviewComponentsSchema.infer

export const DealerReviewSchema = type({
  'city?': type('string').describe('City of the dealer'),
  'latitude?': type('string').describe('Latutide for the dealer location'),
  'longitude?': type('string').describe('Longitude for the dealer location'),
  'name?': type('string').describe('Name of the dealer'),
  'overall_reviews?': type('number').describe('Overall reviews of the dealership'),
  'review_components?': type(ReviewComponentsSchema).array(),
  'state?': type('string').describe('State of the dealer'),
  'street?': type('string').describe('Street of the dealer'),
  'zip?': type('string').describe('Zip of the dealer'),
}).configure({ ref: 'DealerReview' })

export type DealerReview = typeof DealerReviewSchema.infer

export const DealersResponseSchema = type({
  'dealers?': type(DealerSchema).array(),
  'num_found?': type('number.integer').describe('number of dealers found'),
})
  .describe('Dealers Response')
  .configure({ ref: 'DealersResponse' })

export type DealersResponse = typeof DealersResponseSchema.infer

export const DepreciationStatsSchema = type({
  'current_value?': type('number').describe('Price of year make model combination'),
  'five_year_from_now?': type('number').describe('price after five year from now'),
  'five_year_from_now_percent?': type('number').describe(
    'price depreciation percent after five year from now',
  ),
  'name?': type('string').describe('ymm_comb_name'),
  'one_year_from_now?': type('number').describe('price after one year from now'),
  'one_year_from_now_percent?': type('number').describe(
    'price depreciation percent after one year from now',
  ),
  'two_year_from_now?': type('number').describe('price after two year from now'),
  'two_year_from_now_percent?': type('number').describe(
    'price depreciation percent after two year from now',
  ),
}).configure({ ref: 'DepreciationStats' })

export type DepreciationStats = typeof DepreciationStatsSchema.infer

export const DepreciationPointSchema = type({
  'similar_models?': type(DepreciationStatsSchema).array(),
}).configure({ ref: 'DepreciationPoint' })

export type DepreciationPoint = typeof DepreciationPointSchema.infer

export const EconomySchema = type({
  'ghg_emissions_indicator?': type('string').describe(
    'Contains text like bad|Good|Very Good| Excellent',
  ),
  'ghg_emissions_rating?': type('number').describe(
    'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
  ),
  'smog_indicator?': type('string').describe('Contains text like bad|Good|Very Good| Excellent'),
  'smog_rating?': type('number').describe(
    "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
  ),
}).configure({ ref: 'Economy' })

export type Economy = typeof EconomySchema.infer

export const ErrorSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'message?': type('string').describe('Error message'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FareValueSchema = type({
  'avg_days_to_sold_local?': type('number.integer').describe(
    'Average days to sold of car around given postal code & radius',
  ),
  'avg_days_to_sold_national?': type('number.integer').describe(
    'Average days to sold of car for all available listings',
  ),
  'fmv_local?': type('number.integer').describe(
    'Fare value calculated for all available listing around given postal code & radius',
  ),
  'fmv_national?': type('number.integer').describe(
    'Fare value calculated for all available listing',
  ),
})
  .describe('Fare value of a car')
  .configure({ ref: 'FareValue' })

export type FareValue = typeof FareValueSchema.infer

export const FuelEfficiencySchema = type({
  'annual_miles?': type('number').describe('Annual Miles of Car'),
  'city_mileage?': type('string').describe('City Mileage in MPG'),
  'combined_mileage?': type('string').describe('Combined Mileage'),
  'highway_mileage?': type('string').describe('Highway Mileage in MPG'),
  'monthly_fuel_expense?': type('number').describe('Monthly fuel expense'),
}).configure({ ref: 'FuelEfficiency' })

export type FuelEfficiency = typeof FuelEfficiencySchema.infer

export const GetClientFiltersResponseSchema = type({
  'list?': type('string').describe('Description of operation'),
  'status?': type('number.integer').describe('status code of operation'),
})
  .describe('A client filters response')
  .configure({ ref: 'GetClientFiltersResponse' })

export type GetClientFiltersResponse = typeof GetClientFiltersResponseSchema.infer

export const HeavyEquipmentsBuildSchema = type({
  'body_type?': type('string').describe('Body type of the heavy equipment'),
  'category?': type('string').describe('Heavy equipment category'),
  'condition?': type('string').describe('Heavy equipment condition'),
  'drivetrain?': type('string').describe('Drivetrain of the heavy equipment'),
  'engine?': type('string').describe('Engine of the heavy equipment'),
  'fuel_type?': type('string').describe('Fuel type of the heavy equipment'),
  'make?': type('string').describe('Heavy equipment Make'),
  'model?': type('string').describe('Heavy equipment model'),
  'sub_category?': type('string').describe('Heavy equipment sub_category'),
  'transmission?': type('string').describe('Transmission of the heavy equipment'),
  'trim?': type('string').describe('Trim of the heavy equipment'),
  'year?': type('number.integer').describe('Year of the heavy equipment'),
})
  .describe('Describes the Heavy Equipments specification')
  .configure({ ref: 'HeavyEquipmentsBuild' })

export type HeavyEquipmentsBuild = typeof HeavyEquipmentsBuildSchema.infer

export const HeavyEquipmentsBaseListingSchema = type({
  'build?': HeavyEquipmentsBuildSchema,
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the quipments's location from the specified user lcoation",
  ),
  'dp_url?': type('string').describe('Details Page url of the specific heavy equipment'),
  'exterior_color?': type('string').describe('Exterior color of the heavy equipment'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the heavy equipment'),
  'inventory_type?': type('string').describe('Inventory type of heavy equipment'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe(
    'Odometer reading / reported miles usage for the heavy equipment',
  ),
  'msrp?': type('number.integer').describe('MSRP for the heavy equipment'),
  'price?': type('number.integer').describe('Asking price for the heavy equipment'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the heavy equipment'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of heavy equipment in dealers inventory'),
  'vin?': type('string').describe('VIN for the heavy equipment'),
})
  .describe('Base heavy equipment listing')
  .configure({ ref: 'HeavyEquipmentsBaseListing' })

export type HeavyEquipmentsBaseListing = typeof HeavyEquipmentsBaseListingSchema.infer

export const RVBuildSchema = type({
  'area?': type('string').describe('Area of the RV'),
  'class?': type('string').describe('Class of the RV'),
  'engine?': type('string').describe('Engine of the RV'),
  'fuel_type?': type('string').describe('Fuel type of the RV'),
  'gvwr?': type('string').describe('Gross Vehicle Weight Ratio of RV'),
  'length?': type('string').describe('Length of the RV'),
  'made_in?': type('string').describe('Made in of the RV'),
  'make?': type('string').describe('RV Make'),
  'model?': type('string').describe('RV model'),
  'sleeps?': type('string').describe('Sleeps of the RV'),
  'slideouts?': type('string').describe('Slideouts of the RV'),
  'transmission?': type('string').describe('Transmission of the RV'),
  'year?': type('number.integer').describe('Year of the RV'),
})
  .describe('Describes the RV specification')
  .configure({ ref: 'RVBuild' })

export type RVBuild = typeof RVBuildSchema.infer

export const HeavyEquipmentsListingSchema = type({
  'build?': RVBuildSchema,
  'dealer?': NestDealerSchema,
  'dp_url?': type('string').describe('Details Page url of the specific heavy equipment'),
  'exterior_color?': type('string').describe('Exterior color of the heavy equipment'),
  'extra?': ListingNestExtraAttributesSchema,
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the heavy equipment'),
  'inventory_type?': type('string').describe('Inventory type of heavy equipment'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe(
    'Odometer reading / reported miles usage for the heavy equipment',
  ),
  'msrp?': type('number.integer').describe('MSRP for the heavy equipment'),
  'price?': type('number.integer').describe('Asking price for the heavy equipment'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the heavy equipment'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of heavy equipment in dealers inventory'),
  'vin?': type('string').describe('VIN for the heavy equipment'),
})
  .describe('Represents a full list of attributes available with Marketcheck for a car')
  .configure({ ref: 'HeavyEquipmentsListing' })

export type HeavyEquipmentsListing = typeof HeavyEquipmentsListingSchema.infer

export const HeavyEquipmentsSearchFacetsSchema = type({
  'body_type?': type(FacetItemSchema).array(),
  'category?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'cylinders?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'drivetrain?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'exterior_color?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'interior_color?': type(FacetItemSchema).array(),
  'inventory_type?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'sub_category?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'trim?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
}).configure({ ref: 'HeavyEquipmentsSearchFacets' })

export type HeavyEquipmentsSearchFacets = typeof HeavyEquipmentsSearchFacetsSchema.infer

export const HeavyEquipmentsSearchRangeFacetsSchema = type({
  'hours_used?': type({}),
  'miles?': type({}),
  'price?': type({}),
}).configure({ ref: 'HeavyEquipmentsSearchRangeFacets' })

export type HeavyEquipmentsSearchRangeFacets = typeof HeavyEquipmentsSearchRangeFacetsSchema.infer

export const HeavyEquipmentsSearchStatsSchema = type({
  'hours_used?': StatsItemSchema,
  'miles?': StatsItemSchema,
  'price?': StatsItemSchema,
}).configure({ ref: 'HeavyEquipmentsSearchStats' })

export type HeavyEquipmentsSearchStats = typeof HeavyEquipmentsSearchStatsSchema.infer

export const HeavyEquipmentsSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(HeavyEquipmentsBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
})
  .describe('Heavy Equipments search query response')
  .configure({ ref: 'HeavyEquipmentsSearchResponse' })

export type HeavyEquipmentsSearchResponse = typeof HeavyEquipmentsSearchResponseSchema.infer

export const HistoricalListingSchema = type({
  'carfax_1_owner?': type('boolean').describe('Flag to indicate whether listing is carfax_1_owner'),
  'carfax_clean_title?': type('boolean').describe(
    'Flag to indicate whether listing is carfax_clean_title',
  ),
  'city?': type('string').describe('City of the listing'),
  'data_source?': type('string').describe('Data source of the listing'),
  'dealer_id?': type('number.integer').describe('Unique MC assigned dealers id for the listing'),
  'dom?': type('number.integer').describe(
    'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
  ),
  'dom_180?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
  ),
  'dom_active?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
  ),
  'exterior_color?': type('string').describe('Exterior color of the car'),
  'financing_options?': type(ListingFinanceSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the car'),
  'inventory_type?': type('string').describe('Inventory type of car'),
  'is_certified?': type('number.integer').describe('Certified car'),
  'is_searchable?': type('string').describe('Flag to indicate listing is marked searchable or not'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'latitude?': type('string').describe('Latitude of the listing'),
  'leasing_options?': type(ListingLeaseSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'longitude?': type('string').describe('Longitude of the listing'),
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the car'),
  'msrp?': type('number.integer').describe('MSRP for the car'),
  'price?': type('number.integer').describe('Asking price for the car'),
  'ref_miles?': type('string').describe(
    'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
  ),
  'ref_miles_dt?': type('number.integer').describe(
    'The date at which the last miles was reported online. This is earlier to last_seen_date',
  ),
  'ref_price?': type('string').describe(
    'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
  ),
  'ref_price_dt?': type('number.integer').describe(
    'The date at which the last price was reported online. This is earlier to last_seen_date',
  ),
  'scraped_at?': type('number.integer').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_name?': type('string').describe(
    'Seller name of the listing from the Marketcheck database',
  ),
  'seller_name_o?': type('string').describe(
    'Seller name of the listing from the Marketcheck database',
  ),
  'seller_type?': type('string').describe('Seller type for the car'),
  'source?': type('string').describe('Source domain of the listing'),
  'state?': type('string').describe('State of the listing'),
  'status_date?': type('number.integer').describe('Timestamp of status date'),
  'stock_no?': type('string').describe('Stock number of car in dealers inventory'),
  'street?': type('string').describe('Street of the listing'),
  'trim_r?': type('string').describe('Trim of the car'),
  'vdp_url?': type('string').describe('Vehicle Details Page url of the specific car'),
  'vin?': type('string').describe('VIN for the car'),
  'zip?': type('string').describe('Zip of the listing'),
})
  .describe('Represents a car history entry')
  .configure({ ref: 'HistoricalListing' })

export type HistoricalListing = typeof HistoricalListingSchema.infer

export const ListingDebugAttributesSchema = type({
  'cycle_id?': type('number').describe('Cycle id'),
  'robot_id?': type('number').describe('Robot id'),
  'scraped_at?': type('string').describe('Scraped date and time'),
  'taxonomy_vin?': type('string').describe('Taxonomy vin'),
  'template_id?': type('number').describe('Template id'),
  'user_id?': type('number').describe('User id'),
}).configure({ ref: 'ListingDebugAttributes' })

export type ListingDebugAttributes = typeof ListingDebugAttributesSchema.infer

export const ListingExtraAttributesSchema = type({
  'dealer_added_f?': type('string[]').describe(
    'List of dealer added features available with the car',
  ),
  'electronics_f?': type('string[]').describe('List of electronic features available with the car'),
  'exterior_f?': type('string[]').describe('List of exterior features available with the car'),
  'features?': type('string[]').describe('List of Features available with the car'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_f?': type('string[]').describe('List of interior features available with the car'),
  'options?': type('string[]').describe('Installed Options of the car'),
  'safety_f?': type('string[]').describe('List of safety features available with the car'),
  'seller_cmts?': type('string').describe('Seller comment for the car'),
  'standard_f?': type('string[]').describe('List of standard features available with the car'),
  'technical_f?': type('string[]').describe('List of technical features available with the car'),
}).configure({ ref: 'ListingExtraAttributes' })

export type ListingExtraAttributes = typeof ListingExtraAttributesSchema.infer

export const ListingMediaSchema = type({
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'photo_links?': type('string[]').describe('A list of photo urls for the car'),
  'photo_url?': type('string').describe('Single photo url of the car'),
}).configure({ ref: 'ListingMedia' })

export type ListingMedia = typeof ListingMediaSchema.infer

export const ListingVDPSchema = type({
  'crawled_at?': type('number').describe(
    'The timestamp indicating the time when the VDP was cached',
  ),
  'html?': type('string').describe('The HTML string for the listing web page'),
  'vdp_url?': type('string').describe('The URL of the VDP'),
})
  .describe('Describes the VDP (Vehicle Details Page) HTML object')
  .configure({ ref: 'ListingVDP' })

export type ListingVDP = typeof ListingVDPSchema.infer

export const LocationSchema = type({
  'city?': type('string').describe('City of the listing'),
  'latitude?': type('number').describe('Latitude component of the location'),
  'longitude?': type('number').describe('Longitude component of the location'),
  'state?': type('string').describe('State of the listing'),
  'zip?': type('string').describe('Zip of the listing'),
})
  .describe('Represents a location')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const MakeModelSchema = type({ 'make?': 'string', 'model?': 'string' }).configure({
  ref: 'MakeModel',
})

export type MakeModel = typeof MakeModelSchema.infer

export const MdsSchema = type({
  'make?': type('string').describe('Make of vin provided'),
  'mds?': type('number.integer').describe('Provides Market days supply count'),
  'model?': type('string').describe('Model of vin provided'),
  'sold_vins?': type(type('string').describe('Sold vins array'))
    .array()
    .describe('Sold vins array'),
  'total_active_cars_for_ymmt?': type('number.integer').describe(
    'Active cars for ymmt combination',
  ),
  'total_cars_sold_in_last_45_days?': type('number.integer').describe('Cars sold in last 45 days'),
  'trim?': type('string').describe('Trim of vin provided'),
  'year?': type('number.integer').describe('Year of vin provided'),
})
  .describe('Describes Market days supply results for year make model trim combination')
  .configure({ ref: 'Mds' })

export type Mds = typeof MdsSchema.infer

export const MotorcycleBuildSchema = type({
  'body_type?': type('string').describe('Body type of the motorcycle'),
  'cylinders?': type('number.integer').describe('No of cylinders of the motorcycle'),
  'drivetrain?': type('string').describe('Drivetrain of the motorcycle'),
  'dry_weight?': type('string').describe('Dry weight of motorcycle'),
  'engine?': type('string').describe('Engine of the motorcycle'),
  'fuel_type?': type('string').describe('Fuel type of the motorcycle'),
  'made_in?': type('string').describe('Made in of the motorcycle'),
  'make?': type('string').describe('Motorcycle Make'),
  'model?': type('string').describe('Motorcycle model'),
  'transmission?': type('string').describe('Transmission of the motorcycle'),
  'trim?': type('string').describe('Trim of the motorcycle'),
  'vehicle_type?': type('string').describe('Vehicle type of the motorcycle'),
  'year?': type('number.integer').describe('Year of the motorcycle'),
})
  .describe('Describes the Motorcycle specification')
  .configure({ ref: 'MotorcycleBuild' })

export type MotorcycleBuild = typeof MotorcycleBuildSchema.infer

export const MotorcycleBaseListingSchema = type({
  'build?': MotorcycleBuildSchema,
  'color?': type('string').describe('Color of the motorcycle'),
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the motorcycle's location from the specified user lcoation",
  ),
  'dp_url?': type('string').describe('Details Page url of the specific motorcycle'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'inventory_type?': type('string').describe('Inventory type of motorcycle'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe(
    'Odometer reading / reported miles usage for the motorcycle',
  ),
  'msrp?': type('number.integer').describe('MSRP for the motorcycle'),
  'price?': type('number.integer').describe('Asking price for the motorcycle'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the motorcycle'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of motorcycle in dealers inventory'),
  'vin?': type('string').describe('VIN for the Motorcycle'),
})
  .describe('Base motorcycle listing')
  .configure({ ref: 'MotorcycleBaseListing' })

export type MotorcycleBaseListing = typeof MotorcycleBaseListingSchema.infer

export const MotorcycleListingSchema = type({
  'build?': MotorcycleBuildSchema,
  'color?': type('string').describe('Color of the motorcycle'),
  'dealer?': NestDealerSchema,
  'dp_url?': type('string').describe('Details Page url of the specific motorcycle'),
  'extra?': ListingNestExtraAttributesSchema,
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'inventory_type?': type('string').describe('Inventory type of motorcycle'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe(
    'Odometer reading / reported miles usage for the motorcycle',
  ),
  'msrp?': type('number.integer').describe('MSRP for the motorcycle'),
  'price?': type('number.integer').describe('Asking price for the motorcycle'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the motorcycle'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of motorcycle in dealers inventory'),
  'vin?': type('string').describe('VIN for the Motorcycle'),
})
  .describe('Represents a full list of attributes available with Marketcheck for a car')
  .configure({ ref: 'MotorcycleListing' })

export type MotorcycleListing = typeof MotorcycleListingSchema.infer

export const MotorcycleSearchFacetsSchema = type({
  'body_type?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'color?': type(FacetItemSchema).array(),
  'cylinders?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'drivetrain?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'inventory_type?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'trim?': type(FacetItemSchema).array(),
  'vehicle_type?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
}).configure({ ref: 'MotorcycleSearchFacets' })

export type MotorcycleSearchFacets = typeof MotorcycleSearchFacetsSchema.infer

export const MotorcycleSearchRangeFacetsSchema = type({
  'miles?': type({}),
  'price?': type({}),
}).configure({ ref: 'MotorcycleSearchRangeFacets' })

export type MotorcycleSearchRangeFacets = typeof MotorcycleSearchRangeFacetsSchema.infer

export const MotorcycleSearchStatsSchema = type({
  'miles?': StatsItemSchema,
  'price?': StatsItemSchema,
}).configure({ ref: 'MotorcycleSearchStats' })

export type MotorcycleSearchStats = typeof MotorcycleSearchStatsSchema.infer

export const MotorcycleSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(MotorcycleBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
})
  .describe('Motorcycle search query response')
  .configure({ ref: 'MotorcycleSearchResponse' })

export type MotorcycleSearchResponse = typeof MotorcycleSearchResponseSchema.infer

export const NeoVINSchema = type({
  'available_options_details?': type({}).describe(
    'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
  ),
  'body_subtype?': type('string').describe('Body subtype (cab) of the vehicle'),
  'body_type?': type('string').describe('Body type of the vehicle'),
  'city_mpg?': type('number').describe('City miles per gallon'),
  'combined_msrp?': type('number').describe(
    'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
  ),
  'created_at?': type('number.integer').describe('vin first decoded at timestamp'),
  'created_at_date?': type('string').describe('vin first decoded at date'),
  'decode_version?': type('number.integer').describe(
    'This will represent if previous vin decode values are updated',
  ),
  'delivery_charges?': type('number').describe('Manufacturer defined delivery charges'),
  'doors?': type('number.integer').describe('Number of doors on the vehicle'),
  'drivetrain?': type('string').describe('Identified drivetrain of the vehicle'),
  'engine?': type('string').describe(
    'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
  ),
  'exterior_color?': type({}).describe(
    'The manufacturer defined option code and name for the exterior color of the vehicle',
  ),
  'features?': type({}).describe(
    'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
  ),
  'fuel_type?': type('string').describe('Identified Fuel type of the vehicle'),
  'height?': type('number').describe('Overall height of the vehicle (in)'),
  'highway_mpg?': type('number').describe('Highway miles per gallon'),
  'installed_equipment?': type({}).describe(
    'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
  ),
  'installed_options_details?': type({}).describe(
    'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
  ),
  'installed_options_msrp?': type('number').describe(
    'Calculated combination of the MSRP for the installed options and packages',
  ),
  'interior_color?': type({}).describe(
    'The manufacturer defined option code and name for the interior color of the vehicle',
  ),
  'length?': type('number').describe('Overall length of the vehicle (in)'),
  'listing_confidence?': type('string').describe(
    'Identification of primary source data used for trim and installed colors and options',
  ),
  'make?': type('string').describe('Make of the vehicle'),
  'manufacturer_code?': type('string').describe('Manufacturer code of the vehicle'),
  'model?': type('string').describe('Model of the vehicle'),
  'msrp?': type('number').describe(
    'Base MSRP as defined for the defined version of that vehicle with no options installed',
  ),
  'options_packages?': type('string').describe('Option and package codes installed on the vehicle'),
  'package_code?': type('string').describe(
    'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
  ),
  'package_description?': type('string').describe(
    'Extracted manufacturer package code description (where available / applicable)',
  ),
  'seating_capacity?': type('number').describe('Identified seating capacity of the vehicle'),
  'squish_vin?': type('string').describe(
    'Vin prefix identification used in the decoding of the vehicle',
  ),
  'transmission?': type('string').describe('Identified installed Transmission of the vehicle'),
  'transmission_confidence?': type('string').describe(
    'Identification of confidence related to the selection of the installed transmission',
  ),
  'transmission_description?': type('string').describe(
    'The description of the installed transmission',
  ),
  'trim?': type('string').describe('Trim of the vehicle'),
  'trim_confidence?': type('string').describe(
    'Identification of confidence related to the selection of the trim',
  ),
  'updated_at?': type('number.integer').describe('vin last decoded at timestamp'),
  'updated_at_date?': type('string').describe('vin last decoded at date'),
  'version?': type('string').describe('Version Name of the vehicle'),
  'version_confidence?': type('string').describe(
    'Identification of confidence related to the selection of the vehicle version',
  ),
  'vin?': type('string').describe('17 char long VIN of the vehicle'),
  'weight?': type('number').describe('Gross vehicle weight (lbs)'),
  'width?': type('number').describe('Overall width of the vehicle (in)'),
  'year?': type('number.integer').describe('Model Year of the vehicle'),
})
  .describe('Describes the NeoVIN specification')
  .configure({ ref: 'NeoVIN' })

export type NeoVIN = typeof NeoVINSchema.infer

export const PlotPointSchema = type({
  'dom?': type('number').describe('DOM'),
  'id?': type('string').describe('Listing id'),
  'miles?': type('number').describe('Miles'),
  'msrp?': type('number').describe('Msrp'),
  'price?': type('number').describe('Price'),
  'seller_name?': type('string').describe('Seller name'),
  'vin?': type('string').describe('Vin'),
}).configure({ ref: 'PlotPoint' })

export type PlotPoint = typeof PlotPointSchema.infer

export const PopularCarsSchema = type({
  'new_top50?': type(BasePopularSchema).array().describe('Array of all new top 50 cars'),
  'used_top50?': type(BasePopularSchema).array().describe('Array of all used top 50 cars'),
})
  .describe('Top 50 popular cars')
  .configure({ ref: 'PopularCars' })

export type PopularCars = typeof PopularCarsSchema.infer

export const PopularityItemSchema = type({
  'color?': type('string').describe('Color depending upon left and right analysis numbers'),
  'delta_percent?': type('number').describe('Delta percent'),
  'difference?': type('number').describe('Difference depending upon left and right analysis'),
  'left?': type('number').describe(
    'Left side rating for above description (2016 ford F-150 Lariat)',
  ),
  'right?': type('number').describe('Right side rating for above description (All Other Cars)'),
  'text?': type('string').describe(
    'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
  ),
  'thumbs?': type('string').describe(
    'Thumbs up/down depending upon left and right analysis numbers',
  ),
}).configure({ ref: 'PopularityItem' })

export type PopularityItem = typeof PopularityItemSchema.infer

export const PredictedSpecsSchema = type({
  'base_exterior_color?': type('string').describe('Base exterior color of vehicle'),
  'base_interior_color?': type('string').describe('base interior color of vehicle'),
  'carfax_1_owner?': type('boolean').describe(
    'Indicates whether car has had only one owner or not',
  ),
  'carfax_clean_title?': type('boolean').describe(
    'Indicates whether car has clean ownership records',
  ),
  'city_mpg?': type('number').describe('City mileage'),
  'cylinders?': type('number.integer').describe('Number of cylinders'),
  'doors?': type('number.integer').describe('Number of doors'),
  'drivetrain?': type('string').describe('Drivetrain of the vehicle'),
  'engine_block?': type('string').describe('Engine block of the vehicle'),
  'engine_size?': type('number').describe('Engine size'),
  'highway_mpg?': type('number').describe('Highway mileage'),
  'is_certified?': type('boolean').describe('Certified vehicle'),
  'latitude?': type('number').describe('Latutide for the vehicle location'),
  'longitude?': type('number').describe('Longitude for the vehicle location'),
  'make?': type('string').describe('make'),
  'miles?': type('number.integer').describe('Miles'),
  'model?': type('string').describe('model'),
  'transmission?': type('string').describe('transmission'),
  'trim?': type('string').describe('trim'),
  'year?': type('number.integer').describe('year'),
})
  .describe('Specs of predicted vehicle')
  .configure({ ref: 'PredictedSpecs' })

export type PredictedSpecs = typeof PredictedSpecsSchema.infer

export const PricePredictionSchema = type({
  'predicted_price?': type('number.integer').describe('Actual predicted price of a car'),
  'price_range?': type({
    'lower_bound?': type('number.integer').describe('Lower bound'),
    'upper_bound?': type('number.integer').describe('Upper bound'),
  }).describe('Price range around the predicted price, estimating the error in predicted price'),
  'specs?': PredictedSpecsSchema,
})
  .describe('Predicted price of a car')
  .configure({ ref: 'PricePrediction' })

export type PricePrediction = typeof PricePredictionSchema.infer

export const RVBaseListingSchema = type({
  'build?': RVBuildSchema,
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the RV's location from the specified user lcoation",
  ),
  'dp_url?': type('string').describe('Details Page url of the specific RV'),
  'exterior_color?': type('string').describe('Exterior color of the RV'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the RV'),
  'inventory_type?': type('string').describe('Inventory type of RV'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the RV'),
  'msrp?': type('number.integer').describe('MSRP for the RV'),
  'price?': type('number.integer').describe('Asking price for the RV'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the RV'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of RV in dealers inventory'),
  'vin?': type('string').describe('VIN for the RV'),
})
  .describe('Base RV listing')
  .configure({ ref: 'RVBaseListing' })

export type RVBaseListing = typeof RVBaseListingSchema.infer

export const RVListingSchema = type({
  'build?': RVBuildSchema,
  'dealer?': NestDealerSchema,
  'dp_url?': type('string').describe('Details Page url of the specific RV'),
  'exterior_color?': type('string').describe('Exterior color of the RV'),
  'extra?': ListingNestExtraAttributesSchema,
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the RV'),
  'inventory_type?': type('string').describe('Inventory type of RV'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the RV'),
  'msrp?': type('number.integer').describe('MSRP for the RV'),
  'price?': type('number.integer').describe('Asking price for the RV'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the RV'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of RV in dealers inventory'),
  'vin?': type('string').describe('VIN for the RV'),
})
  .describe('Represents a full list of attributes available with Marketcheck for a car')
  .configure({ ref: 'RVListing' })

export type RVListing = typeof RVListingSchema.infer

export const RVSearchFacetsSchema = type({
  'area?': type(FacetItemSchema).array(),
  'awnings?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'class?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'exterior_color?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'interior_color?': type(FacetItemSchema).array(),
  'inventory_type?': type(FacetItemSchema).array(),
  'length?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'sleeps?': type(FacetItemSchema).array(),
  'slideouts?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
}).configure({ ref: 'RVSearchFacets' })

export type RVSearchFacets = typeof RVSearchFacetsSchema.infer

export const RVSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(RVBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
})
  .describe('RV search query response')
  .configure({ ref: 'RVSearchResponse' })

export type RVSearchResponse = typeof RVSearchResponseSchema.infer

export const SafetyRatingSchema = type({
  'driver_front_rating?': type('number').describe(
    'Driver front rating of the Listing on scale 1-5',
  ),
  'driver_side_rating?': type('number').describe('Driver Side rating of the Listing on scale 1-5'),
  'overall_rating?': type('number').describe('Overall rating of the Listing on scale 1-5'),
  'passenger_front_rating?': type('number').describe(
    'Passenger front rating of the Listing on scale 1-5',
  ),
  'roll_over_rating?': type('number').describe('Roll Over rating of the Listing on scale 1-5'),
})
  .describe('Describes the Safety Ratings of current listing')
  .configure({ ref: 'SafetyRating' })

export type SafetyRating = typeof SafetyRatingSchema.infer

export const SalesSchema = type({
  'city?': type('string').describe('City'),
  'counts?': type('number.integer').describe('Sales count'),
  'cpo?': type('number.integer').describe('cpo sales count'),
  'dom_stats?': SalesStatsSchema,
  'inventory_type?': type('string').describe('inventory_type'),
  'make?': type('string').describe('Make'),
  'miles_stats?': SalesStatsSchema,
  'model?': type('string').describe('model'),
  'non-cpo?': type('number.integer').describe('Non-cpo sales count'),
  'price_stats?': SalesStatsSchema,
  'state?': type('string').describe('State'),
  'taxonomy_vin?': type('string').describe('taxonomy_vin'),
  'trim?': type('string').describe('trim'),
  'year?': type('string').describe('year'),
})
  .describe('Sales count query response')
  .configure({ ref: 'Sales' })

export type Sales = typeof SalesSchema.infer

export const SearchAutoCompleteResponseSchema = type({
  'terms?': type(
    type({
      'count?': type('number.integer').describe(
        'The number of listings with item as value for given field',
      ),
      'item?': type('string').describe(
        'The actual term that either has prefix or contains given input',
      ),
    }),
  ).array(),
})
  .describe('Search auto complete query response')
  .configure({ ref: 'SearchAutoCompleteResponse' })

export type SearchAutoCompleteResponse = typeof SearchAutoCompleteResponseSchema.infer

export const SearchResponseSchema = type({
  'facets?': CarSearchFacetsSchema,
  'listings?': type(BaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': CarSearchRangeFacetsSchema,
  'stats?': CarSearchStatsSchema,
})
  .describe('Search query response')
  .configure({ ref: 'SearchResponse' })

export type SearchResponse = typeof SearchResponseSchema.infer

export const SetClientFiltersResponseSchema = type({
  'message?': type('string').describe('Description of operation'),
  'status?': type('number.integer').describe('status code of operation'),
})
  .describe('A client filters response')
  .configure({ ref: 'SetClientFiltersResponse' })

export type SetClientFiltersResponse = typeof SetClientFiltersResponseSchema.infer

export const SpecsAutoCompleteResponseSchema = type({
  'terms?': type(
    type('string').describe('The actual term that either has prefix or contains given input'),
  ).array(),
})
  .describe('Specs auto complete query response')
  .configure({ ref: 'SpecsAutoCompleteResponse' })

export type SpecsAutoCompleteResponse = typeof SpecsAutoCompleteResponseSchema.infer

export const TrendPointSchema = type({
  'dom?': type('number').describe('Days on Market'),
  'miles?': type('number').describe('Miles'),
  'msrp?': type('number').describe('MSRP'),
  'price?': type('number').describe('Price'),
  'units?': type('number').describe('Units'),
}).configure({ ref: 'TrendPoint' })

export type TrendPoint = typeof TrendPointSchema.infer

export const UKBaseListingSchema = type({
  'base_ext_color?': type('string').describe('Base exterior color of the car'),
  'base_int_color?': type('string').describe('Base interior color of the car'),
  'build?': BuildSchema,
  'car_location?': CarLocationSchema,
  'carfax_1_owner?': type('boolean').describe('Flag to indicate whether listing is carfax_1_owner'),
  'carfax_clean_title?': type('boolean').describe(
    'Flag to indicate whether listing is carfax_clean_title',
  ),
  'co2_emissions?': type('string').describe('CO2 emissions by car'),
  'data_source?': type('string').describe('Data source of the listing'),
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the car's location from the specified user lcoation",
  ),
  'dom?': type('number.integer').describe(
    'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
  ),
  'dom_180?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
  ),
  'dom_active?': type('number.integer').describe(
    'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
  ),
  'exterior_color?': type('string').describe('Exterior color of the car'),
  'financing_options?': type(ListingFinanceSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'in_transit?': type('boolean').describe('in_transit of the listing'),
  'insurance_group?': type('string').describe('Insurance Group of car'),
  'interior_color?': type('string').describe('Interior color of the car'),
  'inventory_type?': type('string').describe('Inventory type of car'),
  'is_certified?': type('number.integer').describe('Certified car'),
  'is_translated?': type('boolean').describe('is_translated of the listing'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'leasing_options?': type(ListingLeaseSchema)
    .array()
    .describe('Array of all finance offers for this listing'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the car'),
  'model_code?': type('string').describe('model_code of the listing'),
  'msrp?': type('number.integer').describe('MSRP for the car'),
  'num_owners?': type('string').describe('Number of owners'),
  'price?': type('number.integer').describe('Asking price for the car'),
  'price_change_percent?': type('number').describe(
    "Percentage difference between the cars's current price and ref_price i.e. last reported price",
  ),
  'ref_miles?': type('string').describe(
    'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
  ),
  'ref_miles_dt?': type('number.integer').describe(
    'The date at which the last miles was reported online. This is earlier to last_seen_date',
  ),
  'ref_price?': type('string').describe(
    'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
  ),
  'ref_price_dt?': type('number.integer').describe(
    'The date at which the last price was reported online. This is earlier to last_seen_date',
  ),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the car'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of car in dealers inventory'),
  'title_type?': type('string').describe('title_type of the listing'),
  'uvc_id?': type('string').describe('UVC ID of the car'),
  'vdp_url?': type('string').describe('Vehicle Details Page url of the specific car'),
  'vehicle_registration_mark?': type('string').describe(' Vehicle Registration Mark of the car'),
})
  .describe('Minimal set of attributes describing a listing')
  .configure({ ref: 'UKBaseListing' })

export type UKBaseListing = typeof UKBaseListingSchema.infer

export const UKCarSearchFacetsSchema = type({
  'base_exterior_color?': type(FacetItemSchema).array(),
  'base_interior_color?': type(FacetItemSchema).array(),
  'body_subtype?': type(FacetItemSchema).array(),
  'body_type?': type(FacetItemSchema).array(),
  'car_location_city?': type(FacetItemSchema).array(),
  'car_location_county?': type(FacetItemSchema).array(),
  'car_location_seller_name?': type(FacetItemSchema).array(),
  'car_location_street?': type(FacetItemSchema).array(),
  'car_location_zip?': type(FacetItemSchema).array(),
  'car_type?': type(FacetItemSchema).array(),
  'carfax_1_owner?': type(FacetItemSchema).array(),
  'carfax_clean_title?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'co2_emissions?': type(FacetItemSchema).array(),
  'cylinders?': type(FacetItemSchema).array(),
  'data_source?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'dealer_type?': type(FacetItemSchema).array(),
  'dealership_group_name?': type(FacetItemSchema).array(),
  'doors?': type(FacetItemSchema).array(),
  'drivetrain?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'engine_aspiration?': type(FacetItemSchema).array(),
  'engine_block?': type(FacetItemSchema).array(),
  'engine_size?': type(FacetItemSchema).array(),
  'exterior_color?': type(FacetItemSchema).array(),
  'fca_status?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'in_transit?': type(FacetItemSchema).array(),
  'insurance_group?': type(FacetItemSchema).array(),
  'interior_color?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'mas_code?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'num_owners?': type(FacetItemSchema).array(),
  'powertrain_type?': type(FacetItemSchema).array(),
  'seating_capacity?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'seller_type?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'trim?': type(FacetItemSchema).array(),
  'vehicle_registration_mark?': type(FacetItemSchema).array(),
  'vehicle_type?': type(FacetItemSchema).array(),
  'vrm?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
}).configure({ ref: 'UKCarSearchFacets' })

export type UKCarSearchFacets = typeof UKCarSearchFacetsSchema.infer

export const UKRVBuildSchema = type({
  'area?': type('string').describe('Area of the RV'),
  'berths?': type('string').describe('berths of RV'),
  'category?': type('string').describe('category of the RV'),
  'chassis?': type('string').describe('chassis of RV'),
  'drive_type?': type('string').describe('drive_type of RV'),
  'drivetrain?': type('string').describe('Drivetrain of the RV'),
  'engine?': type('string').describe('Engine of the RV'),
  'engine_size?': type('string').describe('engine_size of RV'),
  'exterior_length?': type('string').describe('exterior_length of RV'),
  'floorplan?': type('string').describe('floorplan of RV'),
  'floorplan_layout?': type('string').describe('floorplan_layout of RV'),
  'fuel_type?': type('string').describe('Fuel type of the RV'),
  'gvwr?': type('string').describe('Gross Vehicle Weight Ratio of RV'),
  'interior_length?': type('string').describe('interior_length of RV'),
  'inventory_type?': type('string').describe('Inventory type of the RV'),
  'make?': type('string').describe('RV Make'),
  'model?': type('string').describe('RV model'),
  'mtplm?': type('string').describe('mtplm of RV'),
  'slideouts?': type('string').describe('Slideouts of the RV'),
  'steering?': type('string').describe('steering of RV'),
  'sub_category?': type('string').describe('sub_category of the RV'),
  'transmission?': type('string').describe('Transmission of the RV'),
  'width?': type('string').describe('width of RV'),
  'year?': type('number.integer').describe('Year of the RV'),
})
  .describe('Describes the RV specification')
  .configure({ ref: 'UKRVBuild' })

export type UKRVBuild = typeof UKRVBuildSchema.infer

export const UKRVBaseListingSchema = type({
  'availability_status?': type('string').describe('availability_status of the listing'),
  'build?': UKRVBuildSchema,
  'currency_indicator?': type('string').describe('currency_indicator of the listing'),
  'dealer?': NestDealerSchema,
  'dist?': type('number').describe(
    "Distance of the RV's location from the specified user lcoation",
  ),
  'exterior_color?': type('string').describe('Exterior color of the RV'),
  'first_seen_at?': type('number.integer').describe(
    'Listing first seen at first scraped timestamp',
  ),
  'first_seen_at_date?': type('string').describe('Listing first seen at first scraped date'),
  'heading?': type('string').describe('Listing title as displayed on the source website'),
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'interior_color?': type('string').describe('Interior color of the RV'),
  'inventory_type?': type('string').describe('Inventory type of RV'),
  'last_seen_at?': type('number.integer').describe('Listing last seen at (most recent) timestamp'),
  'last_seen_at_date?': type('string').describe('Listing last seen at (most recent) date'),
  'media?': ListingNestMediaSchema,
  'miles?': type('number.integer').describe('Odometer reading / reported miles usage for the RV'),
  'miles_indicator?': type('string').describe('miles_indicator of the listing'),
  'mot_expires?': type('string').describe('mot_expires of the listing'),
  'motorhome_build?': type('string').describe('motorhome_build of the listing'),
  'msrp?': type('number.integer').describe('MSRP for the RV'),
  'origin?': type('string').describe('origin of the listing'),
  'price?': type('number.integer').describe('Asking price for the RV'),
  'scraped_at?': type('number').describe('Listing last seen at date timestamp'),
  'scraped_at_date?': type('string').describe('Listing last seen at date'),
  'seller_type?': type('string').describe('Seller type for the RV'),
  'source?': type('string').describe('Source domain of the listing'),
  'stock_no?': type('string').describe('Stock number of RV in dealers inventory'),
  'vdp_url?': type('string').describe('Details Page url of the specific RV'),
  'vin?': type('string').describe('VIN for the RV'),
})
  .describe('Base RV listing')
  .configure({ ref: 'UKRVBaseListing' })

export type UKRVBaseListing = typeof UKRVBaseListingSchema.infer

export const UKRVSearchFacetsSchema = type({
  'berths?': type(FacetItemSchema).array(),
  'category?': type(FacetItemSchema).array(),
  'chassis?': type(FacetItemSchema).array(),
  'city?': type(FacetItemSchema).array(),
  'dealer_id?': type(FacetItemSchema).array(),
  'drive_type?': type(FacetItemSchema).array(),
  'drivetrain?': type(FacetItemSchema).array(),
  'engine?': type(FacetItemSchema).array(),
  'exterior_color?': type(FacetItemSchema).array(),
  'fuel_type?': type(FacetItemSchema).array(),
  'interior_color?': type(FacetItemSchema).array(),
  'inventory_type?': type(FacetItemSchema).array(),
  'make?': type(FacetItemSchema).array(),
  'model?': type(FacetItemSchema).array(),
  'postal_code?': type(FacetItemSchema).array(),
  'seller_name?': type(FacetItemSchema).array(),
  'source?': type(FacetItemSchema).array(),
  'state?': type(FacetItemSchema).array(),
  'steering?': type(FacetItemSchema).array(),
  'sub_category?': type(FacetItemSchema).array(),
  'transmission?': type(FacetItemSchema).array(),
  'year?': type(FacetItemSchema).array(),
  'zip?': type(FacetItemSchema).array(),
}).configure({ ref: 'UKRVSearchFacets' })

export type UKRVSearchFacets = typeof UKRVSearchFacetsSchema.infer

export const UKRVSearchRangeFacetsSchema = type({
  'exterior_length?': type({}),
  'interior_length?': type({}),
  'miles?': type({}),
  'price?': type({}),
  'width?': type({}),
}).configure({ ref: 'UKRVSearchRangeFacets' })

export type UKRVSearchRangeFacets = typeof UKRVSearchRangeFacetsSchema.infer

export const UKRVSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(UKRVBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
})
  .describe('RV search query response')
  .configure({ ref: 'UKRVSearchResponse' })

export type UKRVSearchResponse = typeof UKRVSearchResponseSchema.infer

export const UKSearchResponseSchema = type({
  'facets?': UKCarSearchFacetsSchema,
  'listings?': type(UKBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': CarSearchRangeFacetsSchema,
  'stats?': CarSearchStatsSchema,
})
  .describe('Search query response')
  .configure({ ref: 'UKSearchResponse' })

export type UKSearchResponse = typeof UKSearchResponseSchema.infer

export const VinReportSchema = type({
  'icon?': type('string').describe('icon url'),
  'some_text?': type('string').describe('Some descriptional text'),
}).configure({ ref: 'VinReport' })

export type VinReport = typeof VinReportSchema.infer

export const ActiveInventoryDateRangeParamsSchema = resolver(type('string'))
export const ApiKeyParamsSchema = resolver(type('string'))
export const AppendApiKeyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const BaseExteriorColorParamsSchema = resolver(type('string'))
export const BaseInteriorColorParamsSchema = resolver(type('string'))
export const BodySubtypeParamsSchema = resolver(type('string'))
export const BodyTypeParamsSchema = resolver(type('string'))
export const BoostParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .to('true | false'),
)
export const CarCarTypeParamsSchema = resolver(type("'new' | 'used' | 'certified'"))
export const CarCountryParamsSchema = resolver(type("'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'"))
export const CarDealerIdParamsSchema = resolver(type('string'))
export const CarDedupParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CarIncludeFinanceParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CarIncludeLeaseParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CarLocationCityParamsSchema = resolver(type('string'))
export const CarLocationCountyParamsSchema = resolver(type('string'))
export const CarLocationLatitudeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const CarLocationLongitudeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const CarLocationSellerNameParamsSchema = resolver(type('string'))
export const CarLocationStreetParamsSchema = resolver(type('string'))
export const CarLocationZipParamsSchema = resolver(type('string'))
export const CarNodedupParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CarPlotParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CarSellerTypeParamsSchema = resolver(type('string'))
export const CarSourceParamsSchema = resolver(type('string'))
export const CarTaxonomyVinsParamsSchema = resolver(type('string'))
export const CarTypeParamsSchema = resolver(type("'new' | 'used'"))
export const CarUkCountryParamsSchema = resolver(
  type("'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'"),
)
export const CarVinsParamsSchema = resolver(type('string'))
export const Carfax1OwnerParamsSchema = resolver(type("'true' | 'false'"))
export const CarfaxCleanTitleParamsSchema = resolver(type("'true' | 'false'"))
export const CityParamsSchema = resolver(type('string'))
export const CityMpgRangeParamsSchema = resolver(type('string'))
export const ClientFiltersParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .to('true | false'),
)
export const ColorParamsSchema = resolver(type('string'))
export const CountryParamsSchema = resolver(type("'US' | 'CA' | 'us' | 'ca'"))
export const CountyParamsSchema = resolver(type('string'))
export const CylindersParamsSchema = resolver(type('string'))
export const DealerIdParamsSchema = resolver(type('string'))
export const DealerNameParamsSchema = resolver(type('string'))
export const DealerTypeParamsSchema = resolver(type("'franchise' | 'independent'"))
export const DealershipGroupNameParamsSchema = resolver(type('string'))
export const Dom180RangeParamsSchema = resolver(type('string'))
export const DomActiveRangeParamsSchema = resolver(type('string'))
export const DomRangeParamsSchema = resolver(type('string'))
export const DoorsParamsSchema = resolver(type('string'))
export const DrivetrainParamsSchema = resolver(type('string'))
export const EngineParamsSchema = resolver(type('string'))
export const EngineAspirationParamsSchema = resolver(type('string'))
export const EngineBlockParamsSchema = resolver(type('string'))
export const EngineSizeParamsSchema = resolver(type('string'))
export const EngineSizeRangeParamsSchema = resolver(type('string'))
export const ExcludeCertifiedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ExcludeDealerIdsParamsSchema = resolver(type('string'))
export const ExcludeDealerListingsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ExcludeSourcesParamsSchema = resolver(type('string'))
export const ExcludeWriteOffCategoryParamsSchema = resolver(type('string'))
export const ExpiredParamsSchema = resolver(type("'true' | 'false'"))
export const ExteriorColorParamsSchema = resolver(type('string'))
export const FacetMinCountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const FacetSortParamsSchema = resolver(type("'count' | 'index'"))
export const FacetsParamsSchema = resolver(type('string'))
export const FcaStatusParamsSchema = resolver(type('string'))
export const FinanceDownPaymentParamsSchema = resolver(type('string'))
export const FinanceDownPaymentPerParamsSchema = resolver(type('string'))
export const FinanceEmpParamsSchema = resolver(type('string'))
export const FinanceLoanAprParamsSchema = resolver(type('string'))
export const FinanceLoanTermParamsSchema = resolver(type('string'))
export const FirstSeenAtMcDaysParamsSchema = resolver(type('string'))
export const FirstSeenAtMcRangeParamsSchema = resolver(type('string'))
export const FirstSeenAtSourceDaysParamsSchema = resolver(type('string'))
export const FirstSeenAtSourceRangeParamsSchema = resolver(type('string'))
export const FirstSeenDaysParamsSchema = resolver(type('string'))
export const FirstSeenRangeParamsSchema = resolver(type('string'))
export const FreshWaterCapacityParamsSchema = resolver(type('string'))
export const FuelTypeParamsSchema = resolver(type('string'))
export const GvwrParamsSchema = resolver(type('string'))
export const HighValueFeaturesParamsSchema = resolver(type('string'))
export const HighwayMpgRangeParamsSchema = resolver(type('string'))
export const IdParamsSchema = resolver(type('string'))
export const InTransitParamsSchema = resolver(type("'true' | 'false'"))
export const IncludeNonVinListingsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeRelevantLinksParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const InpathFullVinParamsSchema = resolver(
  type('string').narrow(
    (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
  ),
)
export const InpathVrmParamsSchema = resolver(type('string'))
export const InsuranceGroupParamsSchema = resolver(type('string'))
export const InteriorColorParamsSchema = resolver(type('string'))
export const InventoryCountRangeParamsSchema = resolver(type('string'))
export const InventoryTypeParamsSchema = resolver(type("'used' | 'new'"))
export const InventoryUrlParamsSchema = resolver(type('string'))
export const LastSeenDaysParamsSchema = resolver(type('string'))
export const LastSeenRangeParamsSchema = resolver(type('string'))
export const LatitudeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const LeaseDownPaymentParamsSchema = resolver(type('string'))
export const LeaseEmpParamsSchema = resolver(type('string'))
export const LeaseTermParamsSchema = resolver(type('string'))
export const ListingCountRangeParamsSchema = resolver(type('string'))
export const LongitudeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const MakeParamsSchema = resolver(type('string'))
export const MatchParamsSchema = resolver(type('string'))
export const MilesRangeParamsSchema = resolver(type('string'))
export const MinPhotoLinksParamsSchema = resolver(type('string'))
export const MinPhotoLinksCachedParamsSchema = resolver(type('string'))
export const MmParamsSchema = resolver(type('string'))
export const ModelParamsSchema = resolver(type('string'))
export const ModelOParamsSchema = resolver(type('string'))
export const MsaCodeParamsSchema = resolver(type('string'))
export const MsrpRangeParamsSchema = resolver(type('string'))
export const NhtsaRecallNumberParamsSchema = resolver(type('string'))
export const NonDefaultCountryParamsSchema = resolver(
  type("'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'"),
)
export const NumOwnersParamsSchema = resolver(type('string'))
export const NumberOfAwningsParamsSchema = resolver(type('string'))
export const OwnedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PhotoLinksParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PhotoLinksCachedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PostalCodeParamsSchema = resolver(type('string'))
export const PowertrainTypeParamsSchema = resolver(type('string'))
export const PriceChangeParamsSchema = resolver(type("'positive' | 'negative'"))
export const PriceChangeRangeParamsSchema = resolver(type('string'))
export const PriceRangeParamsSchema = resolver(type('string'))
export const RadiusParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
    ),
)
export const RangeFacetsParamsSchema = resolver(type('string'))
export const RankMilesRangeParamsSchema = resolver(type('string'))
export const RankPriceRangeParamsSchema = resolver(type('string'))
export const RowsParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
)
export const SearchTextParamsSchema = resolver(type('string'))
export const SeatingCapacityParamsSchema = resolver(type('string'))
export const SleepsParamsSchema = resolver(type('string'))
export const SortByParamsSchema = resolver(type('string'))
export const SortOrderParamsSchema = resolver(type("'asc' | 'desc' | 'ASC' | 'DESC'"))
export const SourceParamsSchema = resolver(type('string'))
export const StartParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
)
export const StateParamsSchema = resolver(type('string'))
export const StatsParamsSchema = resolver(type('string'))
export const StockNoParamsSchema = resolver(type('string'))
export const TransmissionParamsSchema = resolver(type('string'))
export const TrimParamsSchema = resolver(type('string'))
export const TrimOParamsSchema = resolver(type('string'))
export const TrimRParamsSchema = resolver(type('string'))
export const UkCityMpgRangeParamsSchema = resolver(type('string'))
export const UkCombinedMpgRangeParamsSchema = resolver(type('string'))
export const UkHighwayMpgRangeParamsSchema = resolver(type('string'))
export const UvcIdParamsSchema = resolver(type('string'))
export const VariantParamsSchema = resolver(type('string'))
export const VehicleTypeParamsSchema = resolver(type('string'))
export const VinParamsSchema = resolver(type('string'))
export const VrmParamsSchema = resolver(type('string'))
export const WriteOffCategoryParamsSchema = resolver(type('string'))
export const YearParamsSchema = resolver(
  type('string').narrow(
    (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
  ),
)
export const YearRangeParamsSchema = resolver(type('string'))
export const YmmParamsSchema = resolver(type('string'))
export const YmmtParamsSchema = resolver(type('string'))
export const ZipParamsSchema = resolver(type('string'))

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CarRankRequestSchema) } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}
