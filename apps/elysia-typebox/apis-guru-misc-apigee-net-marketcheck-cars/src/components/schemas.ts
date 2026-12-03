import { t } from 'elysia'

export const AveragesSchema = t.Object({
  age: t.Optional(t.Number({ description: 'Average age of the car' })),
  dom: t.Optional(
    t.Number({
      description:
        'Average Days on Market value for the car based on all listings found in the Marketcheck database for this car',
    }),
  ),
  miles: t.Optional(t.Number({ description: 'Mean miles value for the car' })),
  msrp: t.Optional(t.Number({ description: 'Mean msrp value for the car' })),
  price: t.Optional(t.Number({ description: 'Mean price value for the car' })),
  units: t.Optional(t.Number({ description: 'No of units for this car on the market' })),
})

export const BuildSchema = t.Object(
  {
    antibrake_sys: t.Optional(t.String({ description: 'Antibrake system of the car' })),
    body_subtype: t.Optional(t.String({ description: 'Body subtype of the car' })),
    body_type: t.Optional(t.String({ description: 'Body type of the car' })),
    city_miles: t.Optional(t.String({ description: 'City miles of the car' })),
    city_mpg: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'City Mileage in MPG' }),
    ),
    cylinders: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'No of cylinders of the car' }),
    ),
    doors: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'No of doors of the car' }),
    ),
    drivetrain: t.Optional(t.String({ description: 'Drivetrain of the car' })),
    engine: t.Optional(t.String({ description: 'Engine of the car' })),
    engine_aspiration: t.Optional(t.String({ description: 'Engine aspiration of the car' })),
    engine_block: t.Optional(t.String({ description: 'Engine block of the car' })),
    engine_measure: t.Optional(t.String({ description: 'Engine block of the car' })),
    engine_size: t.Optional(t.Number({ format: 'double', description: 'Engine size of the car' })),
    fuel_type: t.Optional(t.String({ description: 'Fuel type of the car' })),
    highway_miles: t.Optional(t.String({ description: 'Highway miles of the car' })),
    highway_mpg: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Highway Mileage in MPG' }),
    ),
    made_in: t.Optional(t.String({ description: 'Made in of the car' })),
    make: t.Optional(t.String({ description: 'Car Make' })),
    model: t.Optional(t.String({ description: 'Car model' })),
    opt_seating: t.Optional(t.String({ description: 'opt seating of the car' })),
    overall_height: t.Optional(t.String({ description: 'Overall height of the car' })),
    overall_length: t.Optional(t.String({ description: 'Overall length of the car' })),
    overall_width: t.Optional(t.String({ description: 'Overall width of the car' })),
    powertrain_type: t.Optional(t.String({ description: 'powertrain_type of the car' })),
    short_trim: t.Optional(t.String({ description: 'Short trim of the car' })),
    std_seating: t.Optional(t.String({ description: 'Std seating of the car' })),
    steering_type: t.Optional(t.String({ description: 'Steering type of the car' })),
    tank_size: t.Optional(t.String({ description: 'Tank size of the car' })),
    transmission: t.Optional(t.String({ description: 'Transmission of the car' })),
    trim: t.Optional(t.String({ description: 'Trim of the car' })),
    trim_r: t.Optional(t.String({ description: 'Trim_r of the car' })),
    vehicle_type: t.Optional(t.String({ description: 'Vehicle type of the car' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year of the Car' })),
  },
  { description: 'Describes the Car specification' },
)

export const NestDealerSchema = t.Object({
  city: t.Optional(t.String({ description: 'City of the dealer' })),
  country: t.Optional(t.String({ description: 'country of the dealer' })),
  county: t.Optional(t.String({ description: 'county of the dealer' })),
  dealer_type: t.Optional(t.String({ description: 'Type of dealer (franchise/independent)' })),
  dealership_group_name: t.Optional(t.String({ description: 'dealership_group_name of dealer' })),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The unique id associated with the dealer in the Marketcheck database',
    }),
  ),
  latitude: t.Optional(t.String({ description: 'Latutide for the dealer location' })),
  longitude: t.Optional(t.String({ description: 'Longitude for the dealer location' })),
  msa_code: t.Optional(t.String({ description: 'msa_code of the dealer' })),
  name: t.Optional(t.String({ description: 'Name of the dealer' })),
  phone: t.Optional(t.String({ description: 'Contact no of the dealer' })),
  seller_email: t.Optional(t.String({ description: 'Contact email of the dealer' })),
  state: t.Optional(t.String({ description: 'State of the dealer' })),
  street: t.Optional(t.String({ description: 'Street of the dealer' })),
  website: t.Optional(t.String({ description: 'Website of the dealer' })),
  zip: t.Optional(t.String({ description: 'Zip of the dealer' })),
})

export const ListingFinanceSchema = t.Object({
  down_payment: t.Optional(
    t.Number({ format: 'double', description: 'Down payment for this finance offer' }),
  ),
  down_payment_percentage: t.Optional(
    t.Number({ format: 'double', description: 'down payment percentage for this finance offer' }),
  ),
  estimated_monthly_payment: t.Optional(
    t.Number({ format: 'double', description: 'estimated monthly payment for this finance offer' }),
  ),
  loan_apr: t.Optional(
    t.Number({ format: 'double', description: 'Loan APR for this finance offer' }),
  ),
  loan_term: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Loan term for this finance offer' }),
  ),
})

export const ListingLeaseSchema = t.Object({
  down_payment: t.Optional(
    t.Number({ format: 'double', description: 'Down payment for this lease offer' }),
  ),
  estimated_monthly_payment: t.Optional(
    t.Number({ format: 'double', description: 'estimated monthly payment for this lease offer' }),
  ),
  lease_term: t.Optional(
    t.Integer({
      format: 'integer',
      maximum: 9007199254740991,
      description: 'Lease term for this lease offer',
    }),
  ),
})

export const ListingNestMediaSchema = t.Object({
  photo_links: t.Optional(t.Array(t.String(), { description: 'A list of photo urls for the car' })),
  photo_links_cached: t.Optional(
    t.Array(t.String(), { description: 'A list of cached photo urls for the car' }),
  ),
})

export const BaseListingSchema = t.Object(
  {
    base_ext_color: t.Optional(t.String({ description: 'Base exterior color of the car' })),
    base_int_color: t.Optional(t.String({ description: 'Base interior color of the car' })),
    build: t.Optional(BuildSchema),
    carfax_1_owner: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    data_source: t.Optional(t.String({ description: 'Data source of the listing' })),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the car's location from the specified user lcoation",
      }),
    ),
    dom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the car' })),
    financing_options: t.Optional(
      t.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    in_transit: t.Optional(t.Boolean({ description: 'in_transit of the listing' })),
    interior_color: t.Optional(t.String({ description: 'Interior color of the car' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of car' })),
    is_certified: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Certified car' }),
    ),
    is_translated: t.Optional(t.Boolean({ description: 'is_translated of the listing' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: t.Optional(
      t.Array(ListingLeaseSchema, { description: 'Array of all finance offers for this listing' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the car',
      }),
    ),
    model_code: t.Optional(t.String({ description: 'model_code of the listing' })),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the car' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the car' }),
    ),
    price_change_percent: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    ref_miles: t.Optional(
      t.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: t.Optional(
      t.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the car' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of car in dealers inventory' })),
    title_type: t.Optional(t.String({ description: 'title_type of the listing' })),
    vdp_url: t.Optional(t.String({ description: 'Vehicle Details Page url of the specific car' })),
    vin: t.Optional(t.String({ description: 'VIN for the car' })),
  },
  { description: 'Minimal set of attributes describing a listing' },
)

export const SalesStatsSchema = t.Object(
  {
    absolute_mean_deviation: t.Optional(t.Number({ description: 'absolute_mean_deviation' })),
    iqr: t.Optional(t.Number({ description: 'iqr' })),
    mean: t.Optional(t.Number({ description: 'mean' })),
    median: t.Optional(t.Number({ description: 'median' })),
    population_standard_deviation: t.Optional(
      t.Number({ description: 'population_standard_deviation' }),
    ),
    standard_deviation: t.Optional(t.Number({ description: 'standard_deviation' })),
    trimmed_mean: t.Optional(t.Number({ description: 'trimmed_mean' })),
    variance: t.Optional(t.Number({ description: 'variance' })),
    weighted_mean: t.Optional(t.Number({ description: 'weighted_mean' })),
  },
  { description: 'Sales stats response' },
)

export const BasePopularSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City' })),
    counts: t.Optional(t.String({ description: 'Number of sold listings of this model' })),
    dom_stats: t.Optional(SalesStatsSchema),
    inventoryType: t.Optional(t.String({ description: 'Inventory type' })),
    make: t.Optional(t.String({ description: 'Make name' })),
    miles_stats: t.Optional(SalesStatsSchema),
    model: t.Optional(t.String({ description: 'Model name' })),
    price_stats: t.Optional(SalesStatsSchema),
    state: t.Optional(t.String({ description: 'State' })),
  },
  { description: 'Single popular car in array' },
)

