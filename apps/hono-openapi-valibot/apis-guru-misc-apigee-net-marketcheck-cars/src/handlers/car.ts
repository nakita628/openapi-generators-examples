import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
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
    validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
