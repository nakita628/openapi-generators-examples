import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AveragesSchema = type({
  'age?': type('number').describe('Average age of the car'),
  'dom?': type('number').describe(
    'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
  ),
  'miles?': type('number').describe('Mean miles value for the car'),
  'msrp?': type('number').describe('Mean msrp value for the car'),
  'price?': type('number').describe('Mean price value for the car'),
  'units?': type('number').describe('No of units for this car on the market'),
})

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
}).describe('Describes the Car specification')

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
})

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
})

export type ListingFinance = typeof ListingFinanceSchema.infer

export const ListingLeaseSchema = type({
  'down_payment?': type('number').describe('Down payment for this lease offer'),
  'estimated_monthly_payment?': type('number').describe(
    'estimated monthly payment for this lease offer',
  ),
  'lease_term?': type('number.integer').describe('Lease term for this lease offer'),
})

export type ListingLease = typeof ListingLeaseSchema.infer

export const ListingNestMediaSchema = type({
  'photo_links?': type('string[]').describe('A list of photo urls for the car'),
  'photo_links_cached?': type('string[]').describe('A list of cached photo urls for the car'),
})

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
}).describe('Minimal set of attributes describing a listing')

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
}).describe('Sales stats response')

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
}).describe('Single popular car in array')

export type BasePopular = typeof BasePopularSchema.infer

export const CRMResponseSchema = type({
  'for_sale?': type('string').describe(
    'Boolean to indicate whether given vin has had listing after given date or not',
  ),
})

export type CRMResponse = typeof CRMResponseSchema.infer

export const CacheImageResponseSchema = type('File').describe('Cached JPEG image')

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
})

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
}).describe('Represents a full list of attributes available with Marketcheck for a car')

export type Listing = typeof ListingSchema.infer

export const CarListingRankSchema = type({ 'ranked_listing?': type({}) }).describe(
  'Ranking query response',
)

export type CarListingRank = typeof CarListingRankSchema.infer

export const CarLocationSchema = type({
  'city?': type('string').describe('City of the car'),
  'county?': type('string').describe('County of the car'),
  'latitude?': type('string').describe('Latitude component of car location'),
  'longitude?': type('string').describe('Longitude component of car location'),
  'seller_name?': type('string').describe('Seller name of the car'),
  'street?': type('string').describe('Street address of the car'),
  'zip?': type('string').describe('Zip/Postal code of the car'),
})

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
}).describe('Ranking query request')

export type CarRankCriteria = typeof CarRankCriteriaSchema.infer

export const CarRankRequestSchema = type({
  'listing_ids?': type(type('string').describe('MC active listing id')).array(),
  'ranking_criteria?': type({}),
}).describe('Ranking query request')

export type CarRankRequest = typeof CarRankRequestSchema.infer

export const CarRankResponseSchema = type({
  'num_ranked?': type('number.integer').describe('The number of listings ranked'),
  'ranked_listings?': type(CarListingRankSchema).array(),
}).describe('Ranking query response')

export type CarRankResponse = typeof CarRankResponseSchema.infer

export const FacetItemSchema = type({
  'count?': type('number.integer').describe('Facet item count'),
  'item?': type('string').describe('Facet item'),
})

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
})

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
})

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
})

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
})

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
})

export type CarSearchStats = typeof CarSearchStatsSchema.infer

export const ClientFiltersRequestSchema = type({
  list: type(type('string').describe('List of string values for given field')).array(),
}).describe('A client filters request')

export type ClientFiltersRequest = typeof ClientFiltersRequestSchema.infer

export const ComparisonPointSchema = type({
  'dealer_indicator?': type('string').describe('Deal Indicator'),
  'fair_deal_price?': type('number').describe('Fair Deal Price'),
  'similar_vehicles_count?': type('number').describe('Similar Vehicles Count'),
  'vin_price?': type('number').describe('Price for Vin'),
})

export type ComparisonPoint = typeof ComparisonPointSchema.infer

export const CompetitorsCarDetailsSchema = type({
  'avg_market_value?': type('string').describe('Estimated market value'),
  'miles?': type('string').describe('mileage of car'),
  'name?': type('string').describe('Current car name'),
  'price?': type('string').describe('price of car'),
})

export type CompetitorsCarDetails = typeof CompetitorsCarDetailsSchema.infer

export const CompetitorsSameCarsSchema = type({
  'avg_market_value?': type('number').describe(
    'Estimated market value of year make model combination',
  ),
  'avg_miles?': type('number').describe('Mileage of year make model combination'),
  'avg_price?': type('number').describe('Price of year make model combination'),
  'name?': type('string').describe('ymm_comb_name'),
})

export type CompetitorsSameCars = typeof CompetitorsSameCarsSchema.infer

export const CompetitorsSimilarCarsSchema = type({
  'avg_market_value?': type('number').describe(
    'Average market value of year make model combination',
  ),
  'avg_miles?': type('number').describe('Average mileage of year make model combination'),
  'avg_price?': type('number').describe('Average price of year make model combination'),
  'name?': type('string').describe('ymm_comb_name'),
})

export type CompetitorsSimilarCars = typeof CompetitorsSimilarCarsSchema.infer

export const CompetitorsPointSchema = type({
  'current_car?': CompetitorsCarDetailsSchema,
  'same_car_models?': type(CompetitorsSameCarsSchema).array(),
  'similar_car_models?': type(CompetitorsSimilarCarsSchema).array(),
})

export type CompetitorsPoint = typeof CompetitorsPointSchema.infer

export const DailyStatsNestedJsonSchema = type({
  'interquartile_range?': type('number').describe('Interquartile range'),
  'mean?': type('number').describe('Mean'),
  'median?': type('number').describe('Median'),
  'population_standard_deviation?': type('number').describe('population standard deviation'),
  'standard_deviation?': type('number').describe('Standard Deviation'),
  'trimmed_mean?': type('number').describe('Trimmed Mean'),
  'variance?': type('number').describe('variance'),
}).describe('All nested JSON of stats')

