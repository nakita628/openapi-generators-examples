import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const OptionOneNoDiscSchema = v.pipe(
  v.object({ discrim: v.string(), optionone: v.optional(v.number()) }),
  v.metadata({ ref: 'OptionOneNoDisc' }),
)

export type OptionOneNoDisc = v.InferOutput<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = v.pipe(
  v.object({ discrim: v.string(), optiontwo: v.optional(v.string()) }),
  v.metadata({ ref: 'OptionTwoNoDisc' }),
)

export type OptionTwoNoDisc = v.InferOutput<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = v.pipe(
  v.object({ discrim: v.string(), optionthree: v.optional(v.string()) }),
  v.metadata({ ref: 'OptionThreeNoDisc' }),
)

export type OptionThreeNoDisc = v.InferOutput<typeof OptionThreeNoDiscSchema>

export const PetSchema = v.pipe(v.object({ pet_type: v.string() }), v.metadata({ ref: 'Pet' }))

export type Pet = v.InferOutput<typeof PetSchema>

export const DogSchema = v.pipe(
  v.intersect([
    PetSchema,
    v.partial(
      v.object({
        bark: v.boolean(),
        breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']),
      }),
    ),
  ]),
  v.metadata({ ref: 'Dog' }),
)

export type Dog = v.InferOutput<typeof DogSchema>

export const CatSchema = v.pipe(
  v.intersect([
    PetSchema,
    v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
  ]),
  v.metadata({ ref: 'Cat' }),
)

export type Cat = v.InferOutput<typeof CatSchema>

export const Object1Schema = v.pipe(
  v.partial(v.object({ a: v.string(), b: v.string() })),
  v.metadata({ ref: 'object1' }),
)

export type Object1 = v.InferOutput<typeof Object1Schema>

export const Object2Schema = v.pipe(
  v.partial(v.object({ c: v.string(), d: v.string() })),
  v.metadata({ ref: 'object2' }),
)

export type Object2 = v.InferOutput<typeof Object2Schema>

export const String1Schema = v.pipe(v.string(), v.metadata({ ref: 'string1' }))

export type String1 = v.InferOutput<typeof String1Schema>

export const String2Schema = v.pipe(v.string(), v.metadata({ ref: 'string2' }))

export type String2 = v.InferOutput<typeof String2Schema>

export const PetNoDiscSchema = v.pipe(
  v.object({ pet_type: v.string() }),
  v.metadata({ ref: 'PetNoDisc' }),
)

export type PetNoDisc = v.InferOutput<typeof PetNoDiscSchema>

export const DogNoDiscSchema = v.pipe(
  v.intersect([
    PetNoDiscSchema,
    v.partial(
      v.object({
        bark: v.boolean(),
        breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']),
      }),
    ),
  ]),
  v.metadata({ ref: 'DogNoDisc' }),
)

export type DogNoDisc = v.InferOutput<typeof DogNoDiscSchema>

export const CatNoDiscSchema = v.pipe(
  v.intersect([
    PetNoDiscSchema,
    v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
  ]),
  v.metadata({ ref: 'CatNoDisc' }),
)

export type CatNoDisc = v.InferOutput<typeof CatNoDiscSchema>

export const GcsImportSchema = v.pipe(
  v.partial(v.object({ gcs_bucket: v.string(), gcs_prefix: v.string() })),
  v.metadata({ ref: 'gcsImport' }),
)

export type GcsImport = v.InferOutput<typeof GcsImportSchema>

export const S3ImportSchema = v.pipe(
  v.partial(v.object({ s3_bucket: v.string(), s3_prefix: v.string() })),
  v.metadata({ ref: 's3Import' }),
)

export type S3Import = v.InferOutput<typeof S3ImportSchema>

export const BaseWebhookEventSchema = v.pipe(
  v.object({
    event_type: v.pipe(
      v.picklist(['application_approved', 'application_denied']),
      v.description('Type of the webhook event.'),
    ),
    event_id: v.pipe(v.string(), v.description('ID of the event.')),
  }),
  v.metadata({ ref: 'BaseWebhookEvent' }),
)

