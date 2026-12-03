import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OptionOneNoDiscSchema = z.object({
  discrim: z.string(),
  optionone: z.number().exactOptional(),
})

export type OptionOneNoDisc = z.infer<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = z.object({
  discrim: z.string(),
  optiontwo: z.string().exactOptional(),
})

export type OptionTwoNoDisc = z.infer<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = z.object({
  discrim: z.string(),
  optionthree: z.string().exactOptional(),
})

export type OptionThreeNoDisc = z.infer<typeof OptionThreeNoDiscSchema>

export const PetSchema = z.object({ pet_type: z.string() })

export type Pet = z.infer<typeof PetSchema>

export const DogSchema = z.intersection(
  PetSchema,
  z.object({
    bark: z.boolean().exactOptional(),
    breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
  }),
)

export type Dog = z.infer<typeof DogSchema>

export const CatSchema = z.intersection(
  PetSchema,
  z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
)

export type Cat = z.infer<typeof CatSchema>

export const Object1Schema = z.object({
  a: z.string().exactOptional(),
  b: z.string().exactOptional(),
})

export type Object1 = z.infer<typeof Object1Schema>

export const Object2Schema = z.object({
  c: z.string().exactOptional(),
  d: z.string().exactOptional(),
})

export type Object2 = z.infer<typeof Object2Schema>

export const String1Schema = z.string()

export type String1 = z.infer<typeof String1Schema>

export const String2Schema = z.string()

export type String2 = z.infer<typeof String2Schema>

export const PetNoDiscSchema = z.object({ pet_type: z.string() })

export type PetNoDisc = z.infer<typeof PetNoDiscSchema>

export const DogNoDiscSchema = z.intersection(
  PetNoDiscSchema,
  z.object({
    bark: z.boolean().exactOptional(),
    breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
  }),
)

export type DogNoDisc = z.infer<typeof DogNoDiscSchema>

export const CatNoDiscSchema = z.intersection(
  PetNoDiscSchema,
  z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
)

export type CatNoDisc = z.infer<typeof CatNoDiscSchema>

export const GcsImportSchema = z.object({
  gcs_bucket: z.string().exactOptional(),
  gcs_prefix: z.string().exactOptional(),
})

export type GcsImport = z.infer<typeof GcsImportSchema>

export const S3ImportSchema = z.object({
  s3_bucket: z.string().exactOptional(),
  s3_prefix: z.string().exactOptional(),
})

export type S3Import = z.infer<typeof S3ImportSchema>

export const BaseWebhookEventSchema = z.object({
  event_type: z
    .enum(['application_approved', 'application_denied'])
    .meta({ description: 'Type of the webhook event.' }),
  event_id: z.string().meta({ description: 'ID of the event.' }),
})

export type BaseWebhookEvent = z.infer<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = z.intersection(
  BaseWebhookEventSchema,
  z.object({
    buyer_id: z.string().meta({ description: 'ID of the buyer the event corresponds to.' }),
  }),
)

export type BaseBuyerWebhookEvent = z.infer<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = z.intersection(
  BaseBuyerWebhookEventSchema,
  z.object({
    order_id: z.string().meta({ description: 'Provided Partner Order ID.' }).exactOptional(),
  }),
)

export type BasePurchaseWebhookEvent = z.infer<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema.meta({
  description: 'Emitted when an application is underwritten and approved.',
})

export type ApplicationApprovedEvent = z.infer<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema.meta({
  description: 'Emitted when an application is underwritten and denied.',
})

export type ApplicationDeniedEvent = z.infer<typeof ApplicationDeniedEventSchema>

