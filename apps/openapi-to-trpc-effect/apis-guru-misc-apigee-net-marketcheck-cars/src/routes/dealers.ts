import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DealersResponseSchema } from '../components'

const t = initTRPC.create()

export const dealersRouter = t.router({
  getDealersCar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(7000),
            ),
          ),
          rows: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          country: Schema.optionalKey(
            Schema.Literals([
              'US',
              'CA',
              'us',
              'ca',
              'uk',
              'england',
              'scotland',
              'northan ireland',
              'wales',
            ]),
          ),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          listing_count_range: Schema.optionalKey(Schema.String),
          inventory_url: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          provider: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersCarUk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(7000),
            ),
          ),
          rows: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          country: Schema.optionalKey(
            Schema.Literals([
              'US',
              'CA',
              'us',
              'ca',
              'uk',
              'england',
              'scotland',
              'northan ireland',
              'wales',
            ]),
          ),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          city: Schema.optionalKey(Schema.String),
          county: Schema.optionalKey(Schema.String),
          listing_count_range: Schema.optionalKey(Schema.String),
          inventory_url: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          provider: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersHeavyEquipment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(7000),
            ),
          ),
          rows: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          country: Schema.optionalKey(
            Schema.Literals([
              'US',
              'CA',
              'us',
              'ca',
              'uk',
              'england',
              'scotland',
              'northan ireland',
              'wales',
            ]),
          ),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          listing_count_range: Schema.optionalKey(Schema.String),
          inventory_url: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          provider: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersMotorcycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(7000),
            ),
          ),
          rows: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          country: Schema.optionalKey(
            Schema.Literals([
              'US',
              'CA',
              'us',
              'ca',
              'uk',
              'england',
              'scotland',
              'northan ireland',
              'wales',
            ]),
          ),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          listing_count_range: Schema.optionalKey(Schema.String),
          inventory_url: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          provider: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersRv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(7000),
            ),
          ),
          rows: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          country: Schema.optionalKey(
            Schema.Literals([
              'US',
              'CA',
              'us',
              'ca',
              'uk',
              'england',
              'scotland',
              'northan ireland',
              'wales',
            ]),
          ),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          listing_count_range: Schema.optionalKey(Schema.String),
          inventory_url: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          provider: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
