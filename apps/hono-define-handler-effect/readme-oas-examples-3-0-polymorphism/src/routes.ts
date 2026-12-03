import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PetSchema = Schema.Struct({ pet_type: Schema.String })

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const DogSchema = (() => {
  const M0 = PetSchema
  const M1 = Schema.Struct({
    bark: Schema.optionalKey(Schema.Boolean),
    breed: Schema.optionalKey(Schema.Literals(['Dingo', 'Husky', 'Retriever', 'Shepherd'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Dog = Schema.Schema.Type<typeof DogSchema>

export const CatSchema = (() => {
  const M0 = PetSchema
  const M1 = Schema.Struct({
    hunts: Schema.optionalKey(Schema.Boolean),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Cat = Schema.Schema.Type<typeof CatSchema>

export const Object1Schema = Schema.Struct({
  a: Schema.optionalKey(Schema.String),
  b: Schema.optionalKey(Schema.String),
})

export type Object1 = Schema.Schema.Type<typeof Object1Schema>

export const Object2Schema = Schema.Struct({
  c: Schema.optionalKey(Schema.String),
  d: Schema.optionalKey(Schema.String),
})

export type Object2 = Schema.Schema.Type<typeof Object2Schema>

export const String1Schema = Schema.String

export type String1 = Schema.Schema.Type<typeof String1Schema>

export const String2Schema = Schema.String

export type String2 = Schema.Schema.Type<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({ config: Schema.optionalKey(Schema.Union([String1Schema, String2Schema])) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
      ),
    },
  },
}

export const patchPetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = CatSchema
        const M1 = Schema.Struct({ pet_type: Schema.Literal('Cat') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DogSchema
        const M1 = Schema.Struct({ pet_type: Schema.Literal('Dog') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ),
})

export const postAnythingAllOfObjectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        a: Schema.optionalKey(Schema.String),
        b: Schema.optionalKey(Schema.String),
      }).fields,
      ...Schema.Struct({
        c: Schema.optionalKey(Schema.String),
        d: Schema.optionalKey(Schema.String),
      }).fields,
    }),
  ),
})

export const postAnythingAnyOfObjectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ a: Schema.optionalKey(Schema.String), b: Schema.optionalKey(Schema.String) }),
      Schema.Struct({ c: Schema.optionalKey(Schema.String), d: Schema.optionalKey(Schema.String) }),
    ]),
  ),
})

export const postAnythingAnyOfPrimitiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
  ),
})

export const postAnythingOneOfObjectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ a: Schema.optionalKey(Schema.String), b: Schema.optionalKey(Schema.String) }),
      Schema.Struct({ c: Schema.optionalKey(Schema.String), d: Schema.optionalKey(Schema.String) }),
    ]),
  ),
})

export const postAnythingOneOfPrimitiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
  ),
})

export const postAnythingOneOfObjectRefHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Union([Object1Schema, Object2Schema])),
})

export const postAnythingNestedOneOfObjectRefHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ config: Schema.optionalKey(Schema.Union([Object1Schema, Object2Schema])) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
    ),
  ),
})

export const postAnythingNestedOneOfRefHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ config: Schema.optionalKey(Schema.Union([String1Schema, String2Schema])) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
    ),
  ),
})

export const postAnythingNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        config: Schema.optionalKey(
          Schema.Union([
            Object1Schema,
            Object2Schema,
            Schema.Union([
              (() => {
                const M0 = CatSchema
                const M1 = Schema.Struct({ pet_type: Schema.Literal('Cat') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = DogSchema
                const M1 = Schema.Struct({ pet_type: Schema.Literal('Dog') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ]),
          ]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
    ),
  ),
})

export const postAnyOfWithTypeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ event: Schema.optionalKey(Schema.Union([Schema.String, Schema.String])) }),
  ),
})

export const postOneOfComplexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        registration: Schema.optionalKey(
          Schema.Struct({
            permit_number: Schema.String,
            registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
            email: Schema.String,
            full_name: Schema.String,
            identification_number: Schema.String,
          }),
        ),
        exemption: Schema.optionalKey(
          Schema.Struct({
            reason: Schema.Literals([
              'LISTING_TYPE_NOT_INCLUDED',
              'LISTING_NOT_TOURIST_ACCOMMODATION',
            ]),
            registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
            email: Schema.String,
            full_name: Schema.String,
            identification_number: Schema.String,
          }),
        ),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        registration: Schema.optionalKey(
          Schema.Struct({
            permit_number: Schema.String,
            expiration_date: Schema.String,
            full_name: Schema.String,
            email: Schema.String,
            listing_address: Schema.String,
            attestation_existing_registration: Schema.Boolean,
          }),
        ),
        exemption: Schema.optionalKey(
          Schema.Struct({
            exemption_reason: Schema.Literal('hotel_motel'),
            full_name: Schema.String,
            email: Schema.String,
            attestation_exemption_claim: Schema.Boolean,
          }),
        ),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        registration: Schema.optionalKey(
          Schema.Struct({
            permit_number: Schema.String,
            email: Schema.String,
            full_name: Schema.String,
            listing_address: Schema.String,
            attestation: Schema.Boolean,
          }),
        ),
        exemption: Schema.optionalKey(
          Schema.Struct({
            exemption_reason: Schema.Literals([
              'hotel_motel',
              'bed_breakfast_lodging',
              'institutional_business',
              'hospitals',
            ]),
            listing_address: Schema.String,
            attestation: Schema.Boolean,
          }),
        ),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        registration: Schema.optionalKey(
          Schema.Struct({
            permit_number: Schema.String,
            registration_ownership: Schema.String,
            email: Schema.String,
            full_name: Schema.String,
            identification_number: Schema.String,
          }),
        ),
        exemption: Schema.optionalKey(
          Schema.Struct({
            reason: Schema.Literals([
              'listing_not_full_building',
              'listing_is_shared_room',
              'other_exemption_reason',
            ]),
            registration_ownership: Schema.Literals(['OWNER', 'PROPERTY_MANAGER']),
            email: Schema.String,
            full_name: Schema.String,
            identification_number: Schema.String,
          }),
        ),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        registration: Schema.Struct({ permit_number: Schema.String }),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        affiliation: Schema.Struct({
          attestation_entrepreneur: Schema.Boolean,
          listing_address: Schema.String,
        }),
      }),
      Schema.Struct({
        listing_id: Schema.Number.check(Schema.isInt()),
        regulatory_body: Schema.String,
        categorization: Schema.Struct({
          listing_type: Schema.Literals([
            'primary_residence',
            'houseboat',
            'tent',
            'tree_house',
            'hotel_or_hostel',
            'serviced_apartment',
            'trailer',
            'mobile_home',
            'summer_house',
          ]),
          data_reporting_status: Schema.optionalKey(
            Schema.Literals(['private_activity', 'business_activity']),
          ),
          data_reporting_bbr: Schema.optionalKey(Schema.String),
          attestation: Schema.optionalKey(Schema.Boolean),
          attestation_conditional: Schema.optionalKey(Schema.Boolean),
        }),
      }),
    ]),
  ),
})

export const postOneOfWithTypeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(
        Schema.Union([
          Schema.Unknown.annotate({ description: 'oneof one' }),
          Schema.Unknown.annotate({ description: 'oneof two' }),
        ]),
      ),
    }),
  ),
})