export type DailyStatsNestedJson = typeof DailyStatsNestedJsonSchema.infer

export const DailyStatsSchema = type({
  'dom?': DailyStatsNestedJsonSchema,
  'miles_stats?': DailyStatsNestedJsonSchema,
  'price_stats?': DailyStatsNestedJsonSchema,
  'units_for_sale?': type('number').describe('Number of units of this car for sale on the market'),
})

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
})

export type Dealer = typeof DealerSchema.infer

export const DealerLandingPageSchema = type({
  'crawled_at?': type('number').describe(
    'The timestamp indicating the time when the SRP was cached',
  ),
  'html?': type('string').describe('The HTML string for the listing web page'),
  'srp_url?': type('string').describe('The URL of the SRP'),
}).describe('Describes the dealer landing page (SRP) HTML object')

export type DealerLandingPage = typeof DealerLandingPageSchema.infer

export const RatingComponentsSchema = type({
  'actual_rating?': type('number').describe('rating of car on that condition'),
  'rating_condition?': type('string').describe('Specifices rating condition parameter'),
})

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
})

export type DealerRating = typeof DealerRatingSchema.infer

export const ReviewComponentsSchema = type({
  'actual_review?': type('string').describe('review of car given by current user'),
  'user_name?': type('string').describe('Name of user who has given review'),
  'user_rating?': type('number').describe('rating for dealer given by user ranging from 1-5'),
})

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
})

export type DealerReview = typeof DealerReviewSchema.infer

export const DealersResponseSchema = type({
  'dealers?': type(DealerSchema).array(),
  'num_found?': type('number.integer').describe('number of dealers found'),
}).describe('Dealers Response')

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
})

export type DepreciationStats = typeof DepreciationStatsSchema.infer

export const DepreciationPointSchema = type({
  'similar_models?': type(DepreciationStatsSchema).array(),
})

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
})

export type Economy = typeof EconomySchema.infer

export const ErrorSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'message?': type('string').describe('Error message'),
})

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
}).describe('Fare value of a car')

export type FareValue = typeof FareValueSchema.infer

export const FuelEfficiencySchema = type({
  'annual_miles?': type('number').describe('Annual Miles of Car'),
  'city_mileage?': type('string').describe('City Mileage in MPG'),
  'combined_mileage?': type('string').describe('Combined Mileage'),
  'highway_mileage?': type('string').describe('Highway Mileage in MPG'),
  'monthly_fuel_expense?': type('number').describe('Monthly fuel expense'),
})

export type FuelEfficiency = typeof FuelEfficiencySchema.infer

export const GetClientFiltersResponseSchema = type({
  'list?': type('string').describe('Description of operation'),
  'status?': type('number.integer').describe('status code of operation'),
}).describe('A client filters response')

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
}).describe('Describes the Heavy Equipments specification')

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
}).describe('Base heavy equipment listing')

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
}).describe('Describes the RV specification')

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
}).describe('Represents a full list of attributes available with Marketcheck for a car')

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
})

export type HeavyEquipmentsSearchFacets = typeof HeavyEquipmentsSearchFacetsSchema.infer

export const HeavyEquipmentsSearchRangeFacetsSchema = type({
  'hours_used?': type({}),
  'miles?': type({}),
  'price?': type({}),
})

export type HeavyEquipmentsSearchRangeFacets = typeof HeavyEquipmentsSearchRangeFacetsSchema.infer

export const HeavyEquipmentsSearchStatsSchema = type({
  'hours_used?': StatsItemSchema,
  'miles?': StatsItemSchema,
  'price?': StatsItemSchema,
})

export type HeavyEquipmentsSearchStats = typeof HeavyEquipmentsSearchStatsSchema.infer

export const HeavyEquipmentsSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(HeavyEquipmentsBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
}).describe('Heavy Equipments search query response')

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
}).describe('Represents a car history entry')

export type HistoricalListing = typeof HistoricalListingSchema.infer

export const ListingDebugAttributesSchema = type({
  'cycle_id?': type('number').describe('Cycle id'),
  'robot_id?': type('number').describe('Robot id'),
  'scraped_at?': type('string').describe('Scraped date and time'),
  'taxonomy_vin?': type('string').describe('Taxonomy vin'),
  'template_id?': type('number').describe('Template id'),
  'user_id?': type('number').describe('User id'),
})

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
})

export type ListingExtraAttributes = typeof ListingExtraAttributesSchema.infer

export const ListingMediaSchema = type({
  'id?': type('string').describe(
    'Unique identifier representing a specific listing from the Marketcheck database',
  ),
  'photo_links?': type('string[]').describe('A list of photo urls for the car'),
  'photo_url?': type('string').describe('Single photo url of the car'),
})

export type ListingMedia = typeof ListingMediaSchema.infer

export const ListingVDPSchema = type({
  'crawled_at?': type('number').describe(
    'The timestamp indicating the time when the VDP was cached',
  ),
  'html?': type('string').describe('The HTML string for the listing web page'),
  'vdp_url?': type('string').describe('The URL of the VDP'),
}).describe('Describes the VDP (Vehicle Details Page) HTML object')

export type ListingVDP = typeof ListingVDPSchema.infer

export const LocationSchema = type({
  'city?': type('string').describe('City of the listing'),
  'latitude?': type('number').describe('Latitude component of the location'),
  'longitude?': type('number').describe('Longitude component of the location'),
  'state?': type('string').describe('State of the listing'),
  'zip?': type('string').describe('Zip of the listing'),
}).describe('Represents a location')

export type Location = typeof LocationSchema.infer