export const CRMResponseSchema = t.Object({
  for_sale: t.Optional(
    t.String({
      description: 'Boolean to indicate whether given vin has had listing after given date or not',
    }),
  ),
})

export const CacheImageResponseSchema = t.File({ description: 'Cached JPEG image' })

export const ListingNestExtraAttributesSchema = t.Object({
  dealer_added_f: t.Optional(
    t.Array(t.String(), { description: 'List of dealer added features available with the car' }),
  ),
  electronics_f: t.Optional(
    t.Array(t.String(), { description: 'List of electronic features available with the car' }),
  ),
  exterior_f: t.Optional(
    t.Array(t.String(), { description: 'List of exterior features available with the car' }),
  ),
  features: t.Optional(
    t.Array(t.String(), { description: 'List of Features available with the car' }),
  ),
  interior_f: t.Optional(
    t.Array(t.String(), { description: 'List of interior features available with the car' }),
  ),
  options: t.Optional(t.Array(t.String(), { description: 'Installed Options of the car' })),
  safety_f: t.Optional(
    t.Array(t.String(), { description: 'List of safety features available with the car' }),
  ),
  seller_comments: t.Optional(t.String({ description: 'Seller comments for the car' })),
  standard_f: t.Optional(
    t.Array(t.String(), { description: 'List of standard features available with the car' }),
  ),
  technical_f: t.Optional(
    t.Array(t.String(), { description: 'List of technical features available with the car' }),
  ),
})

export const ListingSchema = t.Object(
  {
    base_ext_color: t.Optional(t.String({ description: 'Base exterior color of the car' })),
    base_int_color: t.Optional(t.String({ description: 'Base interior color of the car' })),
    build: t.Optional(BuildSchema),
    carfax_1_owner: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    data_source: t.Optional(t.String({ description: 'Data source of the listing' })),
    dealer: t.Optional(NestDealerSchema),
    dom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the car' })),
    extra: t.Optional(ListingNestExtraAttributesSchema),
    financing_options: t.Optional(
      t.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    first_seen_at_mc: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped at MC timestamp',
      }),
    ),
    first_seen_at_mc_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped at MC date' }),
    ),
    first_seen_at_source: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at source relisted timestamp',
      }),
    ),
    first_seen_at_source_date: t.Optional(
      t.String({ description: 'Listing first seen at source relisted date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the car' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of car' })),
    is_certified: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Certified car' }),
    ),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: t.Optional(
      t.Array(ListingLeaseSchema, { description: 'Array of all finance offers for this listing' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the car',
      }),
    ),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the car' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the car' }),
    ),
    price_change_percent: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    rank: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Relative rank of the listing determined by ranking service',
      }),
    ),
    ref_miles: t.Optional(
      t.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: t.Optional(
      t.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Score of the ranked listing as per the ranking criteria determined by ranking service',
      }),
    ),
    scraped_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the car' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of car in dealers inventory' })),
    vdp_url: t.Optional(t.String({ description: 'Vehicle Details Page url of the specific car' })),
    vehicle_registration_mark: t.Optional(
      t.String({ description: ' Vehicle Registration Mark of the car' }),
    ),
    vin: t.Optional(t.String({ description: 'VIN for the car' })),
  },
  { description: 'Represents a full list of attributes available with Marketcheck for a car' },
)

export const CarListingRankSchema = t.Object(
  { ranked_listing: t.Optional(t.Object({})) },
  { description: 'Ranking query response' },
)

export const CarLocationSchema = t.Object({
  city: t.Optional(t.String({ description: 'City of the car' })),
  county: t.Optional(t.String({ description: 'County of the car' })),
  latitude: t.Optional(t.String({ description: 'Latitude component of car location' })),
  longitude: t.Optional(t.String({ description: 'Longitude component of car location' })),
  seller_name: t.Optional(t.String({ description: 'Seller name of the car' })),
  street: t.Optional(t.String({ description: 'Street address of the car' })),
  zip: t.Optional(t.String({ description: 'Zip/Postal code of the car' })),
})

export const CarRankCriteriaSchema = t.Object(
  {
    carfax_1_owner: t.Optional(
      t.Number({
        description:
          'Flag to indicate whether listing is carfax_1_owner.Weight for this is ranking process between 0-1.',
        default: 0.9,
      }),
    ),
    carfax_clean_title: t.Optional(
      t.Number({
        description:
          'Flag to indicate whether listing is carfax_clean_title.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom: t.Optional(
      t.Number({
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom_180: t.Optional(
      t.Number({
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    dom_active: t.Optional(
      t.Number({
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    is_certified: t.Optional(
      t.Number({
        description: 'Certified car.Weight for this is ranking process between 0-1',
        default: 1,
      }),
    ),
    miles: t.Optional(
      t.Number({
        description:
          'Odometer reading / reported miles usage for the car.Weight for this is ranking process between 0-1',
        default: 0.9,
      }),
    ),
    price: t.Optional(
      t.Number({
        description:
          'Asking price for the vehicle. Weight for this is ranking process between 0-1.',
        default: 0.9,
      }),
    ),
  },
  { description: 'Ranking query request' },
)

export const CarRankRequestSchema = t.Object(
  {
    listing_ids: t.Optional(t.Array(t.String({ description: 'MC active listing id' }))),
    ranking_criteria: t.Optional(t.Object({})),
  },
  { description: 'Ranking query request' },
)

export const CarRankResponseSchema = t.Object(
  {
    num_ranked: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings ranked' }),
    ),
    ranked_listings: t.Optional(t.Array(CarListingRankSchema)),
  },
  { description: 'Ranking query response' },
)

export const FacetItemSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Facet item count' })),
  item: t.Optional(t.String({ description: 'Facet item' })),
})

export const CarSearchFacetsSchema = t.Object({
  base_exterior_color: t.Optional(t.Array(FacetItemSchema)),
  base_interior_color: t.Optional(t.Array(FacetItemSchema)),
  body_subtype: t.Optional(t.Array(FacetItemSchema)),
  body_type: t.Optional(t.Array(FacetItemSchema)),
  car_type: t.Optional(t.Array(FacetItemSchema)),
  carfax_1_owner: t.Optional(t.Array(FacetItemSchema)),
  carfax_clean_title: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  cylinders: t.Optional(t.Array(FacetItemSchema)),
  data_source: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  dealer_type: t.Optional(t.Array(FacetItemSchema)),
  doors: t.Optional(t.Array(FacetItemSchema)),
  drivetrain: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  engine_aspiration: t.Optional(t.Array(FacetItemSchema)),
  engine_block: t.Optional(t.Array(FacetItemSchema)),
  engine_size: t.Optional(t.Array(FacetItemSchema)),
  exterior_color: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  interior_color: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  seller_name_o: t.Optional(t.Array(FacetItemSchema)),
  seller_type: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  trim: t.Optional(t.Array(FacetItemSchema)),
  trim_o: t.Optional(t.Array(FacetItemSchema)),
  trim_r: t.Optional(t.Array(FacetItemSchema)),
  vehicle_type: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
})

export const RangeFacetItemSchema = t.Object({
  after: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of listings that have field value after range end',
    }),
  ),
  before: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of listings that have field value before range start',
    }),
  ),
  between: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of listings that have field value between range start and range end',
    }),
  ),
  counts: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        lower_bound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        upper_bound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  end: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The end of range' })),
  gap: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The range gap applied for range faceting',
    }),
  ),
  start: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The start of range' })),
})

export const CarSearchRangeFacetsSchema = t.Object({
  dom: t.Optional(t.Object({})),
  dom_180: t.Optional(t.Object({})),
  dom_active: t.Optional(t.Object({})),
  finance_down_payment: t.Optional(t.Object({})),
  finance_emp: t.Optional(t.Object({})),
  finance_loan_apr: t.Optional(t.Object({})),
  finance_loan_term: t.Optional(t.Object({})),
  lease_down_payment: t.Optional(t.Object({})),
  lease_emp: t.Optional(t.Object({})),
  lease_term: t.Optional(t.Object({})),
  miles: t.Optional(t.Object({})),
  msrp: t.Optional(t.Object({})),
  price: t.Optional(t.Object({})),
})

export const StatsItemSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'count' })),
  max: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Maximum value of the field' }),
  ),
  mean: t.Optional(t.Number({ description: 'Mean of the field' })),
  median: t.Optional(t.Number({ description: 'median of the field' })),
  min: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Minimum value of the field' }),
  ),
  missing: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'count of listings missing particular field',
    }),
  ),
  stddev: t.Optional(t.Number({ description: 'stddev of the field' })),
  sum: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Summation of all values of the field' }),
  ),
  sum_of_squares: t.Optional(t.Number({ description: 'sum_of_squares of the field' })),
})

