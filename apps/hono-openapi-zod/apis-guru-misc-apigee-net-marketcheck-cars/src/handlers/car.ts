import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, SearchResponseSchema } from '../components'

export const carHandler = new Hono()
  .get(
    '/car/dealer/inventory/active',
    describeRoute({
      description: 'Get dealers active inventory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Get dealers active inventory',
      tags: ['Car Search'],
    }),
    validator(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/car/recall/:vin',
    describeRoute({
      description: 'Get a particular recall information for a vin',
      operationId: 'getRecallHistory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'Reacll info for the given vin',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Recall info by vin',
      tags: ['Recall Search'],
    }),
    validator('param', z.object({ vin: z.string().min(10) })),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