export const MakeModelSchema = type({ 'make?': 'string', 'model?': 'string' })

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
}).describe('Describes Market days supply results for year make model trim combination')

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
}).describe('Describes the Motorcycle specification')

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
}).describe('Base motorcycle listing')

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
}).describe('Represents a full list of attributes available with Marketcheck for a car')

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
})

export type MotorcycleSearchFacets = typeof MotorcycleSearchFacetsSchema.infer

export const MotorcycleSearchRangeFacetsSchema = type({ 'miles?': type({}), 'price?': type({}) })

export type MotorcycleSearchRangeFacets = typeof MotorcycleSearchRangeFacetsSchema.infer

export const MotorcycleSearchStatsSchema = type({
  'miles?': StatsItemSchema,
  'price?': StatsItemSchema,
})

export type MotorcycleSearchStats = typeof MotorcycleSearchStatsSchema.infer

export const MotorcycleSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(MotorcycleBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
}).describe('Motorcycle search query response')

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
}).describe('Describes the NeoVIN specification')

export type NeoVIN = typeof NeoVINSchema.infer

export const PlotPointSchema = type({
  'dom?': type('number').describe('DOM'),
  'id?': type('string').describe('Listing id'),
  'miles?': type('number').describe('Miles'),
  'msrp?': type('number').describe('Msrp'),
  'price?': type('number').describe('Price'),
  'seller_name?': type('string').describe('Seller name'),
  'vin?': type('string').describe('Vin'),
})

export type PlotPoint = typeof PlotPointSchema.infer

export const PopularCarsSchema = type({
  'new_top50?': type(BasePopularSchema).array().describe('Array of all new top 50 cars'),
  'used_top50?': type(BasePopularSchema).array().describe('Array of all used top 50 cars'),
}).describe('Top 50 popular cars')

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
})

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
}).describe('Specs of predicted vehicle')

export type PredictedSpecs = typeof PredictedSpecsSchema.infer

export const PricePredictionSchema = type({
  'predicted_price?': type('number.integer').describe('Actual predicted price of a car'),
  'price_range?': type({
    'lower_bound?': type('number.integer').describe('Lower bound'),
    'upper_bound?': type('number.integer').describe('Upper bound'),
  }).describe('Price range around the predicted price, estimating the error in predicted price'),
  'specs?': PredictedSpecsSchema,
}).describe('Predicted price of a car')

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
}).describe('Base RV listing')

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
}).describe('Represents a full list of attributes available with Marketcheck for a car')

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
})

export type RVSearchFacets = typeof RVSearchFacetsSchema.infer

export const RVSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(RVBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
}).describe('RV search query response')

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
}).describe('Describes the Safety Ratings of current listing')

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
}).describe('Sales count query response')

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
}).describe('Search auto complete query response')

export type SearchAutoCompleteResponse = typeof SearchAutoCompleteResponseSchema.infer

export const SearchResponseSchema = type({
  'facets?': CarSearchFacetsSchema,
  'listings?': type(BaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': CarSearchRangeFacetsSchema,
  'stats?': CarSearchStatsSchema,
}).describe('Search query response')

export type SearchResponse = typeof SearchResponseSchema.infer

export const SetClientFiltersResponseSchema = type({
  'message?': type('string').describe('Description of operation'),
  'status?': type('number.integer').describe('status code of operation'),
}).describe('A client filters response')

export type SetClientFiltersResponse = typeof SetClientFiltersResponseSchema.infer

export const SpecsAutoCompleteResponseSchema = type({
  'terms?': type(
    type('string').describe('The actual term that either has prefix or contains given input'),
  ).array(),
}).describe('Specs auto complete query response')

export type SpecsAutoCompleteResponse = typeof SpecsAutoCompleteResponseSchema.infer

export const TrendPointSchema = type({
  'dom?': type('number').describe('Days on Market'),
  'miles?': type('number').describe('Miles'),
  'msrp?': type('number').describe('MSRP'),
  'price?': type('number').describe('Price'),
  'units?': type('number').describe('Units'),
})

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
}).describe('Minimal set of attributes describing a listing')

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
})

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
}).describe('Describes the RV specification')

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
}).describe('Base RV listing')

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
})

export type UKRVSearchFacets = typeof UKRVSearchFacetsSchema.infer

export const UKRVSearchRangeFacetsSchema = type({
  'exterior_length?': type({}),
  'interior_length?': type({}),
  'miles?': type({}),
  'price?': type({}),
  'width?': type({}),
})

export type UKRVSearchRangeFacets = typeof UKRVSearchRangeFacetsSchema.infer

export const UKRVSearchResponseSchema = type({
  'facets?': type({}),
  'listings?': type(UKRVBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': type({}),
  'stats?': type({}),
}).describe('RV search query response')

export type UKRVSearchResponse = typeof UKRVSearchResponseSchema.infer

export const UKSearchResponseSchema = type({
  'facets?': UKCarSearchFacetsSchema,
  'listings?': type(UKBaseListingSchema).array(),
  'num_found?': type('number.integer').describe('The number of listings found'),
  'range_facets?': CarSearchRangeFacetsSchema,
  'stats?': CarSearchStatsSchema,
}).describe('Search query response')

export type UKSearchResponse = typeof UKSearchResponseSchema.infer

export const VinReportSchema = type({
  'icon?': type('string').describe('icon url'),
  'some_text?': type('string').describe('Some descriptional text'),
})

export type VinReport = typeof VinReportSchema.infer

export const ActiveInventoryDateRangeParamsSchema = type('string')
export const ApiKeyParamsSchema = type('string')
export const AppendApiKeyParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const BaseExteriorColorParamsSchema = type('string')
export const BaseInteriorColorParamsSchema = type('string')
export const BodySubtypeParamsSchema = type('string')
export const BodyTypeParamsSchema = type('string')
export const BoostParamsSchema = type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
  .to('true | false')
export const CarCarTypeParamsSchema = type("'new' | 'used' | 'certified'")
export const CarCountryParamsSchema = type("'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'")
export const CarDealerIdParamsSchema = type('string')
export const CarDedupParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CarIncludeFinanceParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CarIncludeLeaseParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CarLocationCityParamsSchema = type('string')
export const CarLocationCountyParamsSchema = type('string')
export const CarLocationLatitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const CarLocationLongitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const CarLocationSellerNameParamsSchema = type('string')
export const CarLocationStreetParamsSchema = type('string')
export const CarLocationZipParamsSchema = type('string')
export const CarNodedupParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CarPlotParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CarSellerTypeParamsSchema = type('string')
export const CarSourceParamsSchema = type('string')
export const CarTaxonomyVinsParamsSchema = type('string')
export const CarTypeParamsSchema = type("'new' | 'used'")
export const CarUkCountryParamsSchema = type(
  "'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
)
export const CarVinsParamsSchema = type('string')
export const Carfax1OwnerParamsSchema = type("'true' | 'false'")
export const CarfaxCleanTitleParamsSchema = type("'true' | 'false'")
export const CityParamsSchema = type('string')
export const CityMpgRangeParamsSchema = type('string')
export const ClientFiltersParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
)
  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
  .to('true | false')
