import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OptionOneNoDiscSchema = v.object({
  discrim: v.string(),
  optionone: v.optional(v.number()),
})

export type OptionOneNoDisc = v.InferOutput<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = v.object({
  discrim: v.string(),
  optiontwo: v.optional(v.string()),
})

export type OptionTwoNoDisc = v.InferOutput<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = v.object({
  discrim: v.string(),
  optionthree: v.optional(v.string()),
})

export type OptionThreeNoDisc = v.InferOutput<typeof OptionThreeNoDiscSchema>

export const PetSchema = v.object({ pet_type: v.string() })

export type Pet = v.InferOutput<typeof PetSchema>

export const DogSchema = v.intersect([
  PetSchema,
  v.partial(
    v.object({ bark: v.boolean(), breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']) }),
  ),
])

export type Dog = v.InferOutput<typeof DogSchema>

export const CatSchema = v.intersect([
  PetSchema,
  v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
])

export type Cat = v.InferOutput<typeof CatSchema>

export const Object1Schema = v.partial(v.object({ a: v.string(), b: v.string() }))

export type Object1 = v.InferOutput<typeof Object1Schema>

export const Object2Schema = v.partial(v.object({ c: v.string(), d: v.string() }))

export type Object2 = v.InferOutput<typeof Object2Schema>

export const String1Schema = v.string()

export type String1 = v.InferOutput<typeof String1Schema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const PetNoDiscSchema = v.object({ pet_type: v.string() })

export type PetNoDisc = v.InferOutput<typeof PetNoDiscSchema>

export const DogNoDiscSchema = v.intersect([
  PetNoDiscSchema,
  v.partial(
    v.object({ bark: v.boolean(), breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']) }),
  ),
])

export type DogNoDisc = v.InferOutput<typeof DogNoDiscSchema>

export const CatNoDiscSchema = v.intersect([
  PetNoDiscSchema,
  v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
])

export type CatNoDisc = v.InferOutput<typeof CatNoDiscSchema>

export const GcsImportSchema = v.partial(
  v.object({ gcs_bucket: v.string(), gcs_prefix: v.string() }),
)

export type GcsImport = v.InferOutput<typeof GcsImportSchema>

export const S3ImportSchema = v.partial(v.object({ s3_bucket: v.string(), s3_prefix: v.string() }))

export type S3Import = v.InferOutput<typeof S3ImportSchema>

export const BaseWebhookEventSchema = v.object({
  event_type: v.pipe(
    v.picklist(['application_approved', 'application_denied']),
    v.description('Type of the webhook event.'),
  ),
  event_id: v.pipe(v.string(), v.description('ID of the event.')),
})

export type BaseWebhookEvent = v.InferOutput<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = v.intersect([
  BaseWebhookEventSchema,
  v.object({
    buyer_id: v.pipe(v.string(), v.description('ID of the buyer the event corresponds to.')),
  }),
])

export type BaseBuyerWebhookEvent = v.InferOutput<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = v.intersect([
  BaseBuyerWebhookEventSchema,
  v.partial(
    v.object({ order_id: v.pipe(v.string(), v.description('Provided Partner Order ID.')) }),
  ),
])

export type BasePurchaseWebhookEvent = v.InferOutput<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = v.pipe(
  BasePurchaseWebhookEventSchema,
  v.description('Emitted when an application is underwritten and approved.'),
)

export type ApplicationApprovedEvent = v.InferOutput<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = v.pipe(
  BasePurchaseWebhookEventSchema,
  v.description('Emitted when an application is underwritten and denied.'),
)

export type ApplicationDeniedEvent = v.InferOutput<typeof ApplicationDeniedEventSchema>

export const BaseVehicleSchema = v.pipe(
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
)

export type BaseVehicle = v.InferOutput<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = v.intersect([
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
])

export type ElectricVehicle = v.InferOutput<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = v.intersect([
  BaseVehicleSchema,
  v.partial(
    v.object({
      tankCapacity: v.pipe(v.number(), v.description('Capacity of the fuel tank in gallons.')),
      milesPerGallon: v.pipe(v.number(), v.description('Miles per gallon on the highway.')),
    }),
  ),
])

export type FueledVehicle = v.InferOutput<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = v.intersect([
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
])

export type PedaledVehicle = v.InferOutput<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
    },
  },
}

export const patchDiscriminatorWithMappingHandler = defineHandler({
  json: v.union([
    v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
    v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
  ]),
})

export const patchDiscriminatorWithNoMappingHandler = defineHandler({
  json: v.union([
    v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
    v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
  ]),
})

export const patchEmbeddedDiscriminatorHandler = defineHandler({
  json: v.union([CatSchema, DogSchema]),
})

export const patchOneofAllofTopLevelDiscHandler = defineHandler({
  json: v.union([
    v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
    v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
  ]),
})

export const patchNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
    }),
  ),
})

export const patchMappingWithDuplicateSchemasHandler = defineHandler({
  json: v.union([
    v.intersect([
      OptionOneNoDiscSchema,
      v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
    ]),
    v.intersect([OptionTwoNoDiscSchema, v.object({ discrimValue: v.picklist(['twoA', 'twoB']) })]),
    v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
  ]),
})

export const patchMappingOfSchemaNamesHandler = defineHandler({
  json: v.union([
    v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
    v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
  ]),
})

export const patchImproperDiscriminatorPlacementHandler = defineHandler({
  json: v.partial(
    v.object({
      connector_type: v.picklist(['s3Import', 'gcsImport']),
      connector_properties: v.union([
        v.intersect([GcsImportSchema, v.object({ connector_type: v.literal('gcsImport') })]),
        v.intersect([S3ImportSchema, v.object({ connector_type: v.literal('s3Import') })]),
      ]),
    }),
  ),
})

export const patchRedoclyFlavoredDiscriminatorHandler = defineHandler({
  json: v.object({
    vehicle: v.optional(BaseVehicleSchema),
    some_other_property: v.pipe(
      v.optional(v.string(), 'default-value'),
      v.description('Some other property that should render alongside the discriminated property'),
    ),
  }),
})

export const postPotentiallyUndefinedFormDataHandler = defineHandler({
  json: v.union([
    v.intersect([
      ApplicationApprovedEventSchema,
      v.object({ event_type: v.literal('application_approved') }),
    ]),
    v.intersect([
      ApplicationDeniedEventSchema,
      v.object({ event_type: v.literal('application_denied') }),
    ]),
  ]),
})
