import { defineHandler } from 'hono/factory'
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
}).annotate({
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
}).annotate({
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
}).annotate({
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
}).annotate({
  jsonSchemaExamples: [
    { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
  ],
})

export type ItemsRemoved = Schema.Schema.Type<typeof ItemsRemovedSchema>

export const ReceiptSchema = Schema.Struct({
  date: Schema.String.annotate({ description: 'Date.' }),
  orderId: Schema.String.annotate({ description: 'Order ID.' }),
  receipt: Schema.String.annotate({ description: 'Receipt.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2019-02-06T20:46:04.4003606+00:00',
      orderId: 'v5195004lux-01',
      receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
    },
  ],
})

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
}).annotate({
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

export type ChangesDatum = Schema.Schema.Type<typeof ChangesDatumSchema>

export const ChangesAttachmentSchema = Schema.Struct({
  changesData: Schema.Array(ChangesDatumSchema).annotate({
    description: 'Array with data on order changes.',
  }),
  id: Schema.String.annotate({ description: 'Change ID.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      changesData: [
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
      id: 'changeAttachment',
    },
  ],
})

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
}).annotate({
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

export type ClientProfileData = Schema.Schema.Type<typeof ClientProfileDataSchema>

export const CurrencyCodeSchema = Schema.Struct({ BRL: BRLSchema }).annotate({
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

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const CurrencyCode1Schema = Schema.Struct({ BRL: BRL1Schema }).annotate({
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
}).annotate({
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

export type CurrencyFormatInfo = Schema.Schema.Type<typeof CurrencyFormatInfoSchema>

export const DeliveryIdSchema = Schema.Struct({
  courierId: Schema.String.annotate({ description: 'Courier ID.' }),
  courierName: Schema.String.annotate({ description: 'Courier name.' }),
  dockId: Schema.String.annotate({ description: 'Dock ID.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity.' }),
  warehouseId: Schema.String.annotate({ description: 'Warehouse ID.' }),
}).annotate({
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
}).annotate({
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
}).annotate({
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

export type Marketplace1 = Schema.Schema.Type<typeof Marketplace1Schema>

export const OriginSchema = Schema.Struct({
  Fulfillment: FulfillmentSchema,
  Marketplace: Marketplace1Schema,
}).annotate({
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

export type Origin = Schema.Schema.Type<typeof OriginSchema>

export const FacetsSchema = Schema.Struct({
  currencyCode: CurrencyCodeSchema,
  origin: OriginSchema,
}).annotate({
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
}).annotate({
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
}).annotate({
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

export type Marketplace2 = Schema.Schema.Type<typeof Marketplace2Schema>

export const Origin1Schema = Schema.Struct({
  Fulfillment: Fulfillment1Schema,
  Marketplace: Marketplace2Schema,
}).annotate({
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

export type Origin1 = Schema.Schema.Type<typeof Origin1Schema>

export const Facets1Schema = Schema.Struct({
  currencyCode: CurrencyCode1Schema,
  origin: Origin1Schema,
}).annotate({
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
}).annotate({ jsonSchemaExamples: [{ id: '1234', price: 10000, quantity: 1 }] })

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
}).annotate({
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
}).annotate({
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
}).annotate({ jsonSchemaExamples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] })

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
}).annotate({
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
}).annotate({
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

export type TotalValue = Schema.Schema.Type<typeof TotalValueSchema>

export const Stats1Schema = Schema.Struct({
  totalItems: TotalItemsSchema,
  totalValue: TotalValueSchema,
}).annotate({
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

export type Stats1 = Schema.Schema.Type<typeof Stats1Schema>

export const StatsSchema = Schema.Struct({ stats: Stats1Schema }).annotate({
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

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const ListOrdersSchema = Schema.Struct({
  facets: Schema.Array(Schema.String).annotate({ description: 'Array of facets.' }),
  list: Schema.Array(ListSchema).annotate({
    description: 'Array containing information on orders listed.',
  }),
  paging: PagingSchema,
  stats: StatsSchema,
}).annotate({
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

export type ListOrders = Schema.Schema.Type<typeof ListOrdersSchema>

export const PickupStoreInfoSchema = Schema.Struct({
  additionalInfo: Schema.NullOr(Schema.String).annotate({
    description: 'Pickup additional information.',
  }),
  address: Schema.NullOr(Schema.String).annotate({ description: 'Pickup address.' }),
  dockId: Schema.NullOr(Schema.String).annotate({ description: 'Pickup dock ID.' }),
  friendlyName: Schema.NullOr(Schema.String).annotate({ description: 'Pickup friendly name.' }),
  isPickupStore: Schema.Boolean.annotate({ description: 'Indicates whether it is pickup store.' }),
}).annotate({
  jsonSchemaExamples: [
    { additionalInfo: null, address: null, dockId: null, friendlyName: null, isPickupStore: false },
  ],
})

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
}).annotate({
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
}).annotate({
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

export type LogisticsInfo = Schema.Schema.Type<typeof LogisticsInfoSchema>

export const MarketplaceSchema = Schema.Struct({
  baseURL: Schema.String.annotate({ description: 'Marketplace base URL.' }),
  isCertified: Schema.NullOr(Schema.String).annotate({
    description: 'Indicates whether marketplace is certified.',
  }),
  name: Schema.String.annotate({ description: 'Marketplace name.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
      isCertified: null,
      name: 'luxstore',
    },
  ],
})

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
}).annotate({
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

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const TransactionSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({ description: 'Indicates whether transaction is active.' }),
  merchantName: Schema.String.annotate({ description: 'Merchant name.' }),
  payments: Schema.Array(PaymentSchema).annotate({
    description: 'Array with information on each payment for the order.',
  }),
  transactionId: Schema.String.annotate({ description: 'Transaction ID.' }),
}).annotate({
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

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const PaymentDataSchema = Schema.Struct({
  transactions: Schema.Array(TransactionSchema).annotate({
    description: 'Array with information on each transaction of the order.',
  }),
}).annotate({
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

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = Schema.Struct({
  id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('ratesAndBenefitsData')),
  ).annotate({ description: 'Field ID.' }),
  rateAndBenefitsIdentifiers: Schema.Array(Schema.String).annotate({
    description: 'Array with rates and benefits IDs.',
  }),
}).annotate({
  jsonSchemaExamples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }],
})

export type RatesAndBenefitsData = Schema.Schema.Type<typeof RatesAndBenefitsDataSchema>

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = Schema.Schema.Type<typeof SelectedAddressSchema>

export const SellerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Seller ID.' }),
  logo: Schema.String.annotate({ description: 'Seller logo.' }),
  name: Schema.String.annotate({ description: 'Seller name.' }),
}).annotate({ jsonSchemaExamples: [{ id: '1', logo: '', name: 'Loja do Suporte' }] })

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
}).annotate({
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
}).annotate({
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

export type StorePreferencesData = Schema.Schema.Type<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['application/json'],
})
export const ContentTypeParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['application/json'],
})
export const FHasInputInvoiceParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const OrderIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['70caf3941s6df1'],
})
export const PaymentIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['45hsfg5jkyu1384jdsfgh654sfgj1'],
})
export const ReasonParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['data-validation'],
})

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiOrdersExtendsearchOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      f_hasInputInvoice: Schema.String.check(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      f_creationDate: Schema.String.annotate({
        description: 'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
        jsonSchemaExamples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
      }),
      page: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of the page to be retrieved.',
        jsonSchemaExamples: [1],
      }),
      per_page: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of orders per page.',
        jsonSchemaExamples: [15],
      }),
      q: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Full-text search for the orders.',
          jsonSchemaExamples: ['Postman Test'],
        }),
      ),
    }),
  ),
})

export const getApiOrdersPvtDocumentOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      affiliateId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Three letter code identifying the marketplace where the order was placed.',
          jsonSchemaExamples: ['ABC'],
        }),
      ),
      allowCancellation: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether cancelation is allowed for the order.',
        }),
      ),
      allowEdition: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether edition is allowed for the order.',
        }),
      ),
      approvedBy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User that approved the order, in case of manual approval.',
          jsonSchemaExamples: ['alex@store.com'],
        }),
      ),
      authorizedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date in which the order was authorized in UTC.' }),
      ),
      callCenterOperatorData: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Call center operator data.' }),
      ),
      cancelReason: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Reason for cancelation.',
          jsonSchemaExamples: ['Stock shortage.'],
        }),
      ),
      cancelledBy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User that canceled the order.',
          jsonSchemaExamples: ['alex@store.com'],
        }),
      ),
      changesAttachment: Schema.optionalKey(ChangesAttachmentSchema),
      clientProfileData: Schema.optionalKey(ClientProfileDataSchema),
      commercialConditionData: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Commercial condition data.' }),
      ),
      creationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Creation date.',
          jsonSchemaExamples: ['2019-01-28T20:09:43+00:00'],
        }),
      ),
      customData: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Custom data.' }),
      ),
      emailTracked: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email tracked.',
          jsonSchemaExamples: ['clark.kent@example.com'],
        }),
      ),
      followUpEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Follow up email.' }),
      ),
      giftRegistryData: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Gift registry data.' }),
      ),
      hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Host name.' })),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Information pertinent to the order's invoice.",
        }),
      ),
      invoicedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date in which the order was invoiced in UTC.' }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether client is checked in.' }),
      ),
      isCompleted: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether order is completed.' }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            additionalInfo: Schema.optionalKey(
              Schema.Struct({
                brandId: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                brandName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand name.' }),
                ),
                dimension: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Dimension.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Offering type ID.' }),
                ),
              }).annotate({ description: 'Additional information.' }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array containing information on attachments.',
              }),
            ),
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability' }),
            ),
            bundleItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service identifier.',
                    }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price in cents.',
                    }),
                  ),
                  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type' })),
                }),
              ).annotate({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              }),
            ),
            detailUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Detail URL.' })),
            ean: Schema.optionalKey(
              Schema.String.annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Manual price in cents.',
              }),
            ),
            manualPriceAppliedBy: Schema.optionalKey(
              Schema.String.annotate({
                description: 'User that applied the manual price, if that is the case.',
              }),
            ),
            manufacturerCode: Schema.optionalKey(
              Schema.String.annotate({ description: 'Manufacturer code.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit' }),
            ),
            modalType: Schema.optionalKey(Schema.String.annotate({ description: 'Modal type.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.String.annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent item index.' }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.String.annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Calculated selling price in cents.',
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Selling prices.' }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Total in cents.' }),
                ),
              }).annotate({ description: 'Price information.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Raw value.' }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Value.' }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            productCategories: Schema.optionalKey(
              Schema.Struct({
                '{ID}': Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              }).annotate({
                description: 'Object, where each field is an ID from `productCategoryIds.',
              }),
            ),
            productCategoryIds: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product category IDs.' }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            productRefId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product Ref ID.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            uniqueId: Schema.optionalKey(
              Schema.String.annotate({ description: "Order's item unique ID." }),
            ),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the order.' }),
      ),
      lastChange: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date of last change.',
          jsonSchemaExamples: ['2019-02-06T20:46:11.7010747+00:00'],
        }),
      ),
      lastMessage: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Last message.' }),
      ),
      marketingData: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Marketing data.' }),
      ),
      marketplace: Schema.optionalKey(MarketplaceSchema),
      marketplaceItems: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Marketplace items.' }),
      ),
      marketplaceOrderId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the order in the marketplace.',
          jsonSchemaExamples: ['ABC-v5195004lux-01'],
        }),
      ),
      marketplaceServicesEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Marketplace endpoint for post purchase communication.',
          jsonSchemaExamples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'],
        }),
      ),
      merchantName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Merchant name.', jsonSchemaExamples: ['luxstore'] }),
      ),
      openTextField: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Open text field.' }),
      ),
      orderFormId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the shopping cart from which the order was created.',
        }),
      ),
      orderGroup: Schema.optionalKey(
        Schema.String.annotate({ description: 'Order group.', jsonSchemaExamples: ['00'] }),
      ),
      orderId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order ID.',
          jsonSchemaExamples: ['v5195004lux-01'],
        }),
      ),
      origin: Schema.optionalKey(
        Schema.String.annotate({ description: 'Origin.', jsonSchemaExamples: ['Marketplace'] }),
      ),
      packageAttachment: Schema.optionalKey(
        Schema.Struct({
          packages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cfop: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Fiscal operation code.' }),
                ),
                courier: Schema.optionalKey(Schema.String.annotate({ description: 'Courier.' })),
                courierStatus: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Courier status.' }),
                ),
                embeddedInvoice: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Embedded voice in XML.' }),
                ),
                invoiceKey: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Invoice key.' }),
                ),
                invoiceNumber: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Invoice number.' }),
                ),
                invoiceUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Invoice URL.' }),
                ),
                invoiceValue: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Invoice value in cents.',
                  }),
                ),
                issuanceDate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Issuance date.' }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Item description.' }),
                      ),
                      itemIndex: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Item index in reference to the position of the item in the `items` array.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Item price in cents.',
                        }),
                      ),
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Item quantity.',
                        }),
                      ),
                      unitMultiplier: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Item unit multiplier.' }),
                      ),
                    }),
                  ).annotate({ description: 'Information on each item in the package.' }),
                ),
                restitutions: Schema.optionalKey(
                  Schema.Struct({
                    refund: Schema.optionalKey(
                      Schema.Struct({
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              itemIndex: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Item index corresponding to the position of the item in the main `items` array.',
                                }),
                              ),
                              quantity: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Quantity.',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Information on items.' }),
                        ),
                      }).annotate({ description: 'Information on refunds.' }),
                    ),
                  }).annotate({
                    description:
                      'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                  }),
                ),
                trackingNumber: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking number.' }),
                ),
                trackingUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking URL.' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Invoice type `Output` for sales and `Input` for returns.',
                  }),
                ),
                volumes: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Quantity of packages involved in the order.',
                  }),
                ),
              }),
            ).annotate({ description: 'Information on each package.' }),
          ),
        }).annotate({ description: 'Package attachment.', jsonSchemaExamples: [{ packages: [] }] }),
      ),
      paymentData: Schema.optionalKey(PaymentDataSchema),
      ratesAndBenefitsData: Schema.optionalKey(RatesAndBenefitsDataSchema),
      roundingError: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Rounding error in cents.' }),
      ),
      salesChannel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sales channel.', jsonSchemaExamples: ['1'] }),
      ),
      sellerOrderId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Seller order ID.',
          jsonSchemaExamples: ['00-v5195004lux-01'],
        }),
      ),
      sellers: Schema.optionalKey(
        Schema.Array(SellerSchema).annotate({ description: 'Array with sellers information.' }),
      ),
      sequence: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sequence number.', jsonSchemaExamples: ['502556'] }),
      ),
      shippingData: Schema.optionalKey(ShippingDataSchema),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Status in the order workflow.',
          jsonSchemaExamples: ['invoiced'],
        }),
      ),
      statusDescription: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Status description which is displayed on the Admin panel.',
          jsonSchemaExamples: ['Faturado'],
        }),
      ),
      storePreferencesData: Schema.optionalKey(StorePreferencesDataSchema),
      totals: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: "Order's total ID.",
                jsonSchemaExamples: ['Discounts'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: "Order's total name.",
                jsonSchemaExamples: ['Discount total.'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: "Order's total value.",
                jsonSchemaExamples: [199],
              }),
            ),
          }),
        ).annotate({ description: "Information on each of the order's totals." }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Value in cents.',
          jsonSchemaExamples: [2499],
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          affiliateId: '',
          allowCancellation: false,
          allowEdition: false,
          approvedBy: null,
          authorizedDate: '2019-01-28T20:33:04+00:00',
          callCenterOperatorData: null,
          cancelReason: null,
          cancelledBy: null,
          changesAttachment: {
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
          clientProfileData: {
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
          commercialConditionData: null,
          creationDate: '2019-01-28T20:09:43.899958+00:00',
          customData: null,
          emailTracked: 'a27499cad31f42b7a771ae34f57c8358@ct.vtex.com.br',
          followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
          giftRegistryData: null,
          hostname: 'luxstore',
          invoiceData: null,
          invoicedDate: null,
          isCheckedIn: false,
          isCompleted: true,
          items: [
            {
              additionalInfo: {
                brandId: '2000023',
                brandName: 'VTEX',
                categoriesIds: '/1/',
                commercialConditionId: '5',
                dimension: { cubicweight: 0.7031, height: 15, length: 15, weight: 15, width: 15 },
                offeringInfo: null,
                offeringType: null,
                offeringTypeId: null,
                productClusterId: '135,142',
              },
              attachments: [],
              bundleItems: [],
              commission: 0,
              components: [],
              detailUrl: '/bay-max-9429485/p',
              ean: null,
              freightCommission: 0,
              id: '1234568358',
              imageUrl:
                'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
              isGift: false,
              itemAttachment: { content: {}, name: null },
              listPrice: 3290,
              lockId: '00-v5195004lux-01',
              manualPrice: null,
              measurementUnit: 'un',
              name: 'Bay Max L',
              offerings: [],
              params: [],
              parentAssemblyBinding: null,
              parentItemIndex: null,
              preSaleDate: null,
              price: 3290,
              priceDefinitions: null,
              priceTags: [],
              priceValidUntil: null,
              productId: '9429485',
              quantity: 1,
              refId: 'BIGHEROBML',
              rewardValue: 0,
              seller: '1',
              sellerSku: '1234568358',
              sellingPrice: 3290,
              shippingPrice: null,
              tax: 0,
              taxCode: null,
              uniqueId: '87F0945396994B349158C7D9C9941442',
              unitMultiplier: 1,
            },
          ],
          lastChange: '2019-02-06T20:46:11.7010747+00:00',
          lastMessage: null,
          marketingData: null,
          marketplace: {
            baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
            isCertified: null,
            name: 'luxstore',
          },
          marketplaceItems: [],
          marketplaceOrderId: '',
          marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
          merchantName: null,
          openTextField: null,
          orderFormId: 'caae7471333e403f959fa5fd66951340',
          orderGroup: null,
          orderId: 'v5195004lux-01',
          origin: 'Marketplace',
          packageAttachment: { packages: [] },
          paymentData: {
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
          ratesAndBenefitsData: { id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] },
          roundingError: 0,
          salesChannel: '1',
          sellerOrderId: '00-v5195004lux-01',
          sellers: [{ id: '1', logo: '', name: 'Loja do Suporte' }],
          sequence: '502556',
          shippingData: {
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
          status: 'handling',
          statusDescription: 'Preparando Entrega',
          storePreferencesData: {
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
          totals: [
            { id: 'Items', name: 'Total dos Itens', value: 3290 },
            { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
            { id: 'Shipping', name: 'Total do Frete', value: 1160 },
            { id: 'Tax', name: 'Total da Taxa', value: 0 },
            { id: 'Change', name: 'Total das mudanças', value: -3290 },
          ],
          value: 1160,
        },
      ],
    }),
  ),
})

export const postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiOrdersPvtDocumentOrderIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Reason for cancelling the order.',
          jsonSchemaExamples: ['Unexpected stock shortage'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time when the notification was received.',
        }),
      ),
      orderId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Identification of the order in the seller.' }),
      ),
      receipt: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Protocol code generated by the update. It may be `null`.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          date: '2014-02-07T15:22:56.7612218-02:00',
          orderId: '123543123',
          receipt: '38e0e47da2934847b489216d208cfd91',
        },
      ],
    }),
  ),
})

export const postApiOrdersPvtDocumentOrderIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceNotificationRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time when the notification was received.',
        }),
      ),
      orderId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Identification of the order in the seller.' }),
      ),
      receipt: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Protocol code generated by the update. It may be `null`.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          date: '2014-02-07T15:22:56.7612218-02:00',
          orderId: '123543123',
          receipt: '38e0e47da2934847b489216d208cfd91',
        },
      ],
    }),
  ),
})

export const postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
      paymentId: Schema.String.annotate({ jsonSchemaExamples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})
