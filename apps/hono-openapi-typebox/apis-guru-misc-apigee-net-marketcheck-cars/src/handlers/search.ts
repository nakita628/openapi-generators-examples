import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CarRankRequestSchema,
  CarRankResponseSchema,
  ErrorSchema,
  HeavyEquipmentsSearchResponseSchema,
  MotorcycleSearchResponseSchema,
  RVSearchResponseSchema,
  SearchAutoCompleteResponseSchema,
  SearchResponseSchema,
  UKRVSearchResponseSchema,
  UKSearchResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    describeRoute({
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active cars from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year_range: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          mm: Type.Optional(Type.String()),
          ymm: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          msa_code: Type.Optional(Type.String()),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('us'),
                Type.Literal('ca'),
                Type.Literal('all'),
                Type.Literal('ALL'),
              ],
              { default: 'US' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          source: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          include_relevant_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          inventory_count_range: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          seating_capacity: Type.Optional(Type.String()),
          powertrain_type: Type.Optional(Type.String()),
          price_change: Type.Optional(
            Type.Union([Type.Literal('positive'), Type.Literal('negative')]),
          ),
          price_change_range: Type.Optional(Type.String()),
          active_inventory_date_range: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          high_value_features: Type.Optional(Type.String()),
          min_photo_links: Type.Optional(Type.String()),
          min_photo_links_cached: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank',
    describeRoute({
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'searchAndRankCar',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CarRankResponseSchema)) },
          },
          description: 'Rank listings based on inputs provided.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Compute relative rank for car listings.',
      tags: ['Rank Car Listings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String({ default: '1-' })),
          price_range: Type.Optional(Type.String({ default: '1-' })),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          msa_code: Type.Optional(Type.String()),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('us'),
                Type.Literal('ca'),
                Type.Literal('all'),
                Type.Literal('ALL'),
              ],
              { default: 'US' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank/listings',
    describeRoute({
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'rankCar',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CarRankResponseSchema)) },
          },
          description: 'Rank listings based on inputs provided.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Compute relative rank for car listings.',
      tags: ['Rank Car Listings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auction/active',
    describeRoute({
      description:
        'This API produces a list of currently active auction cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'List of all auction cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active auction car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year_range: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          mm: Type.Optional(Type.String()),
          ymm: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          msa_code: Type.Optional(Type.String()),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('us'),
                Type.Literal('ca'),
                Type.Literal('all'),
                Type.Literal('ALL'),
              ],
              { default: 'US' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          include_relevant_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          inventory_count_range: Type.Optional(Type.String()),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          title_type: Type.Optional(Type.Union([Type.Literal('clean'), Type.Literal('salvage')])),
          seating_capacity: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          min_photo_links: Type.Optional(Type.String()),
          min_photo_links_cached: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auto-complete',
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      operationId: 'autoComplete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.Union([
            Type.Literal('ymm'),
            Type.Literal('mm'),
            Type.Literal('make'),
            Type.Literal('model'),
            Type.Literal('trim'),
            Type.Literal('body_type'),
            Type.Literal('body_subtype'),
            Type.Literal('vehicle_type'),
            Type.Literal('transmission'),
            Type.Literal('drivetrain'),
            Type.Literal('fuel_type'),
            Type.Literal('exterior_color'),
            Type.Literal('interior_color'),
            Type.Literal('engine'),
            Type.Literal('engine_size'),
            Type.Literal('engine_block'),
            Type.Literal('state'),
            Type.Literal('city'),
          ]),
          input: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [Type.Literal('US'), Type.Literal('CA'), Type.Literal('us'), Type.Literal('ca')],
              { default: 'US' },
            ),
          ),
          car_type: Type.Optional(Type.Union([Type.Literal('new'), Type.Literal('used')])),
          include_non_vin_listings: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          ignore_case: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          term_counts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('index'), Type.Literal('count')], { default: 'index' }),
          ),
          seller_type: Type.Optional(Type.String()),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          inventory_count_range: Type.Optional(Type.String()),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          facet_min_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/fsbo/active',
    describeRoute({
      description:
        'This API produces a list of currently active FSBO cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'List of all FSBO cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active private party car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year_range: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          mm: Type.Optional(Type.String()),
          ymm: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          msa_code: Type.Optional(Type.String()),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('us'),
                Type.Literal('ca'),
                Type.Literal('all'),
                Type.Literal('ALL'),
              ],
              { default: 'US' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          include_relevant_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          inventory_count_range: Type.Optional(Type.String()),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          exclude_dealer_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          seating_capacity: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          min_photo_links: Type.Optional(Type.String()),
          min_photo_links_cached: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/incentive/oem',
    describeRoute({
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active oem incentive from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'oemSearch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'List of all oem incentive listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets oem incentive listings for the given search criteria',
      tags: ['OEM Incentive Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          offer_type: Type.Optional(
            Type.Union([Type.Literal('lease'), Type.Literal('finance'), Type.Literal('cash')]),
          ),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          msrp: Type.Optional(Type.String()),
          apr: Type.Optional(Type.String()),
          monthly: Type.Optional(Type.String()),
          monthly_per_thousand: Type.Optional(Type.String()),
          down_payment: Type.Optional(Type.String()),
          due_at_signing: Type.Optional(Type.String()),
          security_deposit: Type.Optional(Type.String()),
          disposition_fee: Type.Optional(Type.String()),
          acquisition_fee: Type.Optional(Type.String()),
          duration: Type.Optional(Type.String()),
          dealer_contribution: Type.Optional(Type.String()),
          mileage_charge: Type.Optional(Type.String()),
          mileage_charge_limit: Type.Optional(Type.String()),
          cashback_amount: Type.Optional(Type.String()),
          cashback_target_group: Type.Optional(Type.String()),
          lease_end_purchase_option: Type.Optional(Type.String()),
          net_capitalised_cost: Type.Optional(Type.String()),
          gross_capitalised_cost: Type.Optional(Type.String()),
          total_monthly_payment: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [Type.Literal('US'), Type.Literal('CA'), Type.Literal('us'), Type.Literal('ca')],
              { default: 'US' },
            ),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search_text: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/recents',
    describeRoute({
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets Recent car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year_range: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('us'),
                Type.Literal('ca'),
                Type.Literal('all'),
                Type.Literal('ALL'),
              ],
              { default: 'US' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          msa_code: Type.Optional(Type.String()),
          dealer_name: Type.Optional(Type.String()),
          dealership_group_name: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          sold: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_relevant_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expired: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          seating_capacity: Type.Optional(Type.String()),
          active_inventory_date_range: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          price_change_range: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/active',
    describeRoute({
      description: 'Search cars for sale in UK',
      operationId: 'search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UKSearchResponseSchema)) },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active car listings in UK for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          postal_code: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          car_type: Type.Optional(Type.Union([Type.Literal('new'), Type.Literal('used')])),
          year: Type.Optional(Type.String({ minLength: 4 })),
          year_range: Type.Optional(Type.String()),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          variant: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          msa_code: Type.Optional(Type.String()),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('uk'),
                Type.Literal('england'),
                Type.Literal('scotland'),
                Type.Literal('northan ireland'),
                Type.Literal('wales'),
              ],
              { default: 'uk' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          county: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          stock_no: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          co2_emissions: Type.Optional(Type.String()),
          insurance_group: Type.Optional(Type.String()),
          vehicle_registration_mark: Type.Optional(Type.String()),
          vehicle_registration_date_range: Type.Optional(Type.String()),
          num_owners: Type.Optional(Type.String()),
          inventory_count_range: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          exclude_dealer_ids: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cylinders: Type.Optional(Type.String()),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          write_off_category: Type.Optional(Type.String()),
          exclude_write_off_category: Type.Optional(Type.String()),
          fca_status: Type.Optional(Type.String()),
          seating_capacity: Type.Optional(Type.String()),
          vrm: Type.Optional(Type.String()),
          powertrain_type: Type.Optional(Type.String()),
          client_filters: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], { default: true }),
          ),
          boost: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], { default: true }),
          ),
          car_location_seller_name: Type.Optional(Type.String()),
          car_location_street: Type.Optional(Type.String()),
          car_location_city: Type.Optional(Type.String()),
          car_location_county: Type.Optional(Type.String()),
          car_location_zip: Type.Optional(Type.String()),
          car_location_latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          car_location_longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          price_change: Type.Optional(
            Type.Union([Type.Literal('positive'), Type.Literal('negative')]),
          ),
          price_change_range: Type.Optional(Type.String()),
          active_inventory_date_range: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          uvc_id: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          combined_mpg_range: Type.Optional(Type.String()),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          min_photo_links: Type.Optional(Type.String()),
          min_photo_links_cached: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/recents',
    describeRoute({
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UKSearchResponseSchema)) },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets Recent UK car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          append_api_key: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          include_lease: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_finance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lease_term: Type.Optional(Type.String()),
          lease_down_payment: Type.Optional(Type.String()),
          lease_emp: Type.Optional(Type.String()),
          finance_loan_term: Type.Optional(Type.String()),
          finance_loan_apr: Type.Optional(Type.String()),
          finance_emp: Type.Optional(Type.String()),
          finance_down_payment: Type.Optional(Type.String()),
          finance_down_payment_per: Type.Optional(Type.String()),
          car_type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
          ),
          carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          carfax_clean_title: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          year_range: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          vins: Type.Optional(Type.String()),
          taxonomy_vins: Type.Optional(Type.String()),
          ymmt: Type.Optional(Type.String()),
          match: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_aspiration: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          highway_mpg_range: Type.Optional(Type.String()),
          city_mpg_range: Type.Optional(Type.String()),
          combined_mpg_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          dom_range: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          first_seen_at_source_range: Type.Optional(Type.String()),
          first_seen_at_mc_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          first_seen_at_source_days: Type.Optional(Type.String()),
          first_seen_at_mc_days: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_non_vin_listings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union(
              [
                Type.Literal('uk'),
                Type.Literal('england'),
                Type.Literal('scotland'),
                Type.Literal('northan ireland'),
                Type.Literal('wales'),
              ],
              { default: 'uk' },
            ),
          ),
          plot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nodedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedup: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          msa_code: Type.Optional(Type.String()),
          dealer_name: Type.Optional(Type.String()),
          dealership_group_name: Type.Optional(Type.String()),
          trim_o: Type.Optional(Type.String()),
          trim_r: Type.Optional(Type.String()),
          dom_active_range: Type.Optional(Type.String()),
          dom_180_range: Type.Optional(Type.String()),
          exclude_certified: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fuel_type: Type.Optional(Type.String()),
          dealer_type: Type.Optional(
            Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
          ),
          photo_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          photo_links_cached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stock_no: Type.Optional(Type.String()),
          sold: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_relevant_links: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expired: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          exclude_dealer_ids: Type.Optional(Type.String()),
          exclude_sources: Type.Optional(Type.String()),
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          seating_capacity: Type.Optional(Type.String()),
          insurance_group: Type.Optional(Type.String()),
          vrm: Type.Optional(Type.String()),
          num_owners: Type.Optional(Type.String()),
          variant: Type.Optional(Type.String()),
          postal_code: Type.Optional(Type.String()),
          write_off_category: Type.Optional(Type.String()),
          fca_status: Type.Optional(Type.String()),
          active_inventory_date_range: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          price_change_range: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/active',
    describeRoute({
      description:
        'This endpoint provides search on heavy equipment inventory. This API produces a list of currently active heavy equipments from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search heavy equipments around a given geo-point within a given radius \n2. Search heavy equipments for a specific year / make / model or combination of these \n3. Search heavy equipments matching multiple year, make, model combinatins in the same search request\n4. Filter results by most heavy equipment specification attributes\n5. Filter heavy equipments within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search heavy equipments for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HeavyEquipmentsSearchResponseSchema)),
            },
          },
          description: 'List of all heavy equipment listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active heavy equipment listings for the given search criteria',
      tags: ['Heavy Equipment Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search_text: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          stock_no: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_name: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          category: Type.Optional(Type.String()),
          sub_category: Type.Optional(Type.String()),
          hours_used_range: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          msa_code: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/auto-complete',
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Heavy Equipment Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.Union([
            Type.Literal('make'),
            Type.Literal('model'),
            Type.Literal('trim'),
            Type.Literal('body_type'),
            Type.Literal('transmission'),
            Type.Literal('drivetrain'),
            Type.Literal('fuel_type'),
            Type.Literal('exterior_color'),
            Type.Literal('interior_color'),
            Type.Literal('engine'),
            Type.Literal('category'),
            Type.Literal('sub_category'),
            Type.Literal('state'),
            Type.Literal('city'),
          ]),
          input: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          ignore_case: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          term_counts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('index'), Type.Literal('count')], { default: 'index' }),
          ),
          seller_type: Type.Optional(Type.String()),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          facet_min_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/active',
    describeRoute({
      description:
        'This endpoint provides search on motorcycle inventory. This API produces a list of currently active motorcycles from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search motorcycles around a given geo-point within a given radius \n2. Search motorcycles for a specific year / make / model or combination of these \n3. Search motorcycles matching multiple year, make, model combinatins in the same search request\n4. Filter results by most motorcycle specification attributes\n5. Search for similar motorcycles by VIN or Taxonomy VIN \n6. Filter motorcycles within a given price / miles range\n7. Specify a sort order for the results on price / miles / listed date \n8. Search motorcycles for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MotorcycleSearchResponseSchema)),
            },
          },
          description: 'List of all motorcycles listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active motorcycle listings for the given search criteria',
      tags: ['Motorcycle Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search_text: Type.Optional(Type.String()),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          taxonomy_vin: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          stock_no: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          msa_code: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/auto-complete',
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Motorcycle Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.Union([
            Type.Literal('make'),
            Type.Literal('model'),
            Type.Literal('trim'),
            Type.Literal('body_type'),
            Type.Literal('vehicle_type'),
            Type.Literal('transmission'),
            Type.Literal('drivetrain'),
            Type.Literal('fuel_type'),
            Type.Literal('color'),
            Type.Literal('engine'),
            Type.Literal('state'),
            Type.Literal('city'),
          ]),
          input: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          ignore_case: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          term_counts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('index'), Type.Literal('count')], { default: 'index' }),
          ),
          seller_type: Type.Optional(Type.String()),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          facet_min_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/active',
    describeRoute({
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RVSearchResponseSchema)) },
          },
          description: 'List of all RV listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active RV listings for the given search criteria',
      tags: ['RV Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          year_range: Type.Optional(Type.String()),
          search_text: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          model_o: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          stock_no: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_name: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          class: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          msa_code: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          slideouts: Type.Optional(Type.String()),
          length_range: Type.Optional(Type.String()),
          length: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          seating_capacity: Type.Optional(Type.String()),
          fresh_water_capacity: Type.Optional(Type.String()),
          sleeps: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          number_of_awnings: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          gvwr: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/auto-complete',
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['RV Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.Union([
            Type.Literal('make'),
            Type.Literal('model'),
            Type.Literal('trim'),
            Type.Literal('class'),
            Type.Literal('transmission'),
            Type.Literal('fuel_type'),
            Type.Literal('exterior_color'),
            Type.Literal('interior_color'),
            Type.Literal('engine'),
            Type.Literal('state'),
            Type.Literal('city'),
          ]),
          input: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          ignore_case: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          term_counts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('index'), Type.Literal('count')], { default: 'index' }),
          ),
          seller_type: Type.Optional(Type.String()),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          zip: Type.Optional(Type.String()),
          facet_min_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/uk/active',
    describeRoute({
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UKRVSearchResponseSchema)) },
          },
          description: 'List of all RV listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Gets active RV listings for the given search criteria',
      tags: ['RV Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          price_range: Type.Optional(Type.String()),
          miles_range: Type.Optional(Type.String()),
          msrp_range: Type.Optional(Type.String()),
          year_range: Type.Optional(Type.String()),
          search_text: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 7000,
                () => 'must be <= 7000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          dealer_name: Type.Optional(Type.String()),
          dealer_id: Type.Optional(Type.String()),
          exterior_color: Type.Optional(Type.String()),
          interior_color: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          category: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          city: Type.Optional(Type.String()),
          county: Type.Optional(Type.String()),
          postal_code: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          sort_by: Type.Optional(Type.String()),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          facets: Type.Optional(Type.String()),
          range_facets: Type.Optional(Type.String()),
          facet_sort: Type.Optional(
            Type.Union([Type.Literal('count'), Type.Literal('index')], { default: 'count' }),
          ),
          stats: Type.Optional(Type.String()),
          last_seen_range: Type.Optional(Type.String()),
          first_seen_range: Type.Optional(Type.String()),
          last_seen_days: Type.Optional(Type.String()),
          first_seen_days: Type.Optional(Type.String()),
          base_exterior_color: Type.Optional(Type.String()),
          base_interior_color: Type.Optional(Type.String()),
          seating_capacity: Type.Optional(Type.String()),
          cylinders: Type.Optional(Type.String()),
          doors: Type.Optional(Type.String()),
          mtplm: Type.Optional(Type.String()),
          sub_category: Type.Optional(Type.String()),
          availability_status: Type.Optional(Type.String()),
          berths: Type.Optional(Type.String()),
          inventory_type: Type.Optional(Type.Union([Type.Literal('used'), Type.Literal('new')])),
          width_range: Type.Optional(Type.String()),
          exterior_length_range: Type.Optional(Type.String()),
          interior_length_range: Type.Optional(Type.String()),
          drive_type: Type.Optional(Type.String()),
          steering: Type.Optional(Type.String()),
          chassis: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
