import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OptionOneNoDiscSchema = type({ discrim: 'string', 'optionone?': 'number' })

export type OptionOneNoDisc = typeof OptionOneNoDiscSchema.infer

export const OptionTwoNoDiscSchema = type({ discrim: 'string', 'optiontwo?': 'string' })

export type OptionTwoNoDisc = typeof OptionTwoNoDiscSchema.infer

export const OptionThreeNoDiscSchema = type({ discrim: 'string', 'optionthree?': 'string' })

export type OptionThreeNoDisc = typeof OptionThreeNoDiscSchema.infer

export const PetSchema = type({ pet_type: 'string' })

export type Pet = typeof PetSchema.infer

export const DogSchema = type(PetSchema).and(
  type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }),
)

export type Dog = typeof DogSchema.infer

export const CatSchema = type(PetSchema).and(
  type({ 'hunts?': 'boolean', 'age?': 'number.integer' }),
)

export type Cat = typeof CatSchema.infer

export const Object1Schema = type({ 'a?': 'string', 'b?': 'string' })

export type Object1 = typeof Object1Schema.infer

export const Object2Schema = type({ 'c?': 'string', 'd?': 'string' })

export type Object2 = typeof Object2Schema.infer

export const String1Schema = type('string')

export type String1 = typeof String1Schema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const PetNoDiscSchema = type({ pet_type: 'string' })

export type PetNoDisc = typeof PetNoDiscSchema.infer

export const DogNoDiscSchema = type(PetNoDiscSchema).and(
  type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }),
)

export type DogNoDisc = typeof DogNoDiscSchema.infer

export const CatNoDiscSchema = type(PetNoDiscSchema).and(
  type({ 'hunts?': 'boolean', 'age?': 'number.integer' }),
)

export type CatNoDisc = typeof CatNoDiscSchema.infer

export const GcsImportSchema = type({ 'gcs_bucket?': 'string', 'gcs_prefix?': 'string' })

export type GcsImport = typeof GcsImportSchema.infer

export const S3ImportSchema = type({ 's3_bucket?': 'string', 's3_prefix?': 'string' })

export type S3Import = typeof S3ImportSchema.infer

export const BaseWebhookEventSchema = type({
  event_type: type("'application_approved' | 'application_denied'").describe(
    'Type of the webhook event.',
  ),
  event_id: type('string').describe('ID of the event.'),
})

export type BaseWebhookEvent = typeof BaseWebhookEventSchema.infer

export const BaseBuyerWebhookEventSchema = type(BaseWebhookEventSchema).and(
  type({ buyer_id: type('string').describe('ID of the buyer the event corresponds to.') }),
)

export type BaseBuyerWebhookEvent = typeof BaseBuyerWebhookEventSchema.infer

export const BasePurchaseWebhookEventSchema = type(BaseBuyerWebhookEventSchema).and(
  type({ 'order_id?': type('string').describe('Provided Partner Order ID.') }),
)

export type BasePurchaseWebhookEvent = typeof BasePurchaseWebhookEventSchema.infer

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema.describe(
  'Emitted when an application is underwritten and approved.',
)

export type ApplicationApprovedEvent = typeof ApplicationApprovedEventSchema.infer

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema.describe(
  'Emitted when an application is underwritten and denied.',
)

export type ApplicationDeniedEvent = typeof ApplicationDeniedEventSchema.infer

export const BaseVehicleSchema = type({
  'vehicleType?': type('string').describe('The type of vehicle.'),
  'idealTerrain?': type('string').describe('A road, river, air... Where does this vehicle thrive?'),
  'powerSource?': type('string').describe('How is the vehicle powered.'),
  'topSpeed?': type('number.integer').describe(
    'The top speed in kilometers per hour rounded to the nearest integer.',
  ),
  'range?': type('number.integer').describe('The 95th percentile range of a trip in kilometers.'),
}).describe(
  'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
)

export type BaseVehicle = typeof BaseVehicleSchema.infer

export const ElectricVehicleSchema = type(BaseVehicleSchema).and(
  type({
    'chargeSpeed?': type('number.integer').describe('In range kilometers per hour.'),
    'chargeAmps?': type('number.integer').describe('Amps recommended for charging.'),
    'chargeVoltage?': type('number.integer').describe('Voltage recommended for charging.'),
  }).describe('Electric Vehicle'),
)

export type ElectricVehicle = typeof ElectricVehicleSchema.infer

export const FueledVehicleSchema = type(BaseVehicleSchema).and(
  type({
    'tankCapacity?': type('number').describe('Capacity of the fuel tank in gallons.'),
    'milesPerGallon?': type('number').describe('Miles per gallon on the highway.'),
  }),
)

export type FueledVehicle = typeof FueledVehicleSchema.infer

export const PedaledVehicleSchema = type(BaseVehicleSchema).and(
  type({
    'handlebars?': type("'flat' | 'riser' | 'bullhorn' | 'drop' | 'aero' | 'cruiser'").describe(
      'Type of handlebars',
    ),
  }).describe('Pedaled Vehicle'),
)

export type PedaledVehicle = typeof PedaledVehicleSchema.infer

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' }),
    },
  },
}

export const patchDiscriminatorWithMappingHandler = defineHandler({
  json: {
    '~standard': type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
    )['~standard'],
  },
})

export const patchDiscriminatorWithNoMappingHandler = defineHandler({
  json: {
    '~standard': type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    )['~standard'],
  },
})

export const patchEmbeddedDiscriminatorHandler = defineHandler({
  json: { '~standard': type(CatSchema).or(DogSchema)['~standard'] },
})

export const patchOneofAllofTopLevelDiscHandler = defineHandler({
  json: {
    '~standard': type(type(CatNoDiscSchema).and({ pet_type: "'CatNoDisc'" })).or(
      type(DogNoDiscSchema).and({ pet_type: "'DogNoDisc'" }),
    )['~standard'],
  },
})

export const patchNestedOneOfObjectWithNestedOneOfHandler = defineHandler({
  json: {
    '~standard': type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
      '+': 'reject',
    })['~standard'],
  },
})

export const patchMappingWithDuplicateSchemasHandler = defineHandler({
  json: {
    '~standard': type(
      type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
      ),
    ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" }))['~standard'],
  },
})

export const patchMappingOfSchemaNamesHandler = defineHandler({
  json: {
    '~standard': type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    )['~standard'],
  },
})

export const patchImproperDiscriminatorPlacementHandler = defineHandler({
  json: {
    '~standard': type({
      'connector_type?': "'s3Import' | 'gcsImport'",
      'connector_properties?': type(
        type(GcsImportSchema).and({ connector_type: "'gcsImport'" }),
      ).or(type(S3ImportSchema).and({ connector_type: "'s3Import'" })),
    })['~standard'],
  },
})

export const patchRedoclyFlavoredDiscriminatorHandler = defineHandler({
  json: {
    '~standard': type({
      'vehicle?': BaseVehicleSchema,
      'some_other_property?': type('string').describe(
        'Some other property that should render alongside the discriminated property',
      ),
    })['~standard'],
  },
})

export const postPotentiallyUndefinedFormDataHandler = defineHandler({
  json: {
    '~standard': type(
      type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" }),
    ).or(type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }))[
      '~standard'
    ],
  },
})
