import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, SearchResponseSchema } from '../components'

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

export const carHandler = new Hono()
  .get(
    '/car/dealer/inventory/active',
    describeRoute({
      description: 'Get dealers active inventory',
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
      summary: 'Get dealers active inventory',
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
          dealer_id: Type.Optional(Type.String()),
          vin: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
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
          in_transit: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          seating_capacity: Type.Optional(Type.String()),
          engine_size_range: Type.Optional(Type.String()),
          powertrain_type: Type.Optional(Type.String()),
          min_photo_links: Type.Optional(Type.String()),
          min_photo_links_cached: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
          description: 'Reacll info for the given vin',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Recall info by vin',
      tags: ['Recall Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 10 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