export const CarSearchStatsSchema = t.Object({
  dom: t.Optional(StatsItemSchema),
  dom_180: t.Optional(StatsItemSchema),
  dom_active: t.Optional(StatsItemSchema),
  finance_down_payment: t.Optional(StatsItemSchema),
  finance_down_payment_per: t.Optional(StatsItemSchema),
  finance_emp: t.Optional(StatsItemSchema),
  finance_loan_apr: t.Optional(StatsItemSchema),
  finance_loan_term: t.Optional(StatsItemSchema),
  lease_down_payment: t.Optional(StatsItemSchema),
  lease_emp: t.Optional(StatsItemSchema),
  lease_term: t.Optional(StatsItemSchema),
  miles: t.Optional(StatsItemSchema),
  msrp: t.Optional(StatsItemSchema),
  price: t.Optional(StatsItemSchema),
})

export const ClientFiltersRequestSchema = t.Object(
  { list: t.Array(t.String({ description: 'List of string values for given field' })) },
  { description: 'A client filters request' },
)

export const ComparisonPointSchema = t.Object({
  dealer_indicator: t.Optional(t.String({ description: 'Deal Indicator' })),
  fair_deal_price: t.Optional(t.Number({ description: 'Fair Deal Price' })),
  similar_vehicles_count: t.Optional(t.Number({ description: 'Similar Vehicles Count' })),
  vin_price: t.Optional(t.Number({ description: 'Price for Vin' })),
})

export const CompetitorsCarDetailsSchema = t.Object({
  avg_market_value: t.Optional(t.String({ description: 'Estimated market value' })),
  miles: t.Optional(t.String({ description: 'mileage of car' })),
  name: t.Optional(t.String({ description: 'Current car name' })),
  price: t.Optional(t.String({ description: 'price of car' })),
})

export const CompetitorsSameCarsSchema = t.Object({
  avg_market_value: t.Optional(
    t.Number({ description: 'Estimated market value of year make model combination' }),
  ),
  avg_miles: t.Optional(t.Number({ description: 'Mileage of year make model combination' })),
  avg_price: t.Optional(t.Number({ description: 'Price of year make model combination' })),
  name: t.Optional(t.String({ description: 'ymm_comb_name' })),
})

export const CompetitorsSimilarCarsSchema = t.Object({
  avg_market_value: t.Optional(
    t.Number({ description: 'Average market value of year make model combination' }),
  ),
  avg_miles: t.Optional(
    t.Number({ description: 'Average mileage of year make model combination' }),
  ),
  avg_price: t.Optional(t.Number({ description: 'Average price of year make model combination' })),
  name: t.Optional(t.String({ description: 'ymm_comb_name' })),
})

export const CompetitorsPointSchema = t.Object({
  current_car: t.Optional(CompetitorsCarDetailsSchema),
  same_car_models: t.Optional(t.Array(CompetitorsSameCarsSchema)),
  similar_car_models: t.Optional(t.Array(CompetitorsSimilarCarsSchema)),
})

export const DailyStatsNestedJsonSchema = t.Object(
  {
    interquartile_range: t.Optional(t.Number({ description: 'Interquartile range' })),
    mean: t.Optional(t.Number({ description: 'Mean' })),
    median: t.Optional(t.Number({ description: 'Median' })),
    population_standard_deviation: t.Optional(
      t.Number({ description: 'population standard deviation' }),
    ),
    standard_deviation: t.Optional(t.Number({ description: 'Standard Deviation' })),
    trimmed_mean: t.Optional(t.Number({ description: 'Trimmed Mean' })),
    variance: t.Optional(t.Number({ description: 'variance' })),
  },
  { description: 'All nested JSON of stats' },
)

export const DailyStatsSchema = t.Object({
  dom: t.Optional(DailyStatsNestedJsonSchema),
  miles_stats: t.Optional(DailyStatsNestedJsonSchema),
  price_stats: t.Optional(DailyStatsNestedJsonSchema),
  units_for_sale: t.Optional(
    t.Number({ description: 'Number of units of this car for sale on the market' }),
  ),
})

export const DealerSchema = t.Object({
  city: t.Optional(t.String({ description: 'City of the dealer' })),
  country: t.Optional(t.String({ description: 'country of the dealer' })),
  data_source: t.Optional(t.String({ description: 'Datasource of the dealer' })),
  dealer_type: t.Optional(t.String({ description: 'Type of dealer (franchise/independent)' })),
  dealership_group_name: t.Optional(t.String({ description: 'Dealership group name of dealer' })),
  distance: t.Optional(
    t.Number({ format: 'double', description: 'Distance of dealer from given location' }),
  ),
  id: t.Optional(
    t.String({
      description: 'The unique id associated with the dealer in the Marketcheck database',
    }),
  ),
  inventory_url: t.Optional(t.String({ description: 'Website of the dealer' })),
  latitude: t.Optional(t.String({ description: 'Latutide for the dealer location' })),
  listing_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Listing count of the dealer' }),
  ),
  location_ll: t.Optional(t.String({ description: 'location_ll for the dealer location' })),
  longitude: t.Optional(t.String({ description: 'Longitude for the dealer location' })),
  seller_email: t.Optional(t.String({ description: 'Contact email of the dealer' })),
  seller_name: t.Optional(t.String({ description: 'Name of the dealer' })),
  seller_phone: t.Optional(t.String({ description: 'Contact no of the dealer' })),
  state: t.Optional(t.String({ description: 'State of the dealer' })),
  status: t.Optional(t.String({ description: 'Status of the dealer' })),
  street: t.Optional(t.String({ description: 'Street of the dealer' })),
  zip: t.Optional(t.String({ description: 'Zip of the dealer' })),
})

export const DealerLandingPageSchema = t.Object(
  {
    crawled_at: t.Optional(
      t.Number({ description: 'The timestamp indicating the time when the SRP was cached' }),
    ),
    html: t.Optional(t.String({ description: 'The HTML string for the listing web page' })),
    srp_url: t.Optional(t.String({ description: 'The URL of the SRP' })),
  },
  { description: 'Describes the dealer landing page (SRP) HTML object' },
)

export const RatingComponentsSchema = t.Object({
  actual_rating: t.Optional(t.Number({ description: 'rating of car on that condition' })),
  rating_condition: t.Optional(t.String({ description: 'Specifices rating condition parameter' })),
})

export const DealerRatingSchema = t.Object({
  city: t.Optional(t.String({ description: 'City of the dealer' })),
  latitude: t.Optional(t.String({ description: 'Latutide for the dealer location' })),
  longitude: t.Optional(t.String({ description: 'Longitude for the dealer location' })),
  name: t.Optional(t.String({ description: 'Name of the dealer' })),
  overall_rating: t.Optional(
    t.Number({ description: 'Overall rating of the dealership on scale 1-5' }),
  ),
  rating_components: t.Optional(t.Array(RatingComponentsSchema)),
  state: t.Optional(t.String({ description: 'State of the dealer' })),
  street: t.Optional(t.String({ description: 'Street of the dealer' })),
  zip: t.Optional(t.String({ description: 'Zip of the dealer' })),
})

export const ReviewComponentsSchema = t.Object({
  actual_review: t.Optional(t.String({ description: 'review of car given by current user' })),
  user_name: t.Optional(t.String({ description: 'Name of user who has given review' })),
  user_rating: t.Optional(
    t.Number({ description: 'rating for dealer given by user ranging from 1-5' }),
  ),
})

export const DealerReviewSchema = t.Object({
  city: t.Optional(t.String({ description: 'City of the dealer' })),
  latitude: t.Optional(t.String({ description: 'Latutide for the dealer location' })),
  longitude: t.Optional(t.String({ description: 'Longitude for the dealer location' })),
  name: t.Optional(t.String({ description: 'Name of the dealer' })),
  overall_reviews: t.Optional(t.Number({ description: 'Overall reviews of the dealership' })),
  review_components: t.Optional(t.Array(ReviewComponentsSchema)),
  state: t.Optional(t.String({ description: 'State of the dealer' })),
  street: t.Optional(t.String({ description: 'Street of the dealer' })),
  zip: t.Optional(t.String({ description: 'Zip of the dealer' })),
})

