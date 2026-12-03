import { t } from 'elysia'

export const OptionOneNoDiscSchema = t.Object(
  { discrim: t.String(), optionone: t.Optional(t.Number()) },
  { title: 'Schema title option one' },
)

export const OptionTwoNoDiscSchema = t.Object(
  { discrim: t.String(), optiontwo: t.Optional(t.String()) },
  { title: 'Schema title option two' },
)

export const OptionThreeNoDiscSchema = t.Object(
  { discrim: t.String(), optionthree: t.Optional(t.String()) },
  { title: 'Schema title option three' },
)

export const PetSchema = t.Object({ pet_type: t.String() })

export const DogSchema = t.Intersect(
  [
    PetSchema,
    t.Object({
      bark: t.Optional(t.Boolean()),
      breed: t.Optional(
        t.UnionEnum(['Dingo', 'Husky', 'Retriever', 'Shepherd'], { default: undefined }),
      ),
    }),
  ],
  { title: 'Woof' },
)

export const CatSchema = t.Intersect(
  [
    PetSchema,
    t.Object({
      hunts: t.Optional(t.Boolean()),
      age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ],
  { title: 'Meow' },
)

export const Object1Schema = t.Object(
  { a: t.Optional(t.String()), b: t.Optional(t.String()) },
  { title: 'First type of object' },
)

export const Object2Schema = t.Object(
  { c: t.Optional(t.String()), d: t.Optional(t.String()) },
  { title: 'Second type of object' },
)

export const String1Schema = t.String()

export const String2Schema = t.String()

export const PetNoDiscSchema = t.Object({ pet_type: t.String() })

export const DogNoDiscSchema = t.Intersect(
  [
    PetNoDiscSchema,
    t.Object({
      bark: t.Optional(t.Boolean()),
      breed: t.Optional(
        t.UnionEnum(['Dingo', 'Husky', 'Retriever', 'Shepherd'], { default: undefined }),
      ),
    }),
  ],
  { title: 'Woof' },
)

export const CatNoDiscSchema = t.Intersect(
  [
    PetNoDiscSchema,
    t.Object({
      hunts: t.Optional(t.Boolean()),
      age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ],
  { title: 'Meow' },
)

export const GcsImportSchema = t.Object({
  gcs_bucket: t.Optional(t.String()),
  gcs_prefix: t.Optional(t.String()),
})

export const S3ImportSchema = t.Object({
  s3_bucket: t.Optional(t.String()),
  s3_prefix: t.Optional(t.String()),
})

export const BaseWebhookEventSchema = t.Object({
  event_type: t.UnionEnum(['application_approved', 'application_denied'], {
    description: 'Type of the webhook event.',
    default: undefined,
  }),
  event_id: t.String({ description: 'ID of the event.' }),
})

export const BaseBuyerWebhookEventSchema = t.Intersect([
  BaseWebhookEventSchema,
  t.Object({ buyer_id: t.String({ description: 'ID of the buyer the event corresponds to.' }) }),
])

export const BasePurchaseWebhookEventSchema = t.Intersect([
  BaseBuyerWebhookEventSchema,
  t.Object({ order_id: t.Optional(t.String({ description: 'Provided Partner Order ID.' })) }),
])

export const ApplicationApprovedEventSchema = BasePurchaseWebhookEventSchema

export const ApplicationDeniedEventSchema = BasePurchaseWebhookEventSchema

export const BaseVehicleSchema = t.Object(
  {
    vehicleType: t.Optional(t.String({ example: 'bicycle', description: 'The type of vehicle.' })),
    idealTerrain: t.Optional(
      t.String({
        example: 'roads',
        description: 'A road, river, air... Where does this vehicle thrive?',
      }),
    ),
    powerSource: t.Optional(
      t.String({ example: 'pedaling', description: 'How is the vehicle powered.' }),
    ),
    topSpeed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 83,
        description: 'The top speed in kilometers per hour rounded to the nearest integer.',
      }),
    ),
    range: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The 95th percentile range of a trip in kilometers.',
      }),
    ),
  },
  {
    description:
      'Vehicle (from [Redocly example](https://redocly.com/docs/resources/discriminator#when-to-use-the-openapi-discriminator))',
  },
)

export const ElectricVehicleSchema = t.Intersect([
  BaseVehicleSchema,
  t.Object(
    {
      chargeSpeed: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'In range kilometers per hour.' }),
      ),
      chargeAmps: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Amps recommended for charging.' }),
      ),
      chargeVoltage: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Voltage recommended for charging.' }),
      ),
    },
    { description: 'Electric Vehicle' },
  ),
])

export const FueledVehicleSchema = t.Intersect([
  BaseVehicleSchema,
  t.Object(
    {
      tankCapacity: t.Optional(
        t.Number({ format: 'double', description: 'Capacity of the fuel tank in gallons.' }),
      ),
      milesPerGallon: t.Optional(
        t.Number({ format: 'double', description: 'Miles per gallon on the highway.' }),
      ),
    },
    { title: 'Gas-powered Vehicle' },
  ),
])

export const PedaledVehicleSchema = t.Intersect([
  BaseVehicleSchema,
  t.Object(
    {
      handlebars: t.Optional(
        t.UnionEnum(['flat', 'riser', 'bullhorn', 'drop', 'aero', 'cruiser'], {
          description: 'Type of handlebars',
          default: undefined,
        }),
      ),
    },
    { description: 'Pedaled Vehicle' },
  ),
])
