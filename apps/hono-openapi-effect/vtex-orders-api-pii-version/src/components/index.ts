import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({
  addressId: Schema.String.annotate({ description: 'Address ID.' }),
  addressType: Schema.String.annotate({ description: 'Address type.' }),
  city: Schema.String.annotate({ description: 'Address city.' }),
  complement: Schema.String.annotate({ description: 'Address complement.' }),
  country: Schema.String.annotate({ description: 'Address country.' }),
  geoCoordinates: Schema.Array(Schema.String).annotate({ description: 'Geolocation coordinates.' }),
  neighborhood: Schema.String.annotate({ description: 'Address neighborhood.' }),
  number: Schema.String.annotate({ description: 'Address number.' }),
  postalCode: Schema.String.annotate({ description: 'Address postal code.' }),
  receiverName: Schema.String.annotate({ description: 'Address receiver name.' }),
  reference: Schema.NullOr(Schema.String).annotate({ description: 'Address reference.' }),
  state: Schema.String.annotate({ description: 'Address state.' }),
  street: Schema.String.annotate({ description: 'Address street.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        addressId: '-1425945657910',
        addressType: 'residential',
        city: 'Rio de Janeiro',
        complement: '3',
        country: 'BRA',
        geoCoordinates: [],
        neighborhood: 'Botafogo',
        number: '300',
        postalCode: '22250-040',
        receiverName: 'Rodrigo Cunha',
        reference: null,
        state: 'RJ',
        street: 'Praia de Botafogo',
      },
    ],
  })
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const BRLSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 84,
        Facets: null,
        Max: 21526180,
        Mean: 262672.75,
        Min: 1160,
        Missing: 0,
        StdDev: 2348087.3869179883,
        Sum: 22064511,
        SumOfSquares: 463417439039853,
      },
    ],
  })
  .annotate({ identifier: 'BRL' })

export type BRL = Schema.Schema.Type<typeof BRLSchema>

export const BRL1Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 84,
        Facets: null,
        Max: 89,
        Mean: 2.2261904761904763,
        Min: 1,
        Missing: 0,
        StdDev: 9.660940100525016,
        Sum: 187,
        SumOfSquares: 8163,
      },
    ],
  })
  .annotate({ identifier: 'BRL1' })

export type BRL1 = Schema.Schema.Type<typeof BRL1Schema>

export const ItemsRemovedSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Id of removed item.' }),
  name: Schema.String.annotate({ description: 'Name of removed item.' }),
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Removed items price in cents.',
  }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Quantity of items removed.',
  }),
  unitMultiplier: Schema.NullOr(Schema.String).annotate({
    description: 'Removed item unit multiplier.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
    ],
  })
  .annotate({ identifier: 'ItemsRemoved' })

export type ItemsRemoved = Schema.Schema.Type<typeof ItemsRemovedSchema>

export const ReceiptSchema = Schema.Struct({
  date: Schema.String.annotate({ description: 'Date.' }),
  orderId: Schema.String.annotate({ description: 'Order ID.' }),
  receipt: Schema.String.annotate({ description: 'Receipt.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        date: '2019-02-06T20:46:04.4003606+00:00',
        orderId: 'v5195004lux-01',
        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
      },
    ],
  })
  .annotate({ identifier: 'Receipt' })

export type Receipt = Schema.Schema.Type<typeof ReceiptSchema>

export const ChangesDatumSchema = Schema.Struct({
  discountValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Discount value in cents.',
  }),
  incrementValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order value increment in cents.',
  }),
  itemsAdded: Schema.Array(Schema.String).annotate({
    description: 'Array with information on items added to the order.',
  }),
  itemsRemoved: Schema.Array(ItemsRemovedSchema).annotate({
    description: 'Array with information on items removed from the order.',
  }),
  reason: Schema.String.annotate({ description: 'Change reason.' }),
  receipt: ReceiptSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        discountValue: 3290,
        incrementValue: 0,
        itemsAdded: [],
        itemsRemoved: [
          { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
        ],
        reason: 'Blah',
        receipt: {
          date: '2019-02-06T20:46:04.4003606+00:00',
          orderId: 'v5195004lux-01',
          receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
        },
      },
    ],
  })
  .annotate({ identifier: 'ChangesDatum' })

export type ChangesDatum = Schema.Schema.Type<typeof ChangesDatumSchema>

export const ChangesAttachmentSchema = Schema.Struct({
  changesData: Schema.Array(ChangesDatumSchema).annotate({
    description: 'Array with data on order changes.',
  }),
  id: Schema.String.annotate({ description: 'Change ID.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        changesData: [
          {
            discountValue: 3290,
            incrementValue: 0,
            itemsAdded: [],
            itemsRemoved: [
              {
                id: '1234568358',
                name: 'Bay Max L',
                price: 3290,
                quantity: 1,
                unitMultiplier: null,
              },
            ],
            reason: 'Blah',
            receipt: {
              date: '2019-02-06T20:46:04.4003606+00:00',
              orderId: 'v5195004lux-01',
              receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
            },
          },
        ],
        id: 'changeAttachment',
      },
    ],
  })
  .annotate({ identifier: 'ChangesAttachment' })

export type ChangesAttachment = Schema.Schema.Type<typeof ChangesAttachmentSchema>

export const ClientProfileDataSchema = Schema.Struct({
  corporateDocument: Schema.NullOr(Schema.String).annotate({
    description: 'Company document, in case client is corporate.',
  }),
  corporateName: Schema.NullOr(Schema.String).annotate({
    description: 'Company name, in case client is corporate.',
  }),
  corporatePhone: Schema.NullOr(Schema.String).annotate({
    description: 'Company telephone number, in case client is corporate.',
  }),
  customerClass: Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
  document: Schema.String.annotate({ description: 'Client document.' }),
  documentType: Schema.String.annotate({ description: 'Client document type.' }),
  email: Schema.String.annotate({ description: 'Client email address.' }),
  firstName: Schema.String.annotate({ description: 'Client first name.' }),
  id: Schema.String.annotate({ description: 'Client ID.' }),
  isCorporate: Schema.Boolean.annotate({ description: 'Indicates whether client is corporate.' }),
  lastName: Schema.String.annotate({ description: 'Client last name.' }),
  phone: Schema.String.annotate({ description: 'Client telephone number.' }),
  stateInscription: Schema.NullOr(Schema.String).annotate({
    description: 'Company state inscription, in case client is corporate.',
  }),
  tradeName: Schema.NullOr(Schema.String).annotate({
    description: 'Company trade name, in case client is corporate.',
  }),
  userProfileId: Schema.String.annotate({ description: 'User profile ID.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        corporateDocument: null,
        corporateName: null,
        corporatePhone: null,
        customerClass: null,
        document: '11047867702',
        documentType: 'cpf',
        email: 'rodrigo.cunha@vtex.com.br',
        firstName: 'Rodrigo',
        id: 'clientProfileData',
        isCorporate: false,
        lastName: 'VTEX',
        phone: '+5521972321094',
        stateInscription: null,
        tradeName: null,
        userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
      },
    ],
  })
  .annotate({ identifier: 'ClientProfileData' })

