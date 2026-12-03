import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OptionOneNoDiscSchema = z
  .object({ discrim: z.string(), optionone: z.number().exactOptional() })
  .meta({ ref: 'OptionOneNoDisc' })

export type OptionOneNoDisc = z.infer<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = z
  .object({ discrim: z.string(), optiontwo: z.string().exactOptional() })
  .meta({ ref: 'OptionTwoNoDisc' })

export type OptionTwoNoDisc = z.infer<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = z
  .object({ discrim: z.string(), optionthree: z.string().exactOptional() })
  .meta({ ref: 'OptionThreeNoDisc' })

export type OptionThreeNoDisc = z.infer<typeof OptionThreeNoDiscSchema>

export const PetSchema = z.object({ pet_type: z.string() }).meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>

export const DogSchema = z
  .intersection(
    PetSchema,
    z.object({
      bark: z.boolean().exactOptional(),
      breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
    }),
  )
  .meta({ ref: 'Dog' })

export type Dog = z.infer<typeof DogSchema>

export const CatSchema = z
  .intersection(
    PetSchema,
    z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
  )
  .meta({ ref: 'Cat' })

export type Cat = z.infer<typeof CatSchema>

export const Object1Schema = z
  .object({ a: z.string().exactOptional(), b: z.string().exactOptional() })
  .meta({ ref: 'object1' })

export type Object1 = z.infer<typeof Object1Schema>

export const Object2Schema = z
  .object({ c: z.string().exactOptional(), d: z.string().exactOptional() })
  .meta({ ref: 'object2' })

export type Object2 = z.infer<typeof Object2Schema>

export const String1Schema = z.string().meta({ ref: 'string1' })

export type String1 = z.infer<typeof String1Schema>

export const String2Schema = z.string().meta({ ref: 'string2' })

export type String2 = z.infer<typeof String2Schema>

export const PetNoDiscSchema = z.object({ pet_type: z.string() }).meta({ ref: 'PetNoDisc' })

export type PetNoDisc = z.infer<typeof PetNoDiscSchema>

export const DogNoDiscSchema = z
  .intersection(
    PetNoDiscSchema,
    z.object({
      bark: z.boolean().exactOptional(),
      breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
    }),
  )
  .meta({ ref: 'DogNoDisc' })

export type DogNoDisc = z.infer<typeof DogNoDiscSchema>

export const CatNoDiscSchema = z
  .intersection(
    PetNoDiscSchema,
    z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
  )
  .meta({ ref: 'CatNoDisc' })

export type CatNoDisc = z.infer<typeof CatNoDiscSchema>

export const GcsImportSchema = z
  .object({ gcs_bucket: z.string().exactOptional(), gcs_prefix: z.string().exactOptional() })
  .meta({ ref: 'gcsImport' })

export type GcsImport = z.infer<typeof GcsImportSchema>

export const S3ImportSchema = z
  .object({ s3_bucket: z.string().exactOptional(), s3_prefix: z.string().exactOptional() })
  .meta({ ref: 's3Import' })

export type S3Import = z.infer<typeof S3ImportSchema>

export const BaseWebhookEventSchema = z
  .object({
    event_type: z
      .enum(['application_approved', 'application_denied'])
      .meta({ description: 'Type of the webhook event.' }),
    event_id: z.string().meta({ description: 'ID of the event.' }),
  })
  .meta({ ref: 'BaseWebhookEvent' })

export type BaseWebhookEvent = z.infer<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = z
  .intersection(
    BaseWebhookEventSchema,
    z.object({
      buyer_id: z.string().meta({ description: 'ID of the buyer the event corresponds to.' }),
    }),
  )
  .meta({ ref: 'BaseBuyerWebhookEvent' })

export type BaseBuyerWebhookEvent = z.infer<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = z
  .intersection(
    BaseBuyerWebhookEventSchema,
    z.object({
      order_id: z.string().meta({ description: 'Provided Partner Order ID.' }).exactOptional(),
    }),
  )
  .meta({ ref: 'BasePurchaseWebhookEvent' })

export type BasePurchaseWebhookEvent = z.infer<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema.meta({
  description: 'Emitted when an application is underwritten and approved.',
}).meta({ ref: 'ApplicationApprovedEvent' })

export type ApplicationApprovedEvent = z.infer<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema.meta({
  description: 'Emitted when an application is underwritten and denied.',
}).meta({ ref: 'ApplicationDeniedEvent' })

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
  .meta({ ref: 'BaseVehicle' })

export type BaseVehicle = z.infer<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = z
  .intersection(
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
  .meta({ ref: 'ElectricVehicle' })

export type ElectricVehicle = z.infer<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = z
  .intersection(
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
  .meta({ ref: 'FueledVehicle' })

export type FueledVehicle = z.infer<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = z
  .intersection(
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
  .meta({ ref: 'PedaledVehicle' })

export type PedaledVehicle = z.infer<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
      ),
    },
  },
}