export const DealersResponseSchema = t.Object(
  {
    dealers: t.Optional(t.Array(DealerSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of dealers found' }),
    ),
  },
  { description: 'Dealers Response' },
)

export const DepreciationStatsSchema = t.Object({
  current_value: t.Optional(t.Number({ description: 'Price of year make model combination' })),
  five_year_from_now: t.Optional(t.Number({ description: 'price after five year from now' })),
  five_year_from_now_percent: t.Optional(
    t.Number({ description: 'price depreciation percent after five year from now' }),
  ),
  name: t.Optional(t.String({ description: 'ymm_comb_name' })),
  one_year_from_now: t.Optional(t.Number({ description: 'price after one year from now' })),
  one_year_from_now_percent: t.Optional(
    t.Number({ description: 'price depreciation percent after one year from now' }),
  ),
  two_year_from_now: t.Optional(t.Number({ description: 'price after two year from now' })),
  two_year_from_now_percent: t.Optional(
    t.Number({ description: 'price depreciation percent after two year from now' }),
  ),
})

export const DepreciationPointSchema = t.Object({
  similar_models: t.Optional(t.Array(DepreciationStatsSchema)),
})

export const EconomySchema = t.Object({
  ghg_emissions_indicator: t.Optional(
    t.String({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
  ),
  ghg_emissions_rating: t.Optional(
    t.Number({
      description:
        'Show vehicle impact on climate change in terms of greeenhouse gases. This rating will be in the range of 1 - 10',
    }),
  ),
  smog_indicator: t.Optional(
    t.String({ description: 'Contains text like bad|Good|Very Good| Excellent' }),
  ),
  smog_rating: t.Optional(
    t.Number({
      description:
        "Shows vehicle's emissions of pollutants known to cause smog and other forms of air pollution. This rating will be in the range of 1 - 10",
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Error code' })),
  message: t.Optional(t.String({ description: 'Error message' })),
})

export const FareValueSchema = t.Object(
  {
    avg_days_to_sold_local: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Average days to sold of car around given postal code & radius',
      }),
    ),
    avg_days_to_sold_national: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Average days to sold of car for all available listings',
      }),
    ),
    fmv_local: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Fare value calculated for all available listing around given postal code & radius',
      }),
    ),
    fmv_national: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Fare value calculated for all available listing',
      }),
    ),
  },
  {
    example: {
      avg_days_to_sold_local: 32,
      avg_days_to_sold_national: 42,
      fmv_local: 13854,
      fmv_national: 13915,
    },
    description: 'Fare value of a car',
  },
)

export const FuelEfficiencySchema = t.Object({
  annual_miles: t.Optional(t.Number({ description: 'Annual Miles of Car' })),
  city_mileage: t.Optional(t.String({ description: 'City Mileage in MPG' })),
  combined_mileage: t.Optional(t.String({ description: 'Combined Mileage' })),
  highway_mileage: t.Optional(t.String({ description: 'Highway Mileage in MPG' })),
  monthly_fuel_expense: t.Optional(t.Number({ description: 'Monthly fuel expense' })),
})

export const GetClientFiltersResponseSchema = t.Object(
  {
    list: t.Optional(t.String({ description: 'Description of operation' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'status code of operation' }),
    ),
  },
  { description: 'A client filters response' },
)

export const HeavyEquipmentsBuildSchema = t.Object(
  {
    body_type: t.Optional(t.String({ description: 'Body type of the heavy equipment' })),
    category: t.Optional(t.String({ description: 'Heavy equipment category' })),
    condition: t.Optional(t.String({ description: 'Heavy equipment condition' })),
    drivetrain: t.Optional(t.String({ description: 'Drivetrain of the heavy equipment' })),
    engine: t.Optional(t.String({ description: 'Engine of the heavy equipment' })),
    fuel_type: t.Optional(t.String({ description: 'Fuel type of the heavy equipment' })),
    make: t.Optional(t.String({ description: 'Heavy equipment Make' })),
    model: t.Optional(t.String({ description: 'Heavy equipment model' })),
    sub_category: t.Optional(t.String({ description: 'Heavy equipment sub_category' })),
    transmission: t.Optional(t.String({ description: 'Transmission of the heavy equipment' })),
    trim: t.Optional(t.String({ description: 'Trim of the heavy equipment' })),
    year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year of the heavy equipment' }),
    ),
  },
  { description: 'Describes the Heavy Equipments specification' },
)

export const HeavyEquipmentsBaseListingSchema = t.Object(
  {
    build: t.Optional(HeavyEquipmentsBuildSchema),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the quipments's location from the specified user lcoation",
      }),
    ),
    dp_url: t.Optional(
      t.String({ description: 'Details Page url of the specific heavy equipment' }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the heavy equipment' })),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the heavy equipment' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of heavy equipment' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the heavy equipment',
      }),
    ),
    msrp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'MSRP for the heavy equipment' }),
    ),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the heavy equipment' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the heavy equipment' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(
      t.String({ description: 'Stock number of heavy equipment in dealers inventory' }),
    ),
    vin: t.Optional(t.String({ description: 'VIN for the heavy equipment' })),
  },
  { description: 'Base heavy equipment listing' },
)

export const RVBuildSchema = t.Object(
  {
    area: t.Optional(t.String({ description: 'Area of the RV' })),
    class: t.Optional(t.String({ description: 'Class of the RV' })),
    engine: t.Optional(t.String({ description: 'Engine of the RV' })),
    fuel_type: t.Optional(t.String({ description: 'Fuel type of the RV' })),
    gvwr: t.Optional(t.String({ description: 'Gross Vehicle Weight Ratio of RV' })),
    length: t.Optional(t.String({ description: 'Length of the RV' })),
    made_in: t.Optional(t.String({ description: 'Made in of the RV' })),
    make: t.Optional(t.String({ description: 'RV Make' })),
    model: t.Optional(t.String({ description: 'RV model' })),
    sleeps: t.Optional(t.String({ description: 'Sleeps of the RV' })),
    slideouts: t.Optional(t.String({ description: 'Slideouts of the RV' })),
    transmission: t.Optional(t.String({ description: 'Transmission of the RV' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year of the RV' })),
  },
  { description: 'Describes the RV specification' },
)

export const HeavyEquipmentsListingSchema = t.Object(
  {
    build: t.Optional(RVBuildSchema),
    dealer: t.Optional(NestDealerSchema),
    dp_url: t.Optional(
      t.String({ description: 'Details Page url of the specific heavy equipment' }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the heavy equipment' })),
    extra: t.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the heavy equipment' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of heavy equipment' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the heavy equipment',
      }),
    ),
    msrp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'MSRP for the heavy equipment' }),
    ),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the heavy equipment' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the heavy equipment' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(
      t.String({ description: 'Stock number of heavy equipment in dealers inventory' }),
    ),
    vin: t.Optional(t.String({ description: 'VIN for the heavy equipment' })),
  },
  { description: 'Represents a full list of attributes available with Marketcheck for a car' },
)

export const HeavyEquipmentsSearchFacetsSchema = t.Object({
  body_type: t.Optional(t.Array(FacetItemSchema)),
  category: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  cylinders: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  drivetrain: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  exterior_color: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  interior_color: t.Optional(t.Array(FacetItemSchema)),
  inventory_type: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  sub_category: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  trim: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
})

export const HeavyEquipmentsSearchRangeFacetsSchema = t.Object({
  hours_used: t.Optional(t.Object({})),
  miles: t.Optional(t.Object({})),
  price: t.Optional(t.Object({})),
})

export const HeavyEquipmentsSearchStatsSchema = t.Object({
  hours_used: t.Optional(StatsItemSchema),
  miles: t.Optional(StatsItemSchema),
  price: t.Optional(StatsItemSchema),
})