export type ClientProfileData = Schema.Schema.Type<typeof ClientProfileDataSchema>

export const CurrencyCodeSchema = Schema.Struct({ BRL: BRLSchema })
  .annotate({
    jsonSchemaExamples: [
      {
        BRL: {
          Count: 84,
          Facets: null,
          Max: 21526180,
          Mean: 262672.75,
          Min: 1160,
          Missing: 0,
          StdDev: 2348087.3869179883,
          Sum: 22064511,
          SumOfSquares: 463417439039853,
        },
      },
    ],
  })
  .annotate({ identifier: 'CurrencyCode' })

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const CurrencyCode1Schema = Schema.Struct({ BRL: BRL1Schema })
  .annotate({
    jsonSchemaExamples: [
      {
        BRL: {
          Count: 84,
          Facets: null,
          Max: 89,
          Mean: 2.2261904761904763,
          Min: 1,
          Missing: 0,
          StdDev: 9.660940100525016,
          Sum: 187,
          SumOfSquares: 8163,
        },
      },
    ],
  })
  .annotate({ identifier: 'CurrencyCode1' })

export type CurrencyCode1 = Schema.Schema.Type<typeof CurrencyCode1Schema>

export const CurrencyFormatInfoSchema = Schema.Struct({
  CurrencyDecimalDigits: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Currency decimal digits.',
  }),
  CurrencyDecimalSeparator: Schema.String.annotate({ description: 'Currency decimal separator.' }),
  CurrencyGroupSeparator: Schema.String.annotate({ description: 'Currency group separator.' }),
  CurrencyGroupSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Currency group size.',
  }),
  StartsWithCurrencySymbol: Schema.Boolean.annotate({
    description: 'Indicates whether value representations start with currency symbol.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        CurrencyDecimalDigits: 2,
        CurrencyDecimalSeparator: ',',
        CurrencyGroupSeparator: '.',
        CurrencyGroupSize: 3,
        StartsWithCurrencySymbol: true,
      },
    ],
  })
  .annotate({ identifier: 'CurrencyFormatInfo' })

export type CurrencyFormatInfo = Schema.Schema.Type<typeof CurrencyFormatInfoSchema>

export const DeliveryIdSchema = Schema.Struct({
  courierId: Schema.String.annotate({ description: 'Courier ID.' }),
  courierName: Schema.String.annotate({ description: 'Courier name.' }),
  dockId: Schema.String.annotate({ description: 'Dock ID.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity.' }),
  warehouseId: Schema.String.annotate({ description: 'Warehouse ID.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        courierId: '197a56f',
        courierName: 'Todos os CEPS',
        dockId: '1',
        quantity: 1,
        warehouseId: '1_1',
      },
    ],
  })
  .annotate({ identifier: 'DeliveryId' })

export type DeliveryId = Schema.Schema.Type<typeof DeliveryIdSchema>

export const FulfillmentSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 68,
        Facets: null,
        Max: 11150,
        Mean: 1395.5882352941176,
        Min: 1250,
        Missing: 0,
        StdDev: 1200.5513439298484,
        Sum: 94900,
        SumOfSquares: 229010000,
      },
    ],
  })
  .annotate({ identifier: 'Fulfillment' })

export type Fulfillment = Schema.Schema.Type<typeof FulfillmentSchema>

export const Marketplace1Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 16,
        Facets: null,
        Max: 21526180,
        Mean: 1373100.6875,
        Min: 1160,
        Missing: 0,
        StdDev: 5374326.141087491,
        Sum: 21969611,
        SumOfSquares: 463417210029853,
      },
    ],
  })
  .annotate({ identifier: 'Marketplace1' })

export type Marketplace1 = Schema.Schema.Type<typeof Marketplace1Schema>

export const OriginSchema = Schema.Struct({
  Fulfillment: FulfillmentSchema,
  Marketplace: Marketplace1Schema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        Fulfillment: {
          Count: 68,
          Facets: null,
          Max: 11150,
          Mean: 1395.5882352941176,
          Min: 1250,
          Missing: 0,
          StdDev: 1200.5513439298484,
          Sum: 94900,
          SumOfSquares: 229010000,
        },
        Marketplace: {
          Count: 16,
          Facets: null,
          Max: 21526180,
          Mean: 1373100.6875,
          Min: 1160,
          Missing: 0,
          StdDev: 5374326.141087491,
          Sum: 21969611,
          SumOfSquares: 463417210029853,
        },
      },
    ],
  })
  .annotate({ identifier: 'Origin' })

export type Origin = Schema.Schema.Type<typeof OriginSchema>

export const FacetsSchema = Schema.Struct({
  currencyCode: CurrencyCodeSchema,
  origin: OriginSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        currencyCode: {
          BRL: {
            Count: 84,
            Facets: null,
            Max: 21526180,
            Mean: 262672.75,
            Min: 1160,
            Missing: 0,
            StdDev: 2348087.3869179883,
            Sum: 22064511,
            SumOfSquares: 463417439039853,
          },
        },
        origin: {
          Fulfillment: {
            Count: 68,
            Facets: null,
            Max: 11150,
            Mean: 1395.5882352941176,
            Min: 1250,
            Missing: 0,
            StdDev: 1200.5513439298484,
            Sum: 94900,
            SumOfSquares: 229010000,
          },
          Marketplace: {
            Count: 16,
            Facets: null,
            Max: 21526180,
            Mean: 1373100.6875,
            Min: 1160,
            Missing: 0,
            StdDev: 5374326.141087491,
            Sum: 21969611,
            SumOfSquares: 463417210029853,
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'Facets' })

export type Facets = Schema.Schema.Type<typeof FacetsSchema>

export const Fulfillment1Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 68,
        Facets: null,
        Max: 1,
        Mean: 1,
        Min: 1,
        Missing: 0,
        StdDev: 0,
        Sum: 68,
        SumOfSquares: 68,
      },
    ],
  })
  .annotate({ identifier: 'Fulfillment1' })