export const ColorParamsSchema = type('string')
export const CountryParamsSchema = type("'US' | 'CA' | 'us' | 'ca'")
export const CountyParamsSchema = type('string')
export const CylindersParamsSchema = type('string')
export const DealerIdParamsSchema = type('string')
export const DealerNameParamsSchema = type('string')
export const DealerTypeParamsSchema = type("'franchise' | 'independent'")
export const DealershipGroupNameParamsSchema = type('string')
export const Dom180RangeParamsSchema = type('string')
export const DomActiveRangeParamsSchema = type('string')
export const DomRangeParamsSchema = type('string')
export const DoorsParamsSchema = type('string')
export const DrivetrainParamsSchema = type('string')
export const EngineParamsSchema = type('string')
export const EngineAspirationParamsSchema = type('string')
export const EngineBlockParamsSchema = type('string')
export const EngineSizeParamsSchema = type('string')
export const EngineSizeRangeParamsSchema = type('string')
export const ExcludeCertifiedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ExcludeDealerIdsParamsSchema = type('string')
export const ExcludeDealerListingsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ExcludeSourcesParamsSchema = type('string')
export const ExcludeWriteOffCategoryParamsSchema = type('string')
export const ExpiredParamsSchema = type("'true' | 'false'")
export const ExteriorColorParamsSchema = type('string')
export const FacetMinCountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const FacetSortParamsSchema = type("'count' | 'index'")
export const FacetsParamsSchema = type('string')
export const FcaStatusParamsSchema = type('string')
export const FinanceDownPaymentParamsSchema = type('string')
export const FinanceDownPaymentPerParamsSchema = type('string')
export const FinanceEmpParamsSchema = type('string')
export const FinanceLoanAprParamsSchema = type('string')
export const FinanceLoanTermParamsSchema = type('string')
export const FirstSeenAtMcDaysParamsSchema = type('string')
export const FirstSeenAtMcRangeParamsSchema = type('string')
export const FirstSeenAtSourceDaysParamsSchema = type('string')
export const FirstSeenAtSourceRangeParamsSchema = type('string')
export const FirstSeenDaysParamsSchema = type('string')
export const FirstSeenRangeParamsSchema = type('string')
export const FreshWaterCapacityParamsSchema = type('string')
export const FuelTypeParamsSchema = type('string')
export const GvwrParamsSchema = type('string')
export const HighValueFeaturesParamsSchema = type('string')
export const HighwayMpgRangeParamsSchema = type('string')
export const IdParamsSchema = type('string')
export const InTransitParamsSchema = type("'true' | 'false'")
export const IncludeNonVinListingsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IncludeRelevantLinksParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const InpathFullVinParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
)
export const InpathVrmParamsSchema = type('string')
export const InsuranceGroupParamsSchema = type('string')
export const InteriorColorParamsSchema = type('string')
export const InventoryCountRangeParamsSchema = type('string')
export const InventoryTypeParamsSchema = type("'used' | 'new'")
export const InventoryUrlParamsSchema = type('string')
export const LastSeenDaysParamsSchema = type('string')
export const LastSeenRangeParamsSchema = type('string')
export const LatitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const LeaseDownPaymentParamsSchema = type('string')
export const LeaseEmpParamsSchema = type('string')
export const LeaseTermParamsSchema = type('string')
export const ListingCountRangeParamsSchema = type('string')
export const LongitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const MakeParamsSchema = type('string')
export const MatchParamsSchema = type('string')
export const MilesRangeParamsSchema = type('string')
export const MinPhotoLinksParamsSchema = type('string')
export const MinPhotoLinksCachedParamsSchema = type('string')
export const MmParamsSchema = type('string')
export const ModelParamsSchema = type('string')
export const ModelOParamsSchema = type('string')
export const MsaCodeParamsSchema = type('string')
export const MsrpRangeParamsSchema = type('string')
export const NhtsaRecallNumberParamsSchema = type('string')
export const NonDefaultCountryParamsSchema = type(
  "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
)
export const NumOwnersParamsSchema = type('string')
export const NumberOfAwningsParamsSchema = type('string')
export const OwnedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PhotoLinksParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PhotoLinksCachedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PostalCodeParamsSchema = type('string')
export const PowertrainTypeParamsSchema = type('string')
export const PriceChangeParamsSchema = type("'positive' | 'negative'")
export const PriceChangeRangeParamsSchema = type('string')
export const PriceRangeParamsSchema = type('string')
export const RadiusParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
  )