export const HeavyEquipmentsSearchResponseSchema = t.Object(
  {
    facets: t.Optional(t.Object({})),
    listings: t.Optional(t.Array(HeavyEquipmentsBaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(t.Object({})),
    stats: t.Optional(t.Object({})),
  },
  { description: 'Heavy Equipments search query response' },
)

export const HistoricalListingSchema = t.Object(
  {
    carfax_1_owner: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    city: t.Optional(t.String({ description: 'City of the listing' })),
    data_source: t.Optional(t.String({ description: 'Data source of the listing' })),
    dealer_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unique MC assigned dealers id for the listing',
      }),
    ),
    dom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the car' })),
    financing_options: t.Optional(
      t.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the car' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of car' })),
    is_certified: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Certified car' }),
    ),
    is_searchable: t.Optional(
      t.String({ description: 'Flag to indicate listing is marked searchable or not' }),
    ),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    latitude: t.Optional(t.String({ description: 'Latitude of the listing' })),
    leasing_options: t.Optional(
      t.Array(ListingLeaseSchema, { description: 'Array of all finance offers for this listing' }),
    ),
    longitude: t.Optional(t.String({ description: 'Longitude of the listing' })),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the car',
      }),
    ),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the car' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the car' }),
    ),
    ref_miles: t.Optional(
      t.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: t.Optional(
      t.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_name: t.Optional(
      t.String({ description: 'Seller name of the listing from the Marketcheck database' }),
    ),
    seller_name_o: t.Optional(
      t.String({ description: 'Seller name of the listing from the Marketcheck database' }),
    ),
    seller_type: t.Optional(t.String({ description: 'Seller type for the car' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    state: t.Optional(t.String({ description: 'State of the listing' })),
    status_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Timestamp of status date' }),
    ),
    stock_no: t.Optional(t.String({ description: 'Stock number of car in dealers inventory' })),
    street: t.Optional(t.String({ description: 'Street of the listing' })),
    trim_r: t.Optional(t.String({ description: 'Trim of the car' })),
    vdp_url: t.Optional(t.String({ description: 'Vehicle Details Page url of the specific car' })),
    vin: t.Optional(t.String({ description: 'VIN for the car' })),
    zip: t.Optional(t.String({ description: 'Zip of the listing' })),
  },
  { description: 'Represents a car history entry' },
)

export const ListingDebugAttributesSchema = t.Object({
  cycle_id: t.Optional(t.Number({ description: 'Cycle id' })),
  robot_id: t.Optional(t.Number({ description: 'Robot id' })),
  scraped_at: t.Optional(t.String({ description: 'Scraped date and time' })),
  taxonomy_vin: t.Optional(t.String({ description: 'Taxonomy vin' })),
  template_id: t.Optional(t.Number({ description: 'Template id' })),
  user_id: t.Optional(t.Number({ description: 'User id' })),
})

export const ListingExtraAttributesSchema = t.Object({
  dealer_added_f: t.Optional(
    t.Array(t.String(), { description: 'List of dealer added features available with the car' }),
  ),
  electronics_f: t.Optional(
    t.Array(t.String(), { description: 'List of electronic features available with the car' }),
  ),
  exterior_f: t.Optional(
    t.Array(t.String(), { description: 'List of exterior features available with the car' }),
  ),
  features: t.Optional(
    t.Array(t.String(), { description: 'List of Features available with the car' }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  interior_f: t.Optional(
    t.Array(t.String(), { description: 'List of interior features available with the car' }),
  ),
  options: t.Optional(t.Array(t.String(), { description: 'Installed Options of the car' })),
  safety_f: t.Optional(
    t.Array(t.String(), { description: 'List of safety features available with the car' }),
  ),
  seller_cmts: t.Optional(t.String({ description: 'Seller comment for the car' })),
  standard_f: t.Optional(
    t.Array(t.String(), { description: 'List of standard features available with the car' }),
  ),
  technical_f: t.Optional(
    t.Array(t.String(), { description: 'List of technical features available with the car' }),
  ),
})

export const ListingMediaSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'Unique identifier representing a specific listing from the Marketcheck database',
    }),
  ),
  photo_links: t.Optional(t.Array(t.String(), { description: 'A list of photo urls for the car' })),
  photo_url: t.Optional(t.String({ description: 'Single photo url of the car' })),
})

export const ListingVDPSchema = t.Object(
  {
    crawled_at: t.Optional(
      t.Number({ description: 'The timestamp indicating the time when the VDP was cached' }),
    ),
    html: t.Optional(t.String({ description: 'The HTML string for the listing web page' })),
    vdp_url: t.Optional(t.String({ description: 'The URL of the VDP' })),
  },
  { description: 'Describes the VDP (Vehicle Details Page) HTML object' },
)

export const LocationSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City of the listing' })),
    latitude: t.Optional(
      t.Number({ format: 'double', description: 'Latitude component of the location' }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', description: 'Longitude component of the location' }),
    ),
    state: t.Optional(t.String({ description: 'State of the listing' })),
    zip: t.Optional(t.String({ description: 'Zip of the listing' })),
  },
  { description: 'Represents a location' },
)

export const MakeModelSchema = t.Object({
  make: t.Optional(t.String()),
  model: t.Optional(t.String()),
})

export const MdsSchema = t.Object(
  {
    make: t.Optional(t.String({ description: 'Make of vin provided' })),
    mds: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Provides Market days supply count' }),
    ),
    model: t.Optional(t.String({ description: 'Model of vin provided' })),
    sold_vins: t.Optional(
      t.Array(t.String({ description: 'Sold vins array' }), { description: 'Sold vins array' }),
    ),
    total_active_cars_for_ymmt: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Active cars for ymmt combination' }),
    ),
    total_cars_sold_in_last_45_days: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cars sold in last 45 days' }),
    ),
    trim: t.Optional(t.String({ description: 'Trim of vin provided' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year of vin provided' })),
  },
  { description: 'Describes Market days supply results for year make model trim combination' },
)

export const MotorcycleBuildSchema = t.Object(
  {
    body_type: t.Optional(t.String({ description: 'Body type of the motorcycle' })),
    cylinders: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'No of cylinders of the motorcycle' }),
    ),
    drivetrain: t.Optional(t.String({ description: 'Drivetrain of the motorcycle' })),
    dry_weight: t.Optional(t.String({ description: 'Dry weight of motorcycle' })),
    engine: t.Optional(t.String({ description: 'Engine of the motorcycle' })),
    fuel_type: t.Optional(t.String({ description: 'Fuel type of the motorcycle' })),
    made_in: t.Optional(t.String({ description: 'Made in of the motorcycle' })),
    make: t.Optional(t.String({ description: 'Motorcycle Make' })),
    model: t.Optional(t.String({ description: 'Motorcycle model' })),
    transmission: t.Optional(t.String({ description: 'Transmission of the motorcycle' })),
    trim: t.Optional(t.String({ description: 'Trim of the motorcycle' })),
    vehicle_type: t.Optional(t.String({ description: 'Vehicle type of the motorcycle' })),
    year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year of the motorcycle' }),
    ),
  },
  { description: 'Describes the Motorcycle specification' },
)

export const MotorcycleBaseListingSchema = t.Object(
  {
    build: t.Optional(MotorcycleBuildSchema),
    color: t.Optional(t.String({ description: 'Color of the motorcycle' })),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the motorcycle's location from the specified user lcoation",
      }),
    ),
    dp_url: t.Optional(t.String({ description: 'Details Page url of the specific motorcycle' })),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of motorcycle' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the motorcycle',
      }),
    ),
    msrp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'MSRP for the motorcycle' }),
    ),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the motorcycle' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the motorcycle' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(
      t.String({ description: 'Stock number of motorcycle in dealers inventory' }),
    ),
    vin: t.Optional(t.String({ description: 'VIN for the Motorcycle' })),
  },
  { description: 'Base motorcycle listing' },
)

export const MotorcycleListingSchema = t.Object(
  {
    build: t.Optional(MotorcycleBuildSchema),
    color: t.Optional(t.String({ description: 'Color of the motorcycle' })),
    dealer: t.Optional(NestDealerSchema),
    dp_url: t.Optional(t.String({ description: 'Details Page url of the specific motorcycle' })),
    extra: t.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of motorcycle' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the motorcycle',
      }),
    ),
    msrp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'MSRP for the motorcycle' }),
    ),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the motorcycle' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the motorcycle' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(
      t.String({ description: 'Stock number of motorcycle in dealers inventory' }),
    ),
    vin: t.Optional(t.String({ description: 'VIN for the Motorcycle' })),
  },
  { description: 'Represents a full list of attributes available with Marketcheck for a car' },
)

export const MotorcycleSearchFacetsSchema = t.Object({
  body_type: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  color: t.Optional(t.Array(FacetItemSchema)),
  cylinders: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  drivetrain: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  inventory_type: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  trim: t.Optional(t.Array(FacetItemSchema)),
  vehicle_type: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
})

export const MotorcycleSearchRangeFacetsSchema = t.Object({
  miles: t.Optional(t.Object({})),
  price: t.Optional(t.Object({})),
})

export const MotorcycleSearchStatsSchema = t.Object({
  miles: t.Optional(StatsItemSchema),
  price: t.Optional(StatsItemSchema),
})