export type Fulfillment1 = Schema.Schema.Type<typeof Fulfillment1Schema>

export const Marketplace2Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 16,
        Facets: null,
        Max: 89,
        Mean: 7.4375,
        Min: 1,
        Missing: 0,
        StdDev: 21.92401651157926,
        Sum: 119,
        SumOfSquares: 8095,
      },
    ],
  })
  .annotate({ identifier: 'Marketplace2' })

export type Marketplace2 = Schema.Schema.Type<typeof Marketplace2Schema>

export const Origin1Schema = Schema.Struct({
  Fulfillment: Fulfillment1Schema,
  Marketplace: Marketplace2Schema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        Fulfillment: {
          Count: 68,
          Facets: null,
          Max: 1,
          Mean: 1,
          Min: 1,
          Missing: 0,
          StdDev: 0,
          Sum: 68,
          SumOfSquares: 68,
        },
        Marketplace: {
          Count: 16,
          Facets: null,
          Max: 89,
          Mean: 7.4375,
          Min: 1,
          Missing: 0,
          StdDev: 21.92401651157926,
          Sum: 119,
          SumOfSquares: 8095,
        },
      },
    ],
  })
  .annotate({ identifier: 'Origin1' })

export type Origin1 = Schema.Schema.Type<typeof Origin1Schema>

export const Facets1Schema = Schema.Struct({
  currencyCode: CurrencyCode1Schema,
  origin: Origin1Schema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        currencyCode: {
          BRL: {
            Count: 84,
            Facets: null,
            Max: 89,
            Mean: 2.2261904761904763,
            Min: 1,
            Missing: 0,
            StdDev: 9.660940100525016,
            Sum: 187,
            SumOfSquares: 8163,
          },
        },
        origin: {
          Fulfillment: {
            Count: 68,
            Facets: null,
            Max: 1,
            Mean: 1,
            Min: 1,
            Missing: 0,
            StdDev: 0,
            Sum: 68,
            SumOfSquares: 68,
          },
          Marketplace: {
            Count: 16,
            Facets: null,
            Max: 89,
            Mean: 7.4375,
            Min: 1,
            Missing: 0,
            StdDev: 21.92401651157926,
            Sum: 119,
            SumOfSquares: 8095,
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'Facets1' })

export type Facets1 = Schema.Schema.Type<typeof Facets1Schema>

export const Item1Schema = Schema.Struct({
  itemIndex: Schema.String.annotate({
    description: 'Index of the SKU being invoiced.',
    jsonSchemaExamples: [67],
  }),
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
    jsonSchemaExamples: [2499],
  }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Quantity cof the SKU being invoiced.',
    jsonSchemaExamples: [3],
  }),
})
  .annotate({ jsonSchemaExamples: [{ id: '1234', price: 10000, quantity: 1 }] })
  .annotate({ identifier: 'Item1' })

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = Schema.Struct({
  cfop: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fiscal code used in Brazil.',
      jsonSchemaExamples: ['6.104'],
    }),
  ),
  courier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
    }),
  ),
  extraValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      jsonSchemaExamples: [100],
    }),
  ),
  invoiceKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Invoice key.' }),
  ),
  invoiceNumber: Schema.String.annotate({
    description: 'Number that identifies the invoice.',
    jsonSchemaExamples: ['123456789'],
  }),
  invoiceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
    }),
  ),
  invoiceValue: Schema.String.annotate({
    description:
      'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
    jsonSchemaExamples: [2499],
  }),
  issuedDate: Schema.String.annotate({
    description: 'Issuance date of the invoice in ISO format.',
    jsonSchemaExamples: ['2020-07-15'],
  }),
  items: Schema.Array(Item1Schema).annotate({
    description: 'Array containing the SKUs that are being invoiced.',
  }),
  trackingNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
    }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
    jsonSchemaExamples: ['Output'],
  }),
  volumes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of volumes in the invoice.',
      jsonSchemaExamples: [3],
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        courier: null,
        extraValue: 100,
        invoiceKey: null,
        invoiceNumber: '9999',
        invoiceUrl: null,
        invoiceValue: 2499,
        issuedDate: '2019-01-30',
        items: [{ id: '1234', price: 10000, quantity: 1 }],
        trackingNumber: null,
        trackingUrl: null,
        type: 'Output',
      },
    ],
  })
  .annotate({ identifier: 'InvoiceNotificationRequest' })

export type InvoiceNotificationRequest = Schema.Schema.Type<typeof InvoiceNotificationRequestSchema>

