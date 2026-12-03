import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CarRankRequestSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    sValidator('json', CarRankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank/listings',
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', CarRankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auction/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auto-complete',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/fsbo/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/incentive/oem',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
        facet_sort: z.enum(['count', 'index']).default('count').exactOptional(),
        stats: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/recents',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/recents',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/auto-complete',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/auto-complete',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/auto-complete',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/uk/active',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