export const MotorcycleSearchResponseSchema = t.Object(
  {
    facets: t.Optional(t.Object({})),
    listings: t.Optional(t.Array(MotorcycleBaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(t.Object({})),
    stats: t.Optional(t.Object({})),
  },
  { description: 'Motorcycle search query response' },
)

export const NeoVINSchema = t.Object(
  {
    available_options_details: t.Optional(
      t.Object(
        {},
        {
          description:
            'Listing of all options and packages with detailed equipment identified that could have been installed on the vehicle',
        },
      ),
    ),
    body_subtype: t.Optional(t.String({ description: 'Body subtype (cab) of the vehicle' })),
    body_type: t.Optional(t.String({ description: 'Body type of the vehicle' })),
    city_mpg: t.Optional(t.Number({ format: 'double', description: 'City miles per gallon' })),
    combined_msrp: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Calculated combination of base MSRP with the delivery charges and the installed options MSRP',
      }),
    ),
    created_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'vin first decoded at timestamp' }),
    ),
    created_at_date: t.Optional(t.String({ description: 'vin first decoded at date' })),
    decode_version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'This will represent if previous vin decode values are updated',
      }),
    ),
    delivery_charges: t.Optional(
      t.Number({ format: 'double', description: 'Manufacturer defined delivery charges' }),
    ),
    doors: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of doors on the vehicle' }),
    ),
    drivetrain: t.Optional(t.String({ description: 'Identified drivetrain of the vehicle' })),
    engine: t.Optional(
      t.String({
        description:
          'Base identification of the number of cylinders and configuration of the installed engine on the vehicle',
      }),
    ),
    exterior_color: t.Optional(
      t.Object(
        {},
        {
          description:
            'The manufacturer defined option code and name for the exterior color of the vehicle',
        },
      ),
    ),
    features: t.Optional(
      t.Object(
        {},
        {
          description:
            'Normalized feature set of equipment identified that have been identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        },
      ),
    ),
    fuel_type: t.Optional(t.String({ description: 'Identified Fuel type of the vehicle' })),
    height: t.Optional(
      t.Number({ format: 'double', description: 'Overall height of the vehicle (in)' }),
    ),
    highway_mpg: t.Optional(
      t.Number({ format: 'double', description: 'Highway miles per gallon' }),
    ),
    installed_equipment: t.Optional(
      t.Object(
        {},
        {
          description:
            'Detailed equipment identified as installed on the vehicle, including whether that item was standard to the version of the vehicle or was added as an installed option',
        },
      ),
    ),
    installed_options_details: t.Optional(
      t.Object(
        {},
        {
          description:
            'Listing of all options and packages with detailed equipment identified that have been identified as installed on the vehicle',
        },
      ),
    ),
    installed_options_msrp: t.Optional(
      t.Number({
        format: 'double',
        description: 'Calculated combination of the MSRP for the installed options and packages',
      }),
    ),
    interior_color: t.Optional(
      t.Object(
        {},
        {
          description:
            'The manufacturer defined option code and name for the interior color of the vehicle',
        },
      ),
    ),
    length: t.Optional(
      t.Number({ format: 'double', description: 'Overall length of the vehicle (in)' }),
    ),
    listing_confidence: t.Optional(
      t.String({
        description:
          'Identification of primary source data used for trim and installed colors and options',
      }),
    ),
    make: t.Optional(t.String({ description: 'Make of the vehicle' })),
    manufacturer_code: t.Optional(t.String({ description: 'Manufacturer code of the vehicle' })),
    model: t.Optional(t.String({ description: 'Model of the vehicle' })),
    msrp: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Base MSRP as defined for the defined version of that vehicle with no options installed',
      }),
    ),
    options_packages: t.Optional(
      t.String({ description: 'Option and package codes installed on the vehicle' }),
    ),
    package_code: t.Optional(
      t.String({
        description:
          'Extracted manufacturer package code related to selection of the vehicle version (where available / applicable)',
      }),
    ),
    package_description: t.Optional(
      t.String({
        description:
          'Extracted manufacturer package code description (where available / applicable)',
      }),
    ),
    seating_capacity: t.Optional(
      t.Number({ format: 'double', description: 'Identified seating capacity of the vehicle' }),
    ),
    squish_vin: t.Optional(
      t.String({ description: 'Vin prefix identification used in the decoding of the vehicle' }),
    ),
    transmission: t.Optional(
      t.String({ description: 'Identified installed Transmission of the vehicle' }),
    ),
    transmission_confidence: t.Optional(
      t.String({
        description:
          'Identification of confidence related to the selection of the installed transmission',
      }),
    ),
    transmission_description: t.Optional(
      t.String({ description: 'The description of the installed transmission' }),
    ),
    trim: t.Optional(t.String({ description: 'Trim of the vehicle' })),
    trim_confidence: t.Optional(
      t.String({
        description: 'Identification of confidence related to the selection of the trim',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'vin last decoded at timestamp' }),
    ),
    updated_at_date: t.Optional(t.String({ description: 'vin last decoded at date' })),
    version: t.Optional(t.String({ description: 'Version Name of the vehicle' })),
    version_confidence: t.Optional(
      t.String({
        description: 'Identification of confidence related to the selection of the vehicle version',
      }),
    ),
    vin: t.Optional(t.String({ description: '17 char long VIN of the vehicle' })),
    weight: t.Optional(t.Number({ format: 'double', description: 'Gross vehicle weight (lbs)' })),
    width: t.Optional(
      t.Number({ format: 'double', description: 'Overall width of the vehicle (in)' }),
    ),
    year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Model Year of the vehicle' }),
    ),
  },
  { description: 'Describes the NeoVIN specification' },
)

export const PlotPointSchema = t.Object({
  dom: t.Optional(t.Number({ description: 'DOM' })),
  id: t.Optional(t.String({ description: 'Listing id' })),
  miles: t.Optional(t.Number({ description: 'Miles' })),
  msrp: t.Optional(t.Number({ description: 'Msrp' })),
  price: t.Optional(t.Number({ description: 'Price' })),
  seller_name: t.Optional(t.String({ description: 'Seller name' })),
  vin: t.Optional(t.String({ description: 'Vin' })),
})

export const PopularCarsSchema = t.Object(
  {
    new_top50: t.Optional(
      t.Array(BasePopularSchema, { description: 'Array of all new top 50 cars' }),
    ),
    used_top50: t.Optional(
      t.Array(BasePopularSchema, { description: 'Array of all used top 50 cars' }),
    ),
  },
  { description: 'Top 50 popular cars' },
)

export const PopularityItemSchema = t.Object({
  color: t.Optional(
    t.String({ description: 'Color depending upon left and right analysis numbers' }),
  ),
  delta_percent: t.Optional(t.Number({ description: 'Delta percent' })),
  difference: t.Optional(
    t.Number({ description: 'Difference depending upon left and right analysis' }),
  ),
  left: t.Optional(
    t.Number({ description: 'Left side rating for above description (2016 ford F-150 Lariat)' }),
  ),
  right: t.Optional(
    t.Number({ description: 'Right side rating for above description (All Other Cars)' }),
  ),
  text: t.Optional(
    t.String({
      description:
        'Description for which popularity should be show eg: 2016 ford F-150 Lariat vs All Other Cars',
    }),
  ),
  thumbs: t.Optional(
    t.String({ description: 'Thumbs up/down depending upon left and right analysis numbers' }),
  ),
})

export const PredictedSpecsSchema = t.Object(
  {
    base_exterior_color: t.Optional(t.String({ description: 'Base exterior color of vehicle' })),
    base_interior_color: t.Optional(t.String({ description: 'base interior color of vehicle' })),
    carfax_1_owner: t.Optional(
      t.Boolean({ description: 'Indicates whether car has had only one owner or not' }),
    ),
    carfax_clean_title: t.Optional(
      t.Boolean({ description: 'Indicates whether car has clean ownership records' }),
    ),
    city_mpg: t.Optional(t.Number({ format: 'double', description: 'City mileage' })),
    cylinders: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of cylinders' }),
    ),
    doors: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of doors' })),
    drivetrain: t.Optional(t.String({ description: 'Drivetrain of the vehicle' })),
    engine_block: t.Optional(t.String({ description: 'Engine block of the vehicle' })),
    engine_size: t.Optional(t.Number({ format: 'double', description: 'Engine size' })),
    highway_mpg: t.Optional(t.Number({ format: 'double', description: 'Highway mileage' })),
    is_certified: t.Optional(t.Boolean({ description: 'Certified vehicle' })),
    latitude: t.Optional(
      t.Number({ format: 'double', description: 'Latutide for the vehicle location' }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', description: 'Longitude for the vehicle location' }),
    ),
    make: t.Optional(t.String({ description: 'make' })),
    miles: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Miles' })),
    model: t.Optional(t.String({ description: 'model' })),
    transmission: t.Optional(t.String({ description: 'transmission' })),
    trim: t.Optional(t.String({ description: 'trim' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'year' })),
  },
  {
    example: {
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
    description: 'Specs of predicted vehicle',
  },
)

export const PricePredictionSchema = t.Object(
  {
    predicted_price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Actual predicted price of a car' }),
    ),
    price_range: t.Optional(
      t.Object(
        {
          lower_bound: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Lower bound' }),
          ),
          upper_bound: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Upper bound' }),
          ),
        },
        {
          description:
            'Price range around the predicted price, estimating the error in predicted price',
        },
      ),
    ),
    specs: t.Optional(PredictedSpecsSchema),
  },
  {
    example: {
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
    description: 'Predicted price of a car',
  },
)