export const ListSchema = Schema.Struct({
  ShippingEstimatedDate: Schema.NullOr(Schema.String).annotate({
    description: 'Shipping estimate date.',
  }),
  ShippingEstimatedDateMax: Schema.NullOr(Schema.String).annotate({
    description: 'Maximum shipping estimate date.',
  }),
  ShippingEstimatedDateMin: Schema.NullOr(Schema.String).annotate({
    description: 'Minimum shipping estimate date.',
  }),
  affiliateId: Schema.String.annotate({
    description: 'Three letter code indicating the marketplace in which the order was placed.',
  }),
  authorizedDate: Schema.NullOr(Schema.String).annotate({ description: 'Authorized date.' }),
  callCenterOperatorName: Schema.NullOr(Schema.String).annotate({
    description: 'Call center operator name.',
  }),
  clientName: Schema.String.annotate({ description: 'Client name.' }),
  creationDate: Schema.String.annotate({ description: 'Creation date.' }),
  currencyCode: Schema.String.annotate({ description: 'Currency code.' }),
  items: Schema.NullOr(Schema.String).annotate({ description: 'Order items.' }),
  lastMessageUnread: Schema.NullOr(Schema.String).annotate({ description: 'Last unread message.' }),
  listId: Schema.NullOr(Schema.String).annotate({ description: 'List ID.' }),
  listType: Schema.NullOr(Schema.String).annotate({ description: 'List type.' }),
  marketPlaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: 'ID of the order in the marketplace.',
  }),
  orderId: Schema.String.annotate({ description: 'Order ID.' }),
  orderIsComplete: Schema.Boolean.annotate({ description: 'Indicates whether order is complete.' }),
  origin: Schema.String.annotate({
    description: 'Indicates whether order is marketplace, fulfillment or chain.',
  }),
  paymentNames: Schema.String.annotate({ description: 'Order payment names.' }),
  salesChannel: Schema.String.annotate({ description: 'Sales channel.' }),
  sequence: Schema.String.annotate({ description: 'Order sequence number.' }),
  status: Schema.String.annotate({ description: 'Order status.' }),
  statusDescription: Schema.String.annotate({ description: 'Order status description.' }),
  totalItems: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total items.' }),
  totalValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order total value in cents.',
  }),
  workflowInErrorState: Schema.Boolean.annotate({
    description: 'Indicates whether order workflow is in error state.',
  }),
  workflowInRetry: Schema.Boolean.annotate({
    description: 'Indicates whether workflow is in retry.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        ShippingEstimatedDate: null,
        ShippingEstimatedDateMax: null,
        ShippingEstimatedDateMin: null,
        affiliateId: '',
        authorizedDate: '2019-02-07T21:29:54+00:00',
        callCenterOperatorName: null,
        clientName: 'J C',
        creationDate: '2019-02-04T10:29:11+00:00',
        currencyCode: 'BRL',
        items: null,
        lastMessageUnread:
          ' Lux Store 96 Sua Nota Fiscal foi emitida. Referente ao Pedido #v502559llux-01 Olá, J. Estamos empacotando seu produto para providenci',
        listId: null,
        listType: null,
        marketPlaceOrderId: null,
        orderId: 'v502559llux-01',
        orderIsComplete: true,
        origin: 'Marketplace',
        paymentNames: 'Boleto Bancário',
        salesChannel: '1',
        sequence: '502559',
        status: 'invoiced',
        statusDescription: 'Faturado',
        totalItems: 1,
        totalValue: 7453,
        workflowInErrorState: false,
        workflowInRetry: false,
      },
    ],
  })
  .annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const PagingSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Current returned page.',
  }),
  pages: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of pages.' }),
  perPage: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of items returned per page.',
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Paging total.' }),
})
  .annotate({ jsonSchemaExamples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] })
  .annotate({ identifier: 'Paging' })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const TotalItemsSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count.' }),
  Facets: Schema.NullOr(Schema.String).annotate({ description: 'Facets.' }),
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing.' }),
  StdDev: Schema.Number.annotate({ description: 'Standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Sum of squares.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 84,
        Facets: {
          currencyCode: {
            BRL: {
              Count: 84,
              Facets: null,
              Max: 89,
              Mean: 2.2261904761904763,
              Min: 1,
              Missing: 0,
              StdDev: 9.660940100525016,
              Sum: 187,
              SumOfSquares: 8163,
            },
          },
          origin: {
            Fulfillment: {
              Count: 68,
              Facets: null,
              Max: 1,
              Mean: 1,
              Min: 1,
              Missing: 0,
              StdDev: 0,
              Sum: 68,
              SumOfSquares: 68,
            },
            Marketplace: {
              Count: 16,
              Facets: null,
              Max: 89,
              Mean: 7.4375,
              Min: 1,
              Missing: 0,
              StdDev: 21.92401651157926,
              Sum: 119,
              SumOfSquares: 8095,
            },
          },
        },
        Max: 89,
        Mean: 2.2261904761904763,
        Min: 1,
        Missing: 0,
        StdDev: 9.660940100525016,
        Sum: 187,
        SumOfSquares: 8163,
      },
    ],
  })
  .annotate({ identifier: 'TotalItems' })

export type TotalItems = Schema.Schema.Type<typeof TotalItemsSchema>

export const TotalValueSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Value count.' }),
  Facets: FacetsSchema,
  Max: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Value maximum.' }),
  Mean: Schema.Number.annotate({ description: 'Value mean.' }),
  Min: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Value minimum.' }),
  Missing: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Missing values.' }),
  StdDev: Schema.Number.annotate({ description: 'Values standard deviation.' }),
  Sum: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Values sum.' }),
  SumOfSquares: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Values sum of squares' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Count: 84,
        Facets: {
          currencyCode: {
            BRL: {
              Count: 84,
              Facets: null,
              Max: 21526180,
              Mean: 262672.75,
              Min: 1160,
              Missing: 0,
              StdDev: 2348087.3869179883,
              Sum: 22064511,
              SumOfSquares: 463417439039853,
            },
          },
          origin: {
            Fulfillment: {
              Count: 68,
              Facets: null,
              Max: 11150,
              Mean: 1395.5882352941176,
              Min: 1250,
              Missing: 0,
              StdDev: 1200.5513439298484,
              Sum: 94900,
              SumOfSquares: 229010000,
            },
            Marketplace: {
              Count: 16,
              Facets: null,
              Max: 21526180,
              Mean: 1373100.6875,
              Min: 1160,
              Missing: 0,
              StdDev: 5374326.141087491,
              Sum: 21969611,
              SumOfSquares: 463417210029853,
            },
          },
        },
        Max: 21526180,
        Mean: 262672.75,
        Min: 1160,
        Missing: 0,
        StdDev: 2348087.3869179883,
        Sum: 22064511,
        SumOfSquares: 463417439039853,
      },
    ],
  })
  .annotate({ identifier: 'TotalValue' })

export type TotalValue = Schema.Schema.Type<typeof TotalValueSchema>

export const Stats1Schema = Schema.Struct({
  totalItems: TotalItemsSchema,
  totalValue: TotalValueSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        totalItems: {
          Count: 84,
          Facets: {
            currencyCode: {
              BRL: {
                Count: 84,
                Facets: null,
                Max: 89,
                Mean: 2.2261904761904763,
                Min: 1,
                Missing: 0,
                StdDev: 9.660940100525016,
                Sum: 187,
                SumOfSquares: 8163,
              },
            },
            origin: {
              Fulfillment: {
                Count: 68,
                Facets: null,
                Max: 1,
                Mean: 1,
                Min: 1,
                Missing: 0,
                StdDev: 0,
                Sum: 68,
                SumOfSquares: 68,
              },
              Marketplace: {
                Count: 16,
                Facets: null,
                Max: 89,
                Mean: 7.4375,
                Min: 1,
                Missing: 0,
                StdDev: 21.92401651157926,
                Sum: 119,
                SumOfSquares: 8095,
              },
            },
          },
          Max: 89,
          Mean: 2.2261904761904763,
          Min: 1,
          Missing: 0,
          StdDev: 9.660940100525016,
          Sum: 187,
          SumOfSquares: 8163,
        },
        totalValue: {
          Count: 84,
          Facets: {
            currencyCode: {
              BRL: {
                Count: 84,
                Facets: null,
                Max: 21526180,
                Mean: 262672.75,
                Min: 1160,
                Missing: 0,
                StdDev: 2348087.3869179883,
                Sum: 22064511,
                SumOfSquares: 463417439039853,
              },
            },
            origin: {
              Fulfillment: {
                Count: 68,
                Facets: null,
                Max: 11150,
                Mean: 1395.5882352941176,
                Min: 1250,
                Missing: 0,
                StdDev: 1200.5513439298484,
                Sum: 94900,
                SumOfSquares: 229010000,
              },
              Marketplace: {
                Count: 16,
                Facets: null,
                Max: 21526180,
                Mean: 1373100.6875,
                Min: 1160,
                Missing: 0,
                StdDev: 5374326.141087491,
                Sum: 21969611,
                SumOfSquares: 463417210029853,
              },
            },
          },
          Max: 21526180,
          Mean: 262672.75,
          Min: 1160,
          Missing: 0,
          StdDev: 2348087.3869179883,
          Sum: 22064511,
          SumOfSquares: 463417439039853,
        },
      },
    ],
  })
  .annotate({ identifier: 'Stats1' })