export const RangeFacetsParamsSchema = type('string')
export const RankMilesRangeParamsSchema = type('string')
export const RankPriceRangeParamsSchema = type('string')
export const RowsParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
export const SearchTextParamsSchema = type('string')
export const SeatingCapacityParamsSchema = type('string')
export const SleepsParamsSchema = type('string')
export const SortByParamsSchema = type('string')
export const SortOrderParamsSchema = type("'asc' | 'desc' | 'ASC' | 'DESC'")
export const SourceParamsSchema = type('string')
export const StartParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
export const StateParamsSchema = type('string')
export const StatsParamsSchema = type('string')
export const StockNoParamsSchema = type('string')
export const TransmissionParamsSchema = type('string')
export const TrimParamsSchema = type('string')
export const TrimOParamsSchema = type('string')
export const TrimRParamsSchema = type('string')
export const UkCityMpgRangeParamsSchema = type('string')
export const UkCombinedMpgRangeParamsSchema = type('string')
export const UkHighwayMpgRangeParamsSchema = type('string')
export const UvcIdParamsSchema = type('string')
export const VariantParamsSchema = type('string')
export const VehicleTypeParamsSchema = type('string')
export const VinParamsSchema = type('string')
export const VrmParamsSchema = type('string')
export const WriteOffCategoryParamsSchema = type('string')
export const YearParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
)
export const YearRangeParamsSchema = type('string')
export const YmmParamsSchema = type('string')
export const YmmtParamsSchema = type('string')
export const ZipParamsSchema = type('string')

export const AuthorizeEndpointSecurityScheme = { scheme: 'basic', type: 'http' }

export const CarRankRequestRequestBody = {
  content: { 'application/json': { schema: CarRankRequestSchema } },
  description: 'Inputs needed for ranking a group of car listings',
  required: true,
}

export const getCarDealerInventoryActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'dealer_id?': 'string',
      'vin?': 'string',
      'source?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'dealer_name?': 'string',
      'dealership_group_name?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'inventory_count_range?': 'string',
      'in_transit?': "'true' | 'false'",
      'seating_capacity?': 'string',
      'engine_size_range?': 'string',
      'powertrain_type?': 'string',
      'min_photo_links?': 'string',
      'min_photo_links_cached?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getCarRecallVinHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getClientConfigureGetHandler = defineHandler({
  query: {
    '~standard': type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" })['~standard'],
  },
})

export const postClientConfigureSetHandler = defineHandler({
  query: {
    '~standard': type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" })['~standard'],
  },
  form: {
    '~standard': type({ csvfile: type('File').describe('csv file with filters') })['~standard'],
  },
})

export const getCrmCheckCarVinHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'api_key?': 'string',
      sale_date: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': CRMResponseSchema['~standard'] },
})

export const getDealerCarUkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DealerSchema['~standard'] },
})

export const getDealerCarIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DealerSchema['~standard'] },
})

export const getDealerHeavyEquipmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DealerSchema['~standard'] },
})

export const getDealerMotorcycleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DealerSchema['~standard'] },
})

export const getDealerRvIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DealerSchema['~standard'] },
})

export const getDealersCarHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?':
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'dealer_type?': "'franchise' | 'independent'",
      'city?': 'string',
      'state?': 'string',
      'listing_count_range?': 'string',
      'inventory_url?': 'string',
      'zip?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': 'string',
      'range_facets?': 'string',
    })['~standard'],
  },
  response: { '~standard': DealersResponseSchema['~standard'] },
})

export const getDealersCarUkHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?':
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'dealer_type?': "'franchise' | 'independent'",
      'city?': 'string',
      'county?': 'string',
      'listing_count_range?': 'string',
      'inventory_url?': 'string',
      'postal_code?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': 'string',
      'range_facets?': 'string',
    })['~standard'],
  },
  response: { '~standard': DealersResponseSchema['~standard'] },
})

export const getDealersHeavyEquipmentHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?':
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'dealer_type?': "'franchise' | 'independent'",
      'city?': 'string',
      'state?': 'string',
      'listing_count_range?': 'string',
      'inventory_url?': 'string',
      'zip?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': 'string',
      'range_facets?': 'string',
    })['~standard'],
  },
  response: { '~standard': DealersResponseSchema['~standard'] },
})

export const getDealersMotorcycleHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?':
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'dealer_type?': "'franchise' | 'independent'",
      'city?': 'string',
      'state?': 'string',
      'listing_count_range?': 'string',
      'inventory_url?': 'string',
      'zip?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': 'string',
      'range_facets?': 'string',
    })['~standard'],
  },
  response: { '~standard': DealersResponseSchema['~standard'] },
})

export const getDealersRvHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'country?':
        "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'dealer_type?': "'franchise' | 'independent'",
      'city?': 'string',
      'state?': 'string',
      'listing_count_range?': 'string',
      'inventory_url?': 'string',
      'zip?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facets?': 'string',
      'range_facets?': 'string',
    })['~standard'],
  },
  response: { '~standard': DealersResponseSchema['~standard'] },
})

export const getDecodeCarEpiVinSpecsHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': BuildSchema['~standard'] },
})

export const getDecodeCarNeovinVinSpecsHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'include_generic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force_decode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NeoVINSchema['~standard'] },
})

export const getDecodeCarVinSpecsHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': BuildSchema['~standard'] },
})

export const getHistoryCarUkVrmHandler = defineHandler({
  param: { '~standard': type({ vrm: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_duplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(HistoricalListingSchema).array()['~standard'] },
})

export const getHistoryCarVinHandler = defineHandler({
  param: {
    '~standard': type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'fields?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_duplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(HistoricalListingSchema).array()['~standard'] },
})

export const getImageCacheCarListingIDImageIDHandler = defineHandler({
  param: { '~standard': type({ listingID: 'string', imageID: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': CacheImageResponseSchema['~standard'] },
})

export const getListingCarAuctionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListingSchema['~standard'] },
})

export const getListingCarAuctionIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingCarAuctionIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingCarFsboIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListingSchema['~standard'] },
})