export type BaseWebhookEvent = v.InferOutput<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = v.pipe(
  v.intersect([
    BaseWebhookEventSchema,
    v.object({
      buyer_id: v.pipe(v.string(), v.description('ID of the buyer the event corresponds to.')),
    }),
  ]),
  v.metadata({ ref: 'BaseBuyerWebhookEvent' }),
)

export type BaseBuyerWebhookEvent = v.InferOutput<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = v.pipe(
  v.intersect([
    BaseBuyerWebhookEventSchema,
    v.partial(
      v.object({ order_id: v.pipe(v.string(), v.description('Provided Partner Order ID.')) }),
    ),
  ]),
  v.metadata({ ref: 'BasePurchaseWebhookEvent' }),
)

export type BasePurchaseWebhookEvent = v.InferOutput<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = v.pipe(
  v.pipe(
    BasePurchaseWebhookEventSchema,
    v.description('Emitted when an application is underwritten and approved.'),
  ),
  v.metadata({ ref: 'ApplicationApprovedEvent' }),
)

export type ApplicationApprovedEvent = v.InferOutput<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = v.pipe(
  v.pipe(
    BasePurchaseWebhookEventSchema,
    v.description('Emitted when an application is underwritten and denied.'),
  ),
  v.metadata({ ref: 'ApplicationDeniedEvent' }),
)

export type ApplicationDeniedEvent = v.InferOutput<typeof ApplicationDeniedEventSchema>

export const BaseVehicleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vehicleType: v.pipe(
          v.string(),
          v.description('The type of vehicle.'),
          v.metadata({ examples: ['bicycle'] }),
        ),
        idealTerrain: v.pipe(
          v.string(),
          v.description('A road, river, air... Where does this vehicle thrive?'),
          v.metadata({ examples: ['roads'] }),
        ),
        powerSource: v.pipe(
          v.string(),
          v.description('How is the vehicle powered.'),
          v.metadata({ examples: ['pedaling'] }),
        ),
        topSpeed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The top speed in kilometers per hour rounded to the nearest integer.'),
          v.metadata({ examples: [83] }),
        ),
        range: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The 95th percentile range of a trip in kilometers.'),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    v.description(
      'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
    ),
  ),
  v.metadata({ ref: 'BaseVehicle' }),
)

export type BaseVehicle = v.InferOutput<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = v.pipe(
  v.intersect([
    BaseVehicleSchema,
    v.pipe(
      v.partial(
        v.object({
          chargeSpeed: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('In range kilometers per hour.'),
          ),
          chargeAmps: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amps recommended for charging.'),
          ),
          chargeVoltage: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Voltage recommended for charging.'),
          ),
        }),
      ),
      v.description('Electric Vehicle'),
    ),
  ]),
  v.metadata({ ref: 'ElectricVehicle' }),
)

export type ElectricVehicle = v.InferOutput<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = v.pipe(
  v.intersect([
    BaseVehicleSchema,
    v.partial(
      v.object({
        tankCapacity: v.pipe(v.number(), v.description('Capacity of the fuel tank in gallons.')),
        milesPerGallon: v.pipe(v.number(), v.description('Miles per gallon on the highway.')),
      }),
    ),
  ]),
  v.metadata({ ref: 'FueledVehicle' }),
)

export type FueledVehicle = v.InferOutput<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = v.pipe(
  v.intersect([
    BaseVehicleSchema,
    v.pipe(
      v.partial(
        v.object({
          handlebars: v.pipe(
            v.picklist(['flat', 'riser', 'bullhorn', 'drop', 'aero', 'cruiser']),
            v.description('Type of handlebars'),
          ),
        }),
      ),
      v.description('Pedaled Vehicle'),
    ),
  ]),
  v.metadata({ ref: 'PedaledVehicle' }),
)

export type PedaledVehicle = v.InferOutput<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
      ),
    },
  },
}