export type Stats1 = Schema.Schema.Type<typeof Stats1Schema>

export const StatsSchema = Schema.Struct({ stats: Stats1Schema })
  .annotate({
    jsonSchemaExamples: [
      {
        stats: {
          totalItems: {
            Count: 84,
            Facets: {
              currencyCode: {
                BRL: {
                  Count: 84,
                  Facets: null,
                  Max: 89,
                  Mean: 2.2261904761904763,
                  Min: 1,
                  Missing: 0,
                  StdDev: 9.660940100525016,
                  Sum: 187,
                  SumOfSquares: 8163,
                },
              },
              origin: {
                Fulfillment: {
                  Count: 68,
                  Facets: null,
                  Max: 1,
                  Mean: 1,
                  Min: 1,
                  Missing: 0,
                  StdDev: 0,
                  Sum: 68,
                  SumOfSquares: 68,
                },
                Marketplace: {
                  Count: 16,
                  Facets: null,
                  Max: 89,
                  Mean: 7.4375,
                  Min: 1,
                  Missing: 0,
                  StdDev: 21.92401651157926,
                  Sum: 119,
                  SumOfSquares: 8095,
                },
              },
            },
            Max: 89,
            Mean: 2.2261904761904763,
            Min: 1,
            Missing: 0,
            StdDev: 9.660940100525016,
            Sum: 187,
            SumOfSquares: 8163,
          },
          totalValue: {
            Count: 84,
            Facets: {
              currencyCode: {
                BRL: {
                  Count: 84,
                  Facets: null,
                  Max: 21526180,
                  Mean: 262672.75,
                  Min: 1160,
                  Missing: 0,
                  StdDev: 2348087.3869179883,
                  Sum: 22064511,
                  SumOfSquares: 463417439039853,
                },
              },
              origin: {
                Fulfillment: {
                  Count: 68,
                  Facets: null,
                  Max: 11150,
                  Mean: 1395.5882352941176,
                  Min: 1250,
                  Missing: 0,
                  StdDev: 1200.5513439298484,
                  Sum: 94900,
                  SumOfSquares: 229010000,
                },
                Marketplace: {
                  Count: 16,
                  Facets: null,
                  Max: 21526180,
                  Mean: 1373100.6875,
                  Min: 1160,
                  Missing: 0,
                  StdDev: 5374326.141087491,
                  Sum: 21969611,
                  SumOfSquares: 463417210029853,
                },
              },
            },
            Max: 21526180,
            Mean: 262672.75,
            Min: 1160,
            Missing: 0,
            StdDev: 2348087.3869179883,
            Sum: 22064511,
            SumOfSquares: 463417439039853,
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'Stats' })

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const ListOrdersSchema = Schema.Struct({
  facets: Schema.Array(Schema.String).annotate({ description: 'Array of facets.' }),
  list: Schema.Array(ListSchema).annotate({
    description: 'Array containing information on orders listed.',
  }),
  paging: PagingSchema,
  stats: StatsSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        facets: [],
        list: [
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-02-07T21:29:54+00:00',
            callCenterOperatorName: null,
            clientName: 'J C',
            creationDate: '2019-02-04T10:29:11+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Sua Nota Fiscal foi emitida. Referente ao Pedido #v502559llux-01 Olá, J. Estamos empacotando seu produto para providenci',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502559llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Boleto Bancário',
            salesChannel: '1',
            sequence: '502559',
            status: 'invoiced',
            statusDescription: 'Faturado',
            totalItems: 1,
            totalValue: 7453,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2019-02-04T20:33:46+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-01-28T20:33:04+00:00',
            callCenterOperatorName: null,
            clientName: 'Rodrigo VTEX',
            creationDate: '2019-01-28T20:09:43+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store Seu pedido foi alterado! Pedido realizado em: 28/01/2019 Olá, Rodrigo. Seu pedido foi alterado. Seguem informações abaixo: ',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502556llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Boleto Bancário',
            salesChannel: '1',
            sequence: '502556',
            status: 'handling',
            statusDescription: 'Preparando Entrega',
            totalItems: 1,
            totalValue: 1160,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2019-01-31T12:36:30+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-01-24T12:36:01+00:00',
            callCenterOperatorName: null,
            clientName: 'test test',
            creationDate: '2019-01-24T12:35:19+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Sua Nota Fiscal foi emitida. Referente ao Pedido #v502553llux-01 Olá, test. Estamos empacotando seu produto para provide',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502553llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Mastercard',
            salesChannel: '1',
            sequence: '502554',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 10150,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2019-01-30T16:40:55+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-01-23T16:40:27+00:00',
            callCenterOperatorName: null,
            clientName: 'test test',
            creationDate: '2019-01-23T16:39:45+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502550llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502550llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Mastercard',
            salesChannel: '1',
            sequence: '502551',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 10150,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2019-01-30T16:35:30+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-01-23T16:35:04+00:00',
            callCenterOperatorName: null,
            clientName: 'test test',
            creationDate: '2019-01-23T16:34:20+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502547llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502547llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Mastercard',
            salesChannel: '1',
            sequence: '502548',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 10150,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'test test',
            creationDate: '2018-12-28T18:15:28+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502544llux-01 Resumo Itens R$ 89,90 Total R$ 89,90 Produto Alavanca De M',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502544llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Boleto Bancário',
            salesChannel: '1',
            sequence: '502544',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 8990,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Douglas Rodrigues',
            creationDate: '2018-12-18T18:48:17+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502541llux-01 Resumo Itens R$ 32,90 Total R$ 32,90 Produto Bay Max L 1 u',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502541llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Boleto Bancário',
            salesChannel: '1',
            sequence: '502541',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 3290,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2018-12-19T18:22:26+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2018-12-12T18:22:22+00:00',
            callCenterOperatorName: null,
            clientName: 'test test',
            creationDate: '2018-12-12T18:21:47+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502538llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502538llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Mastercard',
            salesChannel: '1',
            sequence: '502538',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 8990,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: '2018-11-30T17:34:42+00:00',
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-30T17:34:01+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: 'cancelamento teste shp ',
            listId: null,
            listType: null,
            marketPlaceOrderId: '880102018018-01',
            orderId: 'SCP-880102018018-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502537',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: '2018-11-30T17:29:22+00:00',
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-30T17:28:35+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '880091692043-01',
            orderId: 'SCP-880091692043-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502536',
            status: 'invoiced',
            statusDescription: 'Faturado',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: '2018-11-30T17:18:44+00:00',
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-30T17:18:00+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: 'Teste de cancelamento do ShopFácil ',
            listId: null,
            listType: null,
            marketPlaceOrderId: '880091058221-01',
            orderId: 'SCP-880091058221-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502535',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2018-12-07T17:11:39+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: '2018-11-30T17:11:42+00:00',
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-30T17:10:59+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '880090643370-01',
            orderId: 'SCP-880090643370-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502534',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-30T17:10:45+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '880090622238-01',
            orderId: 'SCP-880090622238-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502533',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'MNC',
            authorizedDate: '2018-11-20T21:13:06+00:00',
            callCenterOperatorName: null,
            clientName: 'Carlos VTEX',
            creationDate: '2018-11-20T21:09:01+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '877730530419-01',
            orderId: 'MNC-877730530419-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502532',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 1,
            totalValue: 11150,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2018-11-23T16:58:48+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: 'SCP',
            authorizedDate: '2018-11-16T16:58:53+00:00',
            callCenterOperatorName: null,
            clientName: 'roberta grecco',
            creationDate: '2018-11-16T16:58:18+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '876733475998-01',
            orderId: 'SCP-876733475998-01',
            orderIsComplete: true,
            origin: 'Fulfillment',
            paymentNames: '',
            salesChannel: '1',
            sequence: '502531',
            status: 'ready-for-handling',
            statusDescription: 'Pronto para o manuseio',
            totalItems: 1,
            totalValue: 1250,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
        ],
        paging: { currentPage: 1, pages: 6, perPage: 15, total: 84 },
        stats: {
          stats: {
            totalItems: {
              Count: 84,
              Facets: {
                currencyCode: {
                  BRL: {
                    Count: 84,
                    Facets: null,
                    Max: 89,
                    Mean: 2.2261904761904763,
                    Min: 1,
                    Missing: 0,
                    StdDev: 9.660940100525016,
                    Sum: 187,
                    SumOfSquares: 8163,
                  },
                },
                origin: {
                  Fulfillment: {
                    Count: 68,
                    Facets: null,
                    Max: 1,
                    Mean: 1,
                    Min: 1,
                    Missing: 0,
                    StdDev: 0,
                    Sum: 68,
                    SumOfSquares: 68,
                  },
                  Marketplace: {
                    Count: 16,
                    Facets: null,
                    Max: 89,
                    Mean: 7.4375,
                    Min: 1,
                    Missing: 0,
                    StdDev: 21.92401651157926,
                    Sum: 119,
                    SumOfSquares: 8095,
                  },
                },
              },
              Max: 89,
              Mean: 2.2261904761904763,
              Min: 1,
              Missing: 0,
              StdDev: 9.660940100525016,
              Sum: 187,
              SumOfSquares: 8163,
            },
            totalValue: {
              Count: 84,
              Facets: {
                currencyCode: {
                  BRL: {
                    Count: 84,
                    Facets: null,
                    Max: 21526180,
                    Mean: 262672.75,
                    Min: 1160,
                    Missing: 0,
                    StdDev: 2348087.3869179883,
                    Sum: 22064511,
                    SumOfSquares: 463417439039853,
                  },
                },
                origin: {
                  Fulfillment: {
                    Count: 68,
                    Facets: null,
                    Max: 11150,
                    Mean: 1395.5882352941176,
                    Min: 1250,
                    Missing: 0,
                    StdDev: 1200.5513439298484,
                    Sum: 94900,
                    SumOfSquares: 229010000,
                  },
                  Marketplace: {
                    Count: 16,
                    Facets: null,
                    Max: 21526180,
                    Mean: 1373100.6875,
                    Min: 1160,
                    Missing: 0,
                    StdDev: 5374326.141087491,
                    Sum: 21969611,
                    SumOfSquares: 463417210029853,
                  },
                },
              },
              Max: 21526180,
              Mean: 262672.75,
              Min: 1160,
              Missing: 0,
              StdDev: 2348087.3869179883,
              Sum: 22064511,
              SumOfSquares: 463417439039853,
            },
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'ListOrders' })

export type ListOrders = Schema.Schema.Type<typeof ListOrdersSchema>

export const PickupStoreInfoSchema = Schema.Struct({
  additionalInfo: Schema.NullOr(Schema.String).annotate({
    description: 'Pickup additional information.',
  }),
  address: Schema.NullOr(Schema.String).annotate({ description: 'Pickup address.' }),
  dockId: Schema.NullOr(Schema.String).annotate({ description: 'Pickup dock ID.' }),
  friendlyName: Schema.NullOr(Schema.String).annotate({ description: 'Pickup friendly name.' }),
  isPickupStore: Schema.Boolean.annotate({ description: 'Indicates whether it is pickup store.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        additionalInfo: null,
        address: null,
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
      },
    ],
  })
  .annotate({ identifier: 'PickupStoreInfo' })

export type PickupStoreInfo = Schema.Schema.Type<typeof PickupStoreInfoSchema>

export const SlaSchema = Schema.Struct({
  deliveryChannel: Schema.String.annotate({ description: 'SLA delivery channel.' }),
  deliveryWindow: Schema.NullOr(Schema.String).annotate({ description: 'SLA delivery window.' }),
  id: Schema.String.annotate({ description: 'SLA ID.' }),
  name: Schema.String.annotate({ description: 'SLA name.' }),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: Schema.NullOr(Schema.String).annotate({ description: 'SLA polygon name.' }),
  price: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SLA price in cents.' }),
  shippingEstimate: Schema.String.annotate({ description: 'SLA shipping estimate.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryChannel: 'delivery',
        deliveryWindow: null,
        id: 'Normal',
        name: 'Normal',
        pickupStoreInfo: {
          additionalInfo: null,
          address: null,
          dockId: null,
          friendlyName: null,
          isPickupStore: false,
        },
        polygonName: null,
        price: 1160,
        shippingEstimate: '5bd',
      },
    ],
  })
  .annotate({ identifier: 'Sla' })

export type Sla = Schema.Schema.Type<typeof SlaSchema>

export const LogisticsInfoSchema = Schema.Struct({
  addressId: Schema.String.annotate({ description: 'Address ID.' }),
  deliveryChannel: Schema.String.annotate({ description: 'Delivery channel.' }),
  deliveryCompany: Schema.String.annotate({ description: 'Delivery company.' }),
  deliveryIds: Schema.Array(DeliveryIdSchema).annotate({ description: 'Array of delivery IDs.' }),
  deliveryWindow: Schema.NullOr(Schema.String).annotate({
    description: 'Delivery window information.',
  }),
  itemIndex: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Item index, matching the index in the `items` array.',
  }),
  listPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'List price in cents.',
  }),
  lockTTL: Schema.String.annotate({ description: 'Reservation lasting period.' }),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
  price: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Prince in cents.' }),
  selectedSla: Schema.String.annotate({ description: 'Selected SLA.' }),
  sellingPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Selling price in cents.',
  }),
  shippingEstimate: Schema.String.annotate({ description: 'Shipping estimate.' }),
  shippingEstimateDate: Schema.String.annotate({ description: 'Shipping estimate date.' }),
  shipsTo: Schema.Array(Schema.String).annotate({
    description: 'List of countries (three letter ISO code) to which shipping is available.',
  }),
  slas: Schema.Array(SlaSchema).annotate({ description: 'Array with information on the SLAs.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        addressId: '-1425945657910',
        deliveryChannel: 'delivery',
        deliveryCompany: 'Todos os CEPS',
        deliveryIds: [
          {
            courierId: '197a56f',
            courierName: 'Todos os CEPS',
            dockId: '1',
            quantity: 1,
            warehouseId: '1_1',
          },
        ],
        deliveryWindow: null,
        itemIndex: 0,
        listPrice: 1160,
        lockTTL: '10d',
        pickupStoreInfo: {
          additionalInfo: null,
          address: null,
          dockId: null,
          friendlyName: null,
          isPickupStore: false,
        },
        polygonName: null,
        price: 1160,
        selectedSla: 'Normal',
        sellingPrice: 1160,
        shippingEstimate: '5bd',
        shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
        shipsTo: ['BRA'],
        slas: [
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Normal',
            name: 'Normal',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: null,
            price: 1160,
            shippingEstimate: '5bd',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Expressa',
            name: 'Expressa',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: null,
            price: 1160,
            shippingEstimate: '5bd',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Quebra Kit',
            name: 'Quebra Kit',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: null,
            price: 1392,
            shippingEstimate: '2bd',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Sob Encomenda',
            name: 'Sob Encomenda',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: null,
            price: 1392,
            shippingEstimate: '32bd',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'LogisticsInfo' })

export type LogisticsInfo = Schema.Schema.Type<typeof LogisticsInfoSchema>

export const MarketplaceSchema = Schema.Struct({
  baseURL: Schema.String.annotate({ description: 'Marketplace base URL.' }),
  isCertified: Schema.NullOr(Schema.String).annotate({
    description: 'Indicates whether marketplace is certified.',
  }),
  name: Schema.String.annotate({ description: 'Marketplace name.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        isCertified: null,
        name: 'luxstore',
      },
    ],
  })
  .annotate({ identifier: 'Marketplace' })

export type Marketplace = Schema.Schema.Type<typeof MarketplaceSchema>

export const PaymentSchema = Schema.Struct({
  cardHolder: Schema.NullOr(Schema.String).annotate({ description: 'Card holder' }),
  cardNumber: Schema.NullOr(Schema.String).annotate({ description: 'Card number.' }),
  connectorResponses: Schema.Struct({}).annotate({ description: 'Connector responses.' }),
  cvv2: Schema.NullOr(Schema.String).annotate({ description: 'Card verification code.' }),
  dueDate: Schema.String.annotate({ description: 'Due date.' }),
  expireMonth: Schema.NullOr(Schema.String).annotate({ description: 'Card expiration month.' }),
  expireYear: Schema.NullOr(Schema.String).annotate({ description: 'Card expiration year.' }),
  firstDigits: Schema.NullOr(Schema.String).annotate({ description: 'Card first digits.' }),
  giftCardCaption: Schema.NullOr(Schema.String).annotate({ description: 'Gift card caption.' }),
  giftCardId: Schema.NullOr(Schema.String).annotate({ description: 'Gift card ID.' }),
  giftCardName: Schema.NullOr(Schema.String).annotate({ description: 'Gift card name.' }),
  group: Schema.String.annotate({ description: 'Payment group.' }),
  id: Schema.String.annotate({ description: 'Payment ID.' }),
  installments: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Payment installments.',
  }),
  lastDigits: Schema.NullOr(Schema.String).annotate({ description: 'Card last digits.' }),
  paymentSystem: Schema.String.annotate({ description: 'Payment system.' }),
  paymentSystemName: Schema.String.annotate({ description: 'Payment system name.' }),
  redemptionCode: Schema.NullOr(Schema.String).annotate({ description: 'Redemption code.' }),
  referenceValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Reference value for interest calculation in cents.',
  }),
  tid: Schema.NullOr(Schema.String).annotate({ description: 'Payment TID.' }),
  url: Schema.String.annotate({ description: 'Payment URL.' }),
  value: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Payment value in cents.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        cardHolder: null,
        cardNumber: null,
        connectorResponses: {},
        cvv2: null,
        dueDate: '2019-02-02',
        expireMonth: null,
        expireYear: null,
        firstDigits: null,
        giftCardCaption: null,
        giftCardId: null,
        giftCardName: null,
        group: 'bankInvoice',
        id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
        installments: 1,
        lastDigits: null,
        paymentSystem: '6',
        paymentSystemName: 'Boleto Bancário',
        redemptionCode: null,
        referenceValue: 4450,
        tid: null,
        url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
        value: 4450,
      },
    ],
  })
  .annotate({ identifier: 'Payment' })

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const TransactionSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({ description: 'Indicates whether transaction is active.' }),
  merchantName: Schema.String.annotate({ description: 'Merchant name.' }),
  payments: Schema.Array(PaymentSchema).annotate({
    description: 'Array with information on each payment for the order.',
  }),
  transactionId: Schema.String.annotate({ description: 'Transaction ID.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        isActive: true,
        merchantName: 'luxstore',
        payments: [
          {
            cardHolder: null,
            cardNumber: null,
            connectorResponses: {},
            cvv2: null,
            dueDate: '2019-02-02',
            expireMonth: null,
            expireYear: null,
            firstDigits: null,
            giftCardCaption: null,
            giftCardId: null,
            giftCardName: null,
            group: 'bankInvoice',
            id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
            installments: 1,
            lastDigits: null,
            paymentSystem: '6',
            paymentSystemName: 'Boleto Bancário',
            redemptionCode: null,
            referenceValue: 4450,
            tid: null,
            url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
            value: 4450,
          },
        ],
        transactionId: '418213DE29634837A63DD693A937A696',
      },
    ],
  })
  .annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const PaymentDataSchema = Schema.Struct({
  transactions: Schema.Array(TransactionSchema).annotate({
    description: 'Array with information on each transaction of the order.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        transactions: [
          {
            isActive: true,
            merchantName: 'luxstore',
            payments: [
              {
                cardHolder: null,
                cardNumber: null,
                connectorResponses: {},
                cvv2: null,
                dueDate: '2019-02-02',
                expireMonth: null,
                expireYear: null,
                firstDigits: null,
                giftCardCaption: null,
                giftCardId: null,
                giftCardName: null,
                group: 'bankInvoice',
                id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                installments: 1,
                lastDigits: null,
                paymentSystem: '6',
                paymentSystemName: 'Boleto Bancário',
                redemptionCode: null,
                referenceValue: 4450,
                tid: null,
                url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                value: 4450,
              },
            ],
            transactionId: '418213DE29634837A63DD693A937A696',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'PaymentData' })

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = Schema.Struct({
  id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('ratesAndBenefitsData')),
  ).annotate({ description: 'Field ID.' }),
  rateAndBenefitsIdentifiers: Schema.Array(Schema.String).annotate({
    description: 'Array with rates and benefits IDs.',
  }),
})
  .annotate({
    jsonSchemaExamples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }],
  })
  .annotate({ identifier: 'RatesAndBenefitsData' })