export const getListingCarFsboIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingCarFsboIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingCarUkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingSchema['~standard'] },
})

export const getListingCarUkIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingCarUkIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingCarIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListingSchema['~standard'] },
})

export const getListingCarIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingCarIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingHeavyEquipmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': HeavyEquipmentsListingSchema['~standard'] },
})

export const getListingHeavyEquipmentIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingHeavyEquipmentIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingMotorcycleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': MotorcycleListingSchema['~standard'] },
})

export const getListingMotorcycleIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingMotorcycleIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingRvUkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': RVListingSchema['~standard'] },
})

export const getListingRvUkIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingRvUkIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getListingRvIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': RVListingSchema['~standard'] },
})

export const getListingRvIdExtraHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingExtraAttributesSchema['~standard'] },
})

export const getListingRvIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': 'string' })['~standard'] },
  response: { '~standard': ListingMediaSchema['~standard'] },
})

export const getMdsCarHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'vin?': type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'zip?': 'string',
      'msa_code?': 'string',
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'country?': "'US' | 'CA' | 'us' | 'ca'",
      'state?': 'string',
      'city?': 'string',
      'ymmt?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'dealer_id?': 'string',
      'source?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'dealership_group_name?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'engine_size_range?': 'string',
    })['~standard'],
  },
  response: { '~standard': MdsSchema['~standard'] },
})

export const getPopularCarsHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      car_type: "'new' | 'used'",
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    })['~standard'],
  },
  response: { '~standard': PopularCarsSchema['~standard'] },
})

export const getPredictCarPriceHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'vin?': 'string',
      car_type: "'used' | 'new'",
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'is_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'carfax_1_owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'carfax_clean_title?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'transmission?': "'Manual' | 'Automatic'",
      'drivetrain?': "'4WD' | 'AWD' | 'FWD' | 'RWD'",
      'engine_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'engine_block?': "'I' | 'V' | 'H'",
      'cylinders?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'doors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'highway_mpg?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'city_mpg?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'miles?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zip?': 'string',
      'country?': "'us' | 'ca'",
    })['~standard'],
  },
  response: { '~standard': PricePredictionSchema['~standard'] },
})

export const getPredictCarUkFmvHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'vrm?': 'string',
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'make?': 'string',
      'model?': 'string',
      'variant?': 'string',
      'miles?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'postal_code?': 'string',
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FareValueSchema['~standard'] },
})

export const getPredictCarUkPriceHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'vrm?': 'string',
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'base_exterior_color?': 'string',
      'transmission?': "'Manual' | 'Automatic'",
      'drivetrain?': 'string',
      'engine_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cylinders?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'doors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fuel_type?': 'string',
      'highway_mpg?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'city_mpg?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'combined_mpg?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'miles?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zip?': 'string',
    })['~standard'],
  },
  response: { '~standard': PricePredictionSchema['~standard'] },
})

export const getSalesCarHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'car_type?': "'new' | 'used'",
      'make?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      'vin?': 'string',
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    })['~standard'],
  },
  response: { '~standard': SalesSchema['~standard'] },
})

export const getSearchCarActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'source?': 'string',
      'state?': 'string',
      'city?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'inventory_count_range?': 'string',
      'dealer_id?': 'string',
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'in_transit?': "'true' | 'false'",
      'seating_capacity?': 'string',
      'powertrain_type?': 'string',
      'price_change?': "'positive' | 'negative'",
      'price_change_range?': 'string',
      'active_inventory_date_range?': 'string',
      'engine_size_range?': 'string',
      'high_value_features?': 'string',
      'min_photo_links?': 'string',
      'min_photo_links_cached?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const postSearchCarActiveRankHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'inventory_type?': "'used' | 'new'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': CarRankRequestSchema['~standard'] },
  response: { '~standard': CarRankResponseSchema['~standard'] },
})

export const postSearchCarActiveRankListingsHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': CarRankRequestSchema['~standard'] },
  response: { '~standard': CarRankResponseSchema['~standard'] },
})

export const getSearchCarAuctionActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'source?': 'string',
      'dealer_id?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'inventory_count_range?': 'string',
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'in_transit?': "'true' | 'false'",
      'title_type?': "'clean' | 'salvage'",
      'seating_capacity?': 'string',
      'engine_size_range?': 'string',
      'min_photo_links?': 'string',
      'min_photo_links_cached?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getSearchCarAutoCompleteHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field: type.enumerated(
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
      ),
      input: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_block?': 'string',
      'state?': 'string',
      'city?': 'string',
      'source?': 'string',
      'dealer_id?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca'",
      'car_type?': "'new' | 'used'",
      'include_non_vin_listings?': "'true' | 'false'",
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'index' | 'count'",
      'seller_type?': 'string',
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'inventory_count_range?': 'string',
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'in_transit?': "'true' | 'false'",
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchAutoCompleteResponseSchema['~standard'] },
})

