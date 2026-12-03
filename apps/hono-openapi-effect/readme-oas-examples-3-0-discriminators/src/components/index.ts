import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const OptionOneNoDiscSchema = Schema.Struct({
  discrim: Schema.String,
  optionone: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'OptionOneNoDisc' })

export type OptionOneNoDisc = Schema.Schema.Type<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = Schema.Struct({
  discrim: Schema.String,
  optiontwo: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OptionTwoNoDisc' })

export type OptionTwoNoDisc = Schema.Schema.Type<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = Schema.Struct({
  discrim: Schema.String,
  optionthree: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OptionThreeNoDisc' })

export type OptionThreeNoDisc = Schema.Schema.Type<typeof OptionThreeNoDiscSchema>

export const PetSchema = Schema.Struct({ pet_type: Schema.String }).annotate({ identifier: 'Pet' })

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
})().annotate({ identifier: 'Dog' })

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
})().annotate({ identifier: 'Cat' })

export type Cat = Schema.Schema.Type<typeof CatSchema>

export const Object1Schema = Schema.Struct({
  a: Schema.optionalKey(Schema.String),
  b: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'object1' })

export type Object1 = Schema.Schema.Type<typeof Object1Schema>

export const Object2Schema = Schema.Struct({
  c: Schema.optionalKey(Schema.String),
  d: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'object2' })

export type Object2 = Schema.Schema.Type<typeof Object2Schema>

export const String1Schema = Schema.String.annotate({ identifier: 'string1' })

export type String1 = Schema.Schema.Type<typeof String1Schema>

export const String2Schema = Schema.String.annotate({ identifier: 'string2' })

export type String2 = Schema.Schema.Type<typeof String2Schema>

export const PetNoDiscSchema = Schema.Struct({ pet_type: Schema.String }).annotate({
  identifier: 'PetNoDisc',
})

export type PetNoDisc = Schema.Schema.Type<typeof PetNoDiscSchema>

export const DogNoDiscSchema = (() => {
  const M0 = PetNoDiscSchema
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
})().annotate({ identifier: 'DogNoDisc' })

export type DogNoDisc = Schema.Schema.Type<typeof DogNoDiscSchema>

export const CatNoDiscSchema = (() => {
  const M0 = PetNoDiscSchema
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
})().annotate({ identifier: 'CatNoDisc' })

export type CatNoDisc = Schema.Schema.Type<typeof CatNoDiscSchema>

export const GcsImportSchema = Schema.Struct({
  gcs_bucket: Schema.optionalKey(Schema.String),
  gcs_prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'gcsImport' })

export type GcsImport = Schema.Schema.Type<typeof GcsImportSchema>

export const S3ImportSchema = Schema.Struct({
  s3_bucket: Schema.optionalKey(Schema.String),
  s3_prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 's3Import' })

export type S3Import = Schema.Schema.Type<typeof S3ImportSchema>

export const BaseWebhookEventSchema = Schema.Struct({
  event_type: Schema.Literals(['application_approved', 'application_denied']).annotate({
    description: 'Type of the webhook event.',
  }),
  event_id: Schema.String.annotate({ description: 'ID of the event.' }),
}).annotate({ identifier: 'BaseWebhookEvent' })

export type BaseWebhookEvent = Schema.Schema.Type<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = (() => {
  const M0 = BaseWebhookEventSchema
  const M1 = Schema.Struct({
    buyer_id: Schema.String.annotate({ description: 'ID of the buyer the event corresponds to.' }),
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
})().annotate({ identifier: 'BaseBuyerWebhookEvent' })

export type BaseBuyerWebhookEvent = Schema.Schema.Type<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = (() => {
  const M0 = BaseBuyerWebhookEventSchema
  const M1 = Schema.Struct({
    order_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Provided Partner Order ID.' }),
    ),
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
})().annotate({ identifier: 'BasePurchaseWebhookEvent' })

export type BasePurchaseWebhookEvent = Schema.Schema.Type<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema.annotate({
  description: 'Emitted when an application is underwritten and approved.',
}).annotate({ identifier: 'ApplicationApprovedEvent' })

export type ApplicationApprovedEvent = Schema.Schema.Type<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema.annotate({
  description: 'Emitted when an application is underwritten and denied.',
}).annotate({ identifier: 'ApplicationDeniedEvent' })

export type ApplicationDeniedEvent = Schema.Schema.Type<typeof ApplicationDeniedEventSchema>

export const BaseVehicleSchema = Schema.Struct({
  vehicleType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of vehicle.',
      jsonSchemaExamples: ['bicycle'],
    }),
  ),
  idealTerrain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A road, river, air... Where does this vehicle thrive?',
      jsonSchemaExamples: ['roads'],
    }),
  ),
  powerSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How is the vehicle powered.',
      jsonSchemaExamples: ['pedaling'],
    }),
  ),
  topSpeed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The top speed in kilometers per hour rounded to the nearest integer.',
      jsonSchemaExamples: [83],
    }),
  ),
  range: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The 95th percentile range of a trip in kilometers.',
      jsonSchemaExamples: [100],
    }),
  ),
})
  .annotate({
    description:
      'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
  })
  .annotate({ identifier: 'BaseVehicle' })

export type BaseVehicle = Schema.Schema.Type<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = (() => {
  const M0 = BaseVehicleSchema
  const M1 = Schema.Struct({
    chargeSpeed: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'In range kilometers per hour.',
      }),
    ),
    chargeAmps: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Amps recommended for charging.',
      }),
    ),
    chargeVoltage: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Voltage recommended for charging.',
      }),
    ),
  }).annotate({ description: 'Electric Vehicle' })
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
})().annotate({ identifier: 'ElectricVehicle' })

export type ElectricVehicle = Schema.Schema.Type<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = (() => {
  const M0 = BaseVehicleSchema
  const M1 = Schema.Struct({
    tankCapacity: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Capacity of the fuel tank in gallons.' }),
    ),
    milesPerGallon: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Miles per gallon on the highway.' }),
    ),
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
})().annotate({ identifier: 'FueledVehicle' })

export type FueledVehicle = Schema.Schema.Type<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = (() => {
  const M0 = BaseVehicleSchema
  const M1 = Schema.Struct({
    handlebars: Schema.optionalKey(
      Schema.Literals(['flat', 'riser', 'bullhorn', 'drop', 'aero', 'cruiser']).annotate({
        description: 'Type of handlebars',
      }),
    ),
  }).annotate({ description: 'Pedaled Vehicle' })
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
})().annotate({ identifier: 'PedaledVehicle' })

export type PedaledVehicle = Schema.Schema.Type<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              config: Schema.optionalKey(Schema.Union([String1Schema, String2Schema])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['config'].includes(key)),
            ),
          ),
        ),
      ),
    },
  },
}