export type RatesAndBenefitsData = Schema.Schema.Type<typeof RatesAndBenefitsDataSchema>

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = Schema.Schema.Type<typeof SelectedAddressSchema>

export const SellerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Seller ID.' }),
  logo: Schema.String.annotate({ description: 'Seller logo.' }),
  name: Schema.String.annotate({ description: 'Seller name.' }),
})
  .annotate({ jsonSchemaExamples: [{ id: '1', logo: '', name: 'Loja do Suporte' }] })
  .annotate({ identifier: 'Seller' })

export type Seller = Schema.Schema.Type<typeof SellerSchema>

export const ShippingDataSchema = Schema.Struct({
  address: AddressSchema,
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('shippingData'))).annotate({
    description: 'Field ID.',
  }),
  logisticsInfo: Schema.Array(LogisticsInfoSchema).annotate({
    description: 'Array with logistics information of each item in the order.',
  }),
  selectedAddresses: Schema.Array(AddressSchema).annotate({
    description: "Array of the selected addresses' information.",
  }),
  trackingHints: Schema.NullOr(Schema.String).annotate({ description: 'Tracking hints.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        address: {
          addressId: '-1425945657910',
          addressType: 'residential',
          city: 'Rio de Janeiro',
          complement: '3',
          country: 'BRA',
          geoCoordinates: [],
          neighborhood: 'Botafogo',
          number: '300',
          postalCode: '22250-040',
          receiverName: 'Rodrigo Cunha',
          reference: null,
          state: 'RJ',
          street: 'Praia de Botafogo',
        },
        id: 'shippingData',
        logisticsInfo: [
          {
            addressId: '-1425945657910',
            deliveryChannel: 'delivery',
            deliveryCompany: 'Todos os CEPS',
            deliveryIds: [
              {
                courierId: '197a56f',
                courierName: 'Todos os CEPS',
                dockId: '1',
                quantity: 1,
                warehouseId: '1_1',
              },
            ],
            deliveryWindow: null,
            itemIndex: 0,
            listPrice: 1160,
            lockTTL: '10d',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: null,
            price: 1160,
            selectedSla: 'Normal',
            sellingPrice: 1160,
            shippingEstimate: '5bd',
            shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
            shipsTo: ['BRA'],
            slas: [
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Normal',
                name: 'Normal',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: null,
                price: 1160,
                shippingEstimate: '5bd',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Expressa',
                name: 'Expressa',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: null,
                price: 1160,
                shippingEstimate: '5bd',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Quebra Kit',
                name: 'Quebra Kit',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: null,
                price: 1392,
                shippingEstimate: '2bd',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Sob Encomenda',
                name: 'Sob Encomenda',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: null,
                price: 1392,
                shippingEstimate: '32bd',
              },
            ],
          },
        ],
        selectedAddresses: [
          {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '10',
            country: 'BRA',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '518',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
          },
        ],
        trackingHints: null,
      },
    ],
  })
  .annotate({ identifier: 'ShippingData' })