export const getSearchCarFsboActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'source?': 'string',
      'dealer_id?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'inventory_count_range?': 'string',
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'exclude_dealer_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'in_transit?': "'true' | 'false'",
      'seating_capacity?': 'string',
      'engine_size_range?': 'string',
      'min_photo_links?': 'string',
      'min_photo_links_cached?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getSearchCarIncentiveOemHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'offer_type?': "'lease' | 'finance' | 'cash'",
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'msrp?': 'string',
      'apr?': 'string',
      'monthly?': 'string',
      'monthly_per_thousand?': 'string',
      'down_payment?': 'string',
      'due_at_signing?': 'string',
      'security_deposit?': 'string',
      'disposition_fee?': 'string',
      'acquisition_fee?': 'string',
      'duration?': 'string',
      'dealer_contribution?': 'string',
      'mileage_charge?': 'string',
      'mileage_charge_limit?': 'string',
      'cashback_amount?': 'string',
      'cashback_target_group?': 'string',
      'lease_end_purchase_option?': 'string',
      'net_capitalised_cost?': 'string',
      'gross_capitalised_cost?': 'string',
      'total_monthly_payment?': 'string',
      'zip?': 'string',
      'city?': 'string',
      'state?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca'",
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'search_text?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getSearchCarRecentsHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'dealer_id?': 'string',
      'vin?': 'string',
      'source?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'msa_code?': 'string',
      'dealer_name?': 'string',
      'dealership_group_name?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expired?': "'true' | 'false'",
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'in_transit?': "'true' | 'false'",
      'seating_capacity?': 'string',
      'active_inventory_date_range?': 'string',
      'engine_size_range?': 'string',
      'price_change_range?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getSearchCarUkActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'postal_code?': 'string',
      'zip?': 'string',
      'car_type?': "'new' | 'used'",
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'year_range?': 'string',
      'make?': 'string',
      'model?': 'string',
      'variant?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'body_type?': 'string',
      'ymmt?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'engine?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'msa_code?': 'string',
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'county?': 'string',
      'state?': 'string',
      'city?': 'string',
      'fuel_type?': 'string',
      'stock_no?': 'string',
      'dom_range?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'co2_emissions?': 'string',
      'insurance_group?': 'string',
      'vehicle_registration_mark?': 'string',
      'vehicle_registration_date_range?': 'string',
      'num_owners?': 'string',
      'inventory_count_range?': 'string',
      'source?': 'string',
      'dealer_id?': 'string',
      'exclude_sources?': 'string',
      'exclude_dealer_ids?': 'string',
      'in_transit?': "'true' | 'false'",
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'cylinders?': 'string',
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'write_off_category?': 'string',
      'exclude_write_off_category?': 'string',
      'fca_status?': 'string',
      'seating_capacity?': 'string',
      'vrm?': 'string',
      'powertrain_type?': 'string',
      'client_filters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'boost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'car_location_seller_name?': 'string',
      'car_location_street?': 'string',
      'car_location_city?': 'string',
      'car_location_county?': 'string',
      'car_location_zip?': 'string',
      'car_location_latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'car_location_longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_change?': "'positive' | 'negative'",
      'price_change_range?': 'string',
      'active_inventory_date_range?': 'string',
      'engine_size?': 'string',
      'engine_size_range?': 'string',
      'uvc_id?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'combined_mpg_range?': 'string',
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_photo_links?': 'string',
      'min_photo_links_cached?': 'string',
    })['~standard'],
  },
  response: { '~standard': UKSearchResponseSchema['~standard'] },
})

export const getSearchCarUkRecentsHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'zip?': 'string',
      'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lease_term?': 'string',
      'lease_down_payment?': 'string',
      'lease_emp?': 'string',
      'finance_loan_term?': 'string',
      'finance_loan_apr?': 'string',
      'finance_emp?': 'string',
      'finance_down_payment?': 'string',
      'finance_down_payment_per?': 'string',
      'car_type?': "'new' | 'used' | 'certified'",
      'carfax_1_owner?': "'true' | 'false'",
      'carfax_clean_title?': "'true' | 'false'",
      'year_range?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'dealer_id?': 'string',
      'vin?': 'string',
      'source?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'vins?': 'string',
      'taxonomy_vins?': 'string',
      'ymmt?': 'string',
      'match?': 'string',
      'cylinders?': 'string',
      'transmission?': 'string',
      'doors?': 'string',
      'drivetrain?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_aspiration?': 'string',
      'engine_block?': 'string',
      'highway_mpg_range?': 'string',
      'city_mpg_range?': 'string',
      'combined_mpg_range?': 'string',
      'miles_range?': 'string',
      'price_range?': 'string',
      'msrp_range?': 'string',
      'dom_range?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'first_seen_at_source_range?': 'string',
      'first_seen_at_mc_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'first_seen_at_source_days?': 'string',
      'first_seen_at_mc_days?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'include_non_vin_listings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'country?': "'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
      'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': 'string',
      'city?': 'string',
      'msa_code?': 'string',
      'dealer_name?': 'string',
      'dealership_group_name?': 'string',
      'trim_o?': 'string',
      'trim_r?': 'string',
      'dom_active_range?': 'string',
      'dom_180_range?': 'string',
      'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fuel_type?': 'string',
      'dealer_type?': "'franchise' | 'independent'",
      'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'photo_links_cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stock_no?': 'string',
      'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_relevant_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expired?': "'true' | 'false'",
      'exclude_dealer_ids?': 'string',
      'exclude_sources?': 'string',
      'in_transit?': "'true' | 'false'",
      'seating_capacity?': 'string',
      'insurance_group?': 'string',
      'vrm?': 'string',
      'num_owners?': 'string',
      'variant?': 'string',
      'postal_code?': 'string',
      'write_off_category?': 'string',
      'fca_status?': 'string',
      'active_inventory_date_range?': 'string',
      'engine_size_range?': 'string',
      'price_change_range?': 'string',
    })['~standard'],
  },
  response: { '~standard': UKSearchResponseSchema['~standard'] },
})

export const getSearchHeavyEquipmentActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'price_range?': 'string',
      'miles_range?': 'string',
      'msrp_range?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'search_text?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'inventory_type?': "'used' | 'new'",
      'stock_no?': 'string',
      'source?': 'string',
      'dealer_name?': 'string',
      'dealer_id?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'engine?': 'string',
      'fuel_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'body_type?': 'string',
      'category?': 'string',
      'sub_category?': 'string',
      'hours_used_range?': 'string',
      'state?': 'string',
      'city?': 'string',
      'zip?': 'string',
      'msa_code?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
    })['~standard'],
  },
  response: { '~standard': HeavyEquipmentsSearchResponseSchema['~standard'] },
})