export const RVBaseListingSchema = t.Object(
  {
    build: t.Optional(RVBuildSchema),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the RV's location from the specified user lcoation",
      }),
    ),
    dp_url: t.Optional(t.String({ description: 'Details Page url of the specific RV' })),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the RV' })),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the RV' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of RV' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the RV',
      }),
    ),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the RV' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the RV' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the RV' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of RV in dealers inventory' })),
    vin: t.Optional(t.String({ description: 'VIN for the RV' })),
  },
  { description: 'Base RV listing' },
)

export const RVListingSchema = t.Object(
  {
    build: t.Optional(RVBuildSchema),
    dealer: t.Optional(NestDealerSchema),
    dp_url: t.Optional(t.String({ description: 'Details Page url of the specific RV' })),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the RV' })),
    extra: t.Optional(ListingNestExtraAttributesSchema),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the RV' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of RV' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the RV',
      }),
    ),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the RV' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the RV' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the RV' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of RV in dealers inventory' })),
    vin: t.Optional(t.String({ description: 'VIN for the RV' })),
  },
  { description: 'Represents a full list of attributes available with Marketcheck for a car' },
)

export const RVSearchFacetsSchema = t.Object({
  area: t.Optional(t.Array(FacetItemSchema)),
  awnings: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  class: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  exterior_color: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  interior_color: t.Optional(t.Array(FacetItemSchema)),
  inventory_type: t.Optional(t.Array(FacetItemSchema)),
  length: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  sleeps: t.Optional(t.Array(FacetItemSchema)),
  slideouts: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
})

export const RVSearchResponseSchema = t.Object(
  {
    facets: t.Optional(t.Object({})),
    listings: t.Optional(t.Array(RVBaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(t.Object({})),
    stats: t.Optional(t.Object({})),
  },
  { description: 'RV search query response' },
)

export const SafetyRatingSchema = t.Object(
  {
    driver_front_rating: t.Optional(
      t.Number({ description: 'Driver front rating of the Listing on scale 1-5' }),
    ),
    driver_side_rating: t.Optional(
      t.Number({ description: 'Driver Side rating of the Listing on scale 1-5' }),
    ),
    overall_rating: t.Optional(
      t.Number({ description: 'Overall rating of the Listing on scale 1-5' }),
    ),
    passenger_front_rating: t.Optional(
      t.Number({ description: 'Passenger front rating of the Listing on scale 1-5' }),
    ),
    roll_over_rating: t.Optional(
      t.Number({ description: 'Roll Over rating of the Listing on scale 1-5' }),
    ),
  },
  { description: 'Describes the Safety Ratings of current listing' },
)

export const SalesSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City' })),
    counts: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Sales count' })),
    cpo: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'cpo sales count' })),
    dom_stats: t.Optional(SalesStatsSchema),
    inventory_type: t.Optional(t.String({ description: 'inventory_type' })),
    make: t.Optional(t.String({ description: 'Make' })),
    miles_stats: t.Optional(SalesStatsSchema),
    model: t.Optional(t.String({ description: 'model' })),
    'non-cpo': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Non-cpo sales count' }),
    ),
    price_stats: t.Optional(SalesStatsSchema),
    state: t.Optional(t.String({ description: 'State' })),
    taxonomy_vin: t.Optional(t.String({ description: 'taxonomy_vin' })),
    trim: t.Optional(t.String({ description: 'trim' })),
    year: t.Optional(t.String({ description: 'year' })),
  },
  { description: 'Sales count query response' },
)

export const SearchAutoCompleteResponseSchema = t.Object(
  {
    terms: t.Optional(
      t.Array(
        t.Object({
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of listings with item as value for given field',
            }),
          ),
          item: t.Optional(
            t.String({
              description: 'The actual term that either has prefix or contains given input',
            }),
          ),
        }),
      ),
    ),
  },
  { description: 'Search auto complete query response' },
)

export const SearchResponseSchema = t.Object(
  {
    facets: t.Optional(CarSearchFacetsSchema),
    listings: t.Optional(t.Array(BaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(CarSearchRangeFacetsSchema),
    stats: t.Optional(CarSearchStatsSchema),
  },
  { description: 'Search query response' },
)

export const SetClientFiltersResponseSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Description of operation' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'status code of operation' }),
    ),
  },
  { description: 'A client filters response' },
)

export const SpecsAutoCompleteResponseSchema = t.Object(
  {
    terms: t.Optional(
      t.Array(
        t.String({ description: 'The actual term that either has prefix or contains given input' }),
      ),
    ),
  },
  { description: 'Specs auto complete query response' },
)

export const TrendPointSchema = t.Object({
  dom: t.Optional(t.Number({ description: 'Days on Market' })),
  miles: t.Optional(t.Number({ description: 'Miles' })),
  msrp: t.Optional(t.Number({ description: 'MSRP' })),
  price: t.Optional(t.Number({ description: 'Price' })),
  units: t.Optional(t.Number({ description: 'Units' })),
})

export const UKBaseListingSchema = t.Object(
  {
    base_ext_color: t.Optional(t.String({ description: 'Base exterior color of the car' })),
    base_int_color: t.Optional(t.String({ description: 'Base interior color of the car' })),
    build: t.Optional(BuildSchema),
    car_location: t.Optional(CarLocationSchema),
    carfax_1_owner: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_1_owner' }),
    ),
    carfax_clean_title: t.Optional(
      t.Boolean({ description: 'Flag to indicate whether listing is carfax_clean_title' }),
    ),
    co2_emissions: t.Optional(t.String({ description: 'CO2 emissions by car' })),
    data_source: t.Optional(t.String({ description: 'Data source of the listing' })),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the car's location from the specified user lcoation",
      }),
    ),
    dom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and historical listings found in the Marketcheck database for this car',
      }),
    ),
    dom_180: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 6 month listings found in the Marketcheck database for this car',
      }),
    ),
    dom_active: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Days on Market value for the car based on current and last 30 days listings found in the Marketcheck database for this car',
      }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the car' })),
    financing_options: t.Optional(
      t.Array(ListingFinanceSchema, {
        description: 'Array of all finance offers for this listing',
      }),
    ),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    in_transit: t.Optional(t.Boolean({ description: 'in_transit of the listing' })),
    insurance_group: t.Optional(t.String({ description: 'Insurance Group of car' })),
    interior_color: t.Optional(t.String({ description: 'Interior color of the car' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of car' })),
    is_certified: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Certified car' }),
    ),
    is_translated: t.Optional(t.Boolean({ description: 'is_translated of the listing' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    leasing_options: t.Optional(
      t.Array(ListingLeaseSchema, { description: 'Array of all finance offers for this listing' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the car',
      }),
    ),
    model_code: t.Optional(t.String({ description: 'model_code of the listing' })),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the car' })),
    num_owners: t.Optional(t.String({ description: 'Number of owners' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the car' }),
    ),
    price_change_percent: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Percentage difference between the cars's current price and ref_price i.e. last reported price",
      }),
    ),
    ref_miles: t.Optional(
      t.String({
        description:
          'Last Odometer reading / reported miles usage for the car. If the asking miles value is not or is available then the last_miles could perhaps be used. last_miles is the miles for the car listed on the source website as of last_miles_dt date',
      }),
    ),
    ref_miles_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last miles was reported online. This is earlier to last_seen_date',
      }),
    ),
    ref_price: t.Optional(
      t.String({
        description:
          'Last reported price for the car. If the asking price value is not or is available then the last_price could perhaps be used. last_price is the price for the car listed on the source website as of last_price_dt date',
      }),
    ),
    ref_price_dt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The date at which the last price was reported online. This is earlier to last_seen_date',
      }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the car' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of car in dealers inventory' })),
    title_type: t.Optional(t.String({ description: 'title_type of the listing' })),
    uvc_id: t.Optional(t.String({ description: 'UVC ID of the car' })),
    vdp_url: t.Optional(t.String({ description: 'Vehicle Details Page url of the specific car' })),
    vehicle_registration_mark: t.Optional(
      t.String({ description: ' Vehicle Registration Mark of the car' }),
    ),
  },
  { description: 'Minimal set of attributes describing a listing' },
)