export const BaseVehicleSchema = z
  .object({
    vehicleType: z
      .string()
      .meta({ description: 'The type of vehicle.', examples: ['bicycle'] })
      .exactOptional(),
    idealTerrain: z
      .string()
      .meta({
        description: 'A road, river, air... Where does this vehicle thrive?',
        examples: ['roads'],
      })
      .exactOptional(),
    powerSource: z
      .string()
      .meta({ description: 'How is the vehicle powered.', examples: ['pedaling'] })
      .exactOptional(),
    topSpeed: z
      .int()
      .meta({
        description: 'The top speed in kilometers per hour rounded to the nearest integer.',
        examples: [83],
      })
      .exactOptional(),
    range: z
      .int()
      .meta({ description: 'The 95th percentile range of a trip in kilometers.', examples: [100] })
      .exactOptional(),
  })
  .meta({
    description:
      'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
  })

export type BaseVehicle = z.infer<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = z.intersection(
  BaseVehicleSchema,
  z
    .object({
      chargeSpeed: z.int().meta({ description: 'In range kilometers per hour.' }).exactOptional(),
      chargeAmps: z.int().meta({ description: 'Amps recommended for charging.' }).exactOptional(),
      chargeVoltage: z
        .int()
        .meta({ description: 'Voltage recommended for charging.' })
        .exactOptional(),
    })
    .meta({ description: 'Electric Vehicle' }),
)

export type ElectricVehicle = z.infer<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = z.intersection(
  BaseVehicleSchema,
  z.object({
    tankCapacity: z
      .number()
      .meta({ description: 'Capacity of the fuel tank in gallons.' })
      .exactOptional(),
    milesPerGallon: z
      .number()
      .meta({ description: 'Miles per gallon on the highway.' })
      .exactOptional(),
  }),
)

export type FueledVehicle = z.infer<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = z.intersection(
  BaseVehicleSchema,
  z
    .object({
      handlebars: z
        .enum(['flat', 'riser', 'bullhorn', 'drop', 'aero', 'cruiser'])
        .meta({ description: 'Type of handlebars' })
        .exactOptional(),
    })
    .meta({ description: 'Pedaled Vehicle' }),
)

export type PedaledVehicle = z.infer<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
    },
  },
}

export const patchDiscriminatorWithMappingHandler = defineHandler({
  json: z.xor([
    z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
    z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
  ]),
})

export const patchDiscriminatorWithNoMappingHandler = defineHandler({
  json: z.xor([
    z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
    z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
  ]),
})

export const patchEmbeddedDiscriminatorHandler = defineHandler({
  json: z.xor([CatSchema, DogSchema]),
})

export const patchOneofAllofTopLevelDiscHandler = defineHandler({
  json: z.xor([
    z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
    z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
  ]),
})

export const patchNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: z.strictObject({
    config: z.xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])]).exactOptional(),
  }),
})

export const patchMappingWithDuplicateSchemasHandler = defineHandler({
  json: z.xor([
    z.intersection(
      OptionOneNoDiscSchema,
      z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
    ),
    z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
    z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
  ]),
})

export const patchMappingOfSchemaNamesHandler = defineHandler({
  json: z.xor([
    z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
    z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
  ]),
})

export const patchImproperDiscriminatorPlacementHandler = defineHandler({
  json: z.object({
    connector_type: z.enum(['s3Import', 'gcsImport']).exactOptional(),
    connector_properties: z
      .xor([
        z.intersection(GcsImportSchema, z.object({ connector_type: z.literal('gcsImport') })),
        z.intersection(S3ImportSchema, z.object({ connector_type: z.literal('s3Import') })),
      ])
      .exactOptional(),
  }),
})

export const patchRedoclyFlavoredDiscriminatorHandler = defineHandler({
  json: z.object({
    vehicle: BaseVehicleSchema.exactOptional(),
    some_other_property: z
      .string()
      .default('default-value')
      .meta({
        description: 'Some other property that should render alongside the discriminated property',
      })
      .exactOptional(),
  }),
})

export const postPotentiallyUndefinedFormDataHandler = defineHandler({
  json: z.xor([
    z.intersection(
      ApplicationApprovedEventSchema,
      z.object({ event_type: z.literal('application_approved') }),
    ),
    z.intersection(
      ApplicationDeniedEventSchema,
      z.object({ event_type: z.literal('application_denied') }),
    ),
  ]),
})