export const getSearchHeavyEquipmentAutoCompleteHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field:
        "'make' | 'model' | 'trim' | 'body_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'category' | 'sub_category' | 'state' | 'city'",
      input: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'color?': 'string',
      'engine?': 'string',
      'state?': 'string',
      'city?': 'string',
      'inventory_type?': "'used' | 'new'",
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'index' | 'count'",
      'seller_type?': 'string',
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchAutoCompleteResponseSchema['~standard'] },
})

export const getSearchMotorcycleActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'price_range?': 'string',
      'miles_range?': 'string',
      'msrp_range?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'search_text?': 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'vin?': 'string',
      'taxonomy_vin?': 'string',
      'inventory_type?': "'used' | 'new'",
      'stock_no?': 'string',
      'source?': 'string',
      'dealer_id?': 'string',
      'color?': 'string',
      'body_type?': 'string',
      'vehicle_type?': 'string',
      'cylinders?': 'string',
      'drivetrain?': 'string',
      'engine?': 'string',
      'fuel_type?': 'string',
      'transmission?': 'string',
      'state?': 'string',
      'city?': 'string',
      'zip?': 'string',
      'msa_code?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
    })['~standard'],
  },
  response: { '~standard': MotorcycleSearchResponseSchema['~standard'] },
})

export const getSearchMotorcycleAutoCompleteHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field:
        "'make' | 'model' | 'trim' | 'body_type' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'color' | 'engine' | 'state' | 'city'",
      input: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'color?': 'string',
      'engine?': 'string',
      'state?': 'string',
      'city?': 'string',
      'inventory_type?': "'used' | 'new'",
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'index' | 'count'",
      'seller_type?': 'string',
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchAutoCompleteResponseSchema['~standard'] },
})

export const getSearchRvActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'price_range?': 'string',
      'miles_range?': 'string',
      'msrp_range?': 'string',
      'year_range?': 'string',
      'search_text?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'model_o?': 'string',
      'vin?': 'string',
      'inventory_type?': "'used' | 'new'",
      'stock_no?': 'string',
      'source?': 'string',
      'dealer_name?': 'string',
      'dealer_id?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'engine?': 'string',
      'fuel_type?': 'string',
      'transmission?': 'string',
      'class?': 'string',
      'state?': 'string',
      'city?': 'string',
      'zip?': 'string',
      'msa_code?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'slideouts?': 'string',
      'length_range?': 'string',
      'length?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'seating_capacity?': 'string',
      'fresh_water_capacity?': 'string',
      'sleeps?': 'string',
      'cylinders?': 'string',
      'number_of_awnings?': 'string',
      'doors?': 'string',
      'gvwr?': 'string',
    })['~standard'],
  },
  response: { '~standard': RVSearchResponseSchema['~standard'] },
})

export const getSearchRvAutoCompleteHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field:
        "'make' | 'model' | 'trim' | 'class' | 'transmission' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'state' | 'city'",
      input: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'color?': 'string',
      'engine?': 'string',
      'state?': 'string',
      'city?': 'string',
      'inventory_type?': "'used' | 'new'",
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'index' | 'count'",
      'seller_type?': 'string',
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'zip?': 'string',
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchAutoCompleteResponseSchema['~standard'] },
})

export const getSearchRvUkActiveHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'price_range?': 'string',
      'miles_range?': 'string',
      'msrp_range?': 'string',
      'year_range?': 'string',
      'search_text?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        ),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'vin?': 'string',
      'source?': 'string',
      'dealer_name?': 'string',
      'dealer_id?': 'string',
      'exterior_color?': 'string',
      'interior_color?': 'string',
      'engine_size?': 'string',
      'fuel_type?': 'string',
      'category?': 'string',
      'state?': 'string',
      'city?': 'string',
      'county?': 'string',
      'postal_code?': 'string',
      'zip?': 'string',
      'sort_by?': 'string',
      'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'facets?': 'string',
      'range_facets?': 'string',
      'facet_sort?': "'count' | 'index'",
      'stats?': 'string',
      'last_seen_range?': 'string',
      'first_seen_range?': 'string',
      'last_seen_days?': 'string',
      'first_seen_days?': 'string',
      'base_exterior_color?': 'string',
      'base_interior_color?': 'string',
      'seating_capacity?': 'string',
      'cylinders?': 'string',
      'doors?': 'string',
      'mtplm?': 'string',
      'sub_category?': 'string',
      'availability_status?': 'string',
      'berths?': 'string',
      'inventory_type?': "'used' | 'new'",
      'width_range?': 'string',
      'exterior_length_range?': 'string',
      'interior_length_range?': 'string',
      'drive_type?': 'string',
      'steering?': 'string',
      'chassis?': 'string',
      'transmission?': 'string',
    })['~standard'],
  },
  response: { '~standard': UKRVSearchResponseSchema['~standard'] },
})

export const getSpecsCarAutoCompleteHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field:
        "'make' | 'model' | 'trim' | 'body_type' | 'body_subtype' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'engine' | 'engine_size' | 'engine_block'",
      input: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_block?': 'string',
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': SpecsAutoCompleteResponseSchema['~standard'] },
})

export const getSpecsCarTermsHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      field: 'string',
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': 'string',
      'model?': 'string',
      'trim?': 'string',
      'body_type?': 'string',
      'body_subtype?': 'string',
      'vehicle_type?': 'string',
      'transmission?': 'string',
      'drivetrain?': 'string',
      'fuel_type?': 'string',
      'engine?': 'string',
      'engine_size?': 'string',
      'engine_block?': 'string',
    })['~standard'],
  },
  response: { '~standard': SpecsAutoCompleteResponseSchema['~standard'] },
})

export const getStatsCarHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': 'string',
      'country?': "'us' | 'ca'",
      'car_type?': "'new' | 'used'",
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
    })['~standard'],
  },
  response: { '~standard': DailyStatsSchema['~standard'] },
})
