import { Type, type Static } from 'typebox'

export const OptionOneNoDiscSchema = Type.Object({
  discrim: Type.String(),
  optionone: Type.Optional(Type.Number()),
})

export type OptionOneNoDisc = Static<typeof OptionOneNoDiscSchema>

export const OptionTwoNoDiscSchema = Type.Object({
  discrim: Type.String(),
  optiontwo: Type.Optional(Type.String()),
})

export type OptionTwoNoDisc = Static<typeof OptionTwoNoDiscSchema>

export const OptionThreeNoDiscSchema = Type.Object({
  discrim: Type.String(),
  optionthree: Type.Optional(Type.String()),
})

export type OptionThreeNoDisc = Static<typeof OptionThreeNoDiscSchema>

export const PetSchema = Type.Object({ pet_type: Type.String() })

export type Pet = Static<typeof PetSchema>

export const DogSchema = Type.Intersect([
  PetSchema,
  Type.Object({
    bark: Type.Optional(Type.Boolean()),
    breed: Type.Optional(
      Type.Union([
        Type.Literal('Dingo'),
        Type.Literal('Husky'),
        Type.Literal('Retriever'),
        Type.Literal('Shepherd'),
      ]),
    ),
  }),
])

export type Dog = Static<typeof DogSchema>

export const CatSchema = Type.Intersect([
  PetSchema,
  Type.Object({ hunts: Type.Optional(Type.Boolean()), age: Type.Optional(Type.Integer()) }),
])

export type Cat = Static<typeof CatSchema>

export const Object1Schema = Type.Object({
  a: Type.Optional(Type.String()),
  b: Type.Optional(Type.String()),
})

export type Object1 = Static<typeof Object1Schema>

export const Object2Schema = Type.Object({
  c: Type.Optional(Type.String()),
  d: Type.Optional(Type.String()),
})

export type Object2 = Static<typeof Object2Schema>

export const String1Schema = Type.String()

export type String1 = Static<typeof String1Schema>

export const String2Schema = Type.String()

export type String2 = Static<typeof String2Schema>

export const PetNoDiscSchema = Type.Object({ pet_type: Type.String() })

export type PetNoDisc = Static<typeof PetNoDiscSchema>

export const DogNoDiscSchema = Type.Intersect([
  PetNoDiscSchema,
  Type.Object({
    bark: Type.Optional(Type.Boolean()),
    breed: Type.Optional(
      Type.Union([
        Type.Literal('Dingo'),
        Type.Literal('Husky'),
        Type.Literal('Retriever'),
        Type.Literal('Shepherd'),
      ]),
    ),
  }),
])

export type DogNoDisc = Static<typeof DogNoDiscSchema>

export const CatNoDiscSchema = Type.Intersect([
  PetNoDiscSchema,
  Type.Object({ hunts: Type.Optional(Type.Boolean()), age: Type.Optional(Type.Integer()) }),
])

export type CatNoDisc = Static<typeof CatNoDiscSchema>

export const GcsImportSchema = Type.Object({
  gcs_bucket: Type.Optional(Type.String()),
  gcs_prefix: Type.Optional(Type.String()),
})

export type GcsImport = Static<typeof GcsImportSchema>

export const S3ImportSchema = Type.Object({
  s3_bucket: Type.Optional(Type.String()),
  s3_prefix: Type.Optional(Type.String()),
})

export type S3Import = Static<typeof S3ImportSchema>

export const BaseWebhookEventSchema = Type.Object({
  event_type: Type.Union(
    [Type.Literal('application_approved'), Type.Literal('application_denied')],
    { description: 'Type of the webhook event.' },
  ),
  event_id: Type.String({ description: 'ID of the event.' }),
})

export type BaseWebhookEvent = Static<typeof BaseWebhookEventSchema>

export const BaseBuyerWebhookEventSchema = Type.Intersect([
  BaseWebhookEventSchema,
  Type.Object({
    buyer_id: Type.String({ description: 'ID of the buyer the event corresponds to.' }),
  }),
])

export type BaseBuyerWebhookEvent = Static<typeof BaseBuyerWebhookEventSchema>

export const BasePurchaseWebhookEventSchema = Type.Intersect([
  BaseBuyerWebhookEventSchema,
  Type.Object({
    order_id: Type.Optional(Type.String({ description: 'Provided Partner Order ID.' })),
  }),
])

export type BasePurchaseWebhookEvent = Static<typeof BasePurchaseWebhookEventSchema>

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema

export type ApplicationApprovedEvent = Static<typeof ApplicationApprovedEventSchema>

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema

export type ApplicationDeniedEvent = Static<typeof ApplicationDeniedEventSchema>

export const BaseVehicleSchema = Type.Object(
  {
    vehicleType: Type.Optional(
      Type.String({ description: 'The type of vehicle.', examples: ['bicycle'] }),
    ),
    idealTerrain: Type.Optional(
      Type.String({
        description: 'A road, river, air... Where does this vehicle thrive?',
        examples: ['roads'],
      }),
    ),
    powerSource: Type.Optional(
      Type.String({ description: 'How is the vehicle powered.', examples: ['pedaling'] }),
    ),
    topSpeed: Type.Optional(
      Type.Integer({
        description: 'The top speed in kilometers per hour rounded to the nearest integer.',
        examples: [83],
      }),
    ),
    range: Type.Optional(
      Type.Integer({
        description: 'The 95th percentile range of a trip in kilometers.',
        examples: [100],
      }),
    ),
  },
  {
    description:
      'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
  },
)

export type BaseVehicle = Static<typeof BaseVehicleSchema>

export const ElectricVehicleSchema = Type.Intersect([
  BaseVehicleSchema,
  Type.Object(
    {
      chargeSpeed: Type.Optional(Type.Integer({ description: 'In range kilometers per hour.' })),
      chargeAmps: Type.Optional(Type.Integer({ description: 'Amps recommended for charging.' })),
      chargeVoltage: Type.Optional(
        Type.Integer({ description: 'Voltage recommended for charging.' }),
      ),
    },
    { description: 'Electric Vehicle' },
  ),
])

export type ElectricVehicle = Static<typeof ElectricVehicleSchema>

export const FueledVehicleSchema = Type.Intersect([
  BaseVehicleSchema,
  Type.Object({
    tankCapacity: Type.Optional(
      Type.Number({ description: 'Capacity of the fuel tank in gallons.' }),
    ),
    milesPerGallon: Type.Optional(Type.Number({ description: 'Miles per gallon on the highway.' })),
  }),
])

export type FueledVehicle = Static<typeof FueledVehicleSchema>

export const PedaledVehicleSchema = Type.Intersect([
  BaseVehicleSchema,
  Type.Object(
    {
      handlebars: Type.Optional(
        Type.Union(
          [
            Type.Literal('flat'),
            Type.Literal('riser'),
            Type.Literal('bullhorn'),
            Type.Literal('drop'),
            Type.Literal('aero'),
            Type.Literal('cruiser'),
          ],
          { description: 'Type of handlebars' },
        ),
      ),
    },
    { description: 'Pedaled Vehicle' },
  ),
])

export type PedaledVehicle = Static<typeof PedaledVehicleSchema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Type.Object(
        { config: Type.Optional(Type.Union([String1Schema, String2Schema])) },
        { additionalProperties: false },
      ),
    },
  },
}