export type ShippingData = Schema.Schema.Type<typeof ShippingDataSchema>

export const StorePreferencesDataSchema = Schema.Struct({
  countryCode: Schema.String.annotate({ description: 'Three letter ISO country code.' }),
  currencyCode: Schema.String.annotate({ description: 'Currency code.' }),
  currencyFormatInfo: CurrencyFormatInfoSchema,
  currencyLocale: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Currency locale.',
  }),
  currencySymbol: Schema.String.annotate({ description: 'Currency symbol.' }),
  timeZone: Schema.String.annotate({ description: 'Time zone.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        countryCode: 'BRA',
        currencyCode: 'BRL',
        currencyFormatInfo: {
          CurrencyDecimalDigits: 2,
          CurrencyDecimalSeparator: ',',
          CurrencyGroupSeparator: '.',
          CurrencyGroupSize: 3,
          StartsWithCurrencySymbol: true,
        },
        currencyLocale: 1046,
        currencySymbol: 'R$',
        timeZone: 'E. South America Standard Time',
      },
    ],
  })
  .annotate({ identifier: 'StorePreferencesData' })

export type StorePreferencesData = Schema.Schema.Type<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const FHasInputInvoiceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const OrderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] })),
)
export const PaymentIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
  ),
)
export const ReasonParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] })),
)

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