export const UKCarSearchFacetsSchema = t.Object({
  base_exterior_color: t.Optional(t.Array(FacetItemSchema)),
  base_interior_color: t.Optional(t.Array(FacetItemSchema)),
  body_subtype: t.Optional(t.Array(FacetItemSchema)),
  body_type: t.Optional(t.Array(FacetItemSchema)),
  car_location_city: t.Optional(t.Array(FacetItemSchema)),
  car_location_county: t.Optional(t.Array(FacetItemSchema)),
  car_location_seller_name: t.Optional(t.Array(FacetItemSchema)),
  car_location_street: t.Optional(t.Array(FacetItemSchema)),
  car_location_zip: t.Optional(t.Array(FacetItemSchema)),
  car_type: t.Optional(t.Array(FacetItemSchema)),
  carfax_1_owner: t.Optional(t.Array(FacetItemSchema)),
  carfax_clean_title: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  co2_emissions: t.Optional(t.Array(FacetItemSchema)),
  cylinders: t.Optional(t.Array(FacetItemSchema)),
  data_source: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  dealer_type: t.Optional(t.Array(FacetItemSchema)),
  dealership_group_name: t.Optional(t.Array(FacetItemSchema)),
  doors: t.Optional(t.Array(FacetItemSchema)),
  drivetrain: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  engine_aspiration: t.Optional(t.Array(FacetItemSchema)),
  engine_block: t.Optional(t.Array(FacetItemSchema)),
  engine_size: t.Optional(t.Array(FacetItemSchema)),
  exterior_color: t.Optional(t.Array(FacetItemSchema)),
  fca_status: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  in_transit: t.Optional(t.Array(FacetItemSchema)),
  insurance_group: t.Optional(t.Array(FacetItemSchema)),
  interior_color: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  mas_code: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  num_owners: t.Optional(t.Array(FacetItemSchema)),
  powertrain_type: t.Optional(t.Array(FacetItemSchema)),
  seating_capacity: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  seller_type: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  trim: t.Optional(t.Array(FacetItemSchema)),
  vehicle_registration_mark: t.Optional(t.Array(FacetItemSchema)),
  vehicle_type: t.Optional(t.Array(FacetItemSchema)),
  vrm: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
})

export const UKRVBuildSchema = t.Object(
  {
    area: t.Optional(t.String({ description: 'Area of the RV' })),
    berths: t.Optional(t.String({ description: 'berths of RV' })),
    category: t.Optional(t.String({ description: 'category of the RV' })),
    chassis: t.Optional(t.String({ description: 'chassis of RV' })),
    drive_type: t.Optional(t.String({ description: 'drive_type of RV' })),
    drivetrain: t.Optional(t.String({ description: 'Drivetrain of the RV' })),
    engine: t.Optional(t.String({ description: 'Engine of the RV' })),
    engine_size: t.Optional(t.String({ description: 'engine_size of RV' })),
    exterior_length: t.Optional(t.String({ description: 'exterior_length of RV' })),
    floorplan: t.Optional(t.String({ description: 'floorplan of RV' })),
    floorplan_layout: t.Optional(t.String({ description: 'floorplan_layout of RV' })),
    fuel_type: t.Optional(t.String({ description: 'Fuel type of the RV' })),
    gvwr: t.Optional(t.String({ description: 'Gross Vehicle Weight Ratio of RV' })),
    interior_length: t.Optional(t.String({ description: 'interior_length of RV' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of the RV' })),
    make: t.Optional(t.String({ description: 'RV Make' })),
    model: t.Optional(t.String({ description: 'RV model' })),
    mtplm: t.Optional(t.String({ description: 'mtplm of RV' })),
    slideouts: t.Optional(t.String({ description: 'Slideouts of the RV' })),
    steering: t.Optional(t.String({ description: 'steering of RV' })),
    sub_category: t.Optional(t.String({ description: 'sub_category of the RV' })),
    transmission: t.Optional(t.String({ description: 'Transmission of the RV' })),
    width: t.Optional(t.String({ description: 'width of RV' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year of the RV' })),
  },
  { description: 'Describes the RV specification' },
)

export const UKRVBaseListingSchema = t.Object(
  {
    availability_status: t.Optional(
      t.String({ description: 'availability_status of the listing' }),
    ),
    build: t.Optional(UKRVBuildSchema),
    currency_indicator: t.Optional(t.String({ description: 'currency_indicator of the listing' })),
    dealer: t.Optional(NestDealerSchema),
    dist: t.Optional(
      t.Number({
        format: 'double',
        description: "Distance of the RV's location from the specified user lcoation",
      }),
    ),
    exterior_color: t.Optional(t.String({ description: 'Exterior color of the RV' })),
    first_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing first seen at first scraped timestamp',
      }),
    ),
    first_seen_at_date: t.Optional(
      t.String({ description: 'Listing first seen at first scraped date' }),
    ),
    heading: t.Optional(
      t.String({ description: 'Listing title as displayed on the source website' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier representing a specific listing from the Marketcheck database',
      }),
    ),
    interior_color: t.Optional(t.String({ description: 'Interior color of the RV' })),
    inventory_type: t.Optional(t.String({ description: 'Inventory type of RV' })),
    last_seen_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Listing last seen at (most recent) timestamp',
      }),
    ),
    last_seen_at_date: t.Optional(
      t.String({ description: 'Listing last seen at (most recent) date' }),
    ),
    media: t.Optional(ListingNestMediaSchema),
    miles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Odometer reading / reported miles usage for the RV',
      }),
    ),
    miles_indicator: t.Optional(t.String({ description: 'miles_indicator of the listing' })),
    mot_expires: t.Optional(t.String({ description: 'mot_expires of the listing' })),
    motorhome_build: t.Optional(t.String({ description: 'motorhome_build of the listing' })),
    msrp: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'MSRP for the RV' })),
    origin: t.Optional(t.String({ description: 'origin of the listing' })),
    price: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Asking price for the RV' }),
    ),
    scraped_at: t.Optional(
      t.Number({ format: 'integer', description: 'Listing last seen at date timestamp' }),
    ),
    scraped_at_date: t.Optional(t.String({ description: 'Listing last seen at date' })),
    seller_type: t.Optional(t.String({ description: 'Seller type for the RV' })),
    source: t.Optional(t.String({ description: 'Source domain of the listing' })),
    stock_no: t.Optional(t.String({ description: 'Stock number of RV in dealers inventory' })),
    vdp_url: t.Optional(t.String({ description: 'Details Page url of the specific RV' })),
    vin: t.Optional(t.String({ description: 'VIN for the RV' })),
  },
  { description: 'Base RV listing' },
)

export const UKRVSearchFacetsSchema = t.Object({
  berths: t.Optional(t.Array(FacetItemSchema)),
  category: t.Optional(t.Array(FacetItemSchema)),
  chassis: t.Optional(t.Array(FacetItemSchema)),
  city: t.Optional(t.Array(FacetItemSchema)),
  dealer_id: t.Optional(t.Array(FacetItemSchema)),
  drive_type: t.Optional(t.Array(FacetItemSchema)),
  drivetrain: t.Optional(t.Array(FacetItemSchema)),
  engine: t.Optional(t.Array(FacetItemSchema)),
  exterior_color: t.Optional(t.Array(FacetItemSchema)),
  fuel_type: t.Optional(t.Array(FacetItemSchema)),
  interior_color: t.Optional(t.Array(FacetItemSchema)),
  inventory_type: t.Optional(t.Array(FacetItemSchema)),
  make: t.Optional(t.Array(FacetItemSchema)),
  model: t.Optional(t.Array(FacetItemSchema)),
  postal_code: t.Optional(t.Array(FacetItemSchema)),
  seller_name: t.Optional(t.Array(FacetItemSchema)),
  source: t.Optional(t.Array(FacetItemSchema)),
  state: t.Optional(t.Array(FacetItemSchema)),
  steering: t.Optional(t.Array(FacetItemSchema)),
  sub_category: t.Optional(t.Array(FacetItemSchema)),
  transmission: t.Optional(t.Array(FacetItemSchema)),
  year: t.Optional(t.Array(FacetItemSchema)),
  zip: t.Optional(t.Array(FacetItemSchema)),
})

export const UKRVSearchRangeFacetsSchema = t.Object({
  exterior_length: t.Optional(t.Object({})),
  interior_length: t.Optional(t.Object({})),
  miles: t.Optional(t.Object({})),
  price: t.Optional(t.Object({})),
  width: t.Optional(t.Object({})),
})

export const UKRVSearchResponseSchema = t.Object(
  {
    facets: t.Optional(t.Object({})),
    listings: t.Optional(t.Array(UKRVBaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(t.Object({})),
    stats: t.Optional(t.Object({})),
  },
  { description: 'RV search query response' },
)

export const UKSearchResponseSchema = t.Object(
  {
    facets: t.Optional(UKCarSearchFacetsSchema),
    listings: t.Optional(t.Array(UKBaseListingSchema)),
    num_found: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of listings found' }),
    ),
    range_facets: t.Optional(CarSearchRangeFacetsSchema),
    stats: t.Optional(CarSearchStatsSchema),
  },
  { description: 'Search query response' },
)

export const VinReportSchema = t.Object({
  icon: t.Optional(t.String({ description: 'icon url' })),
  some_text: t.Optional(t.String({ description: 'Some descriptional text' })),
})
