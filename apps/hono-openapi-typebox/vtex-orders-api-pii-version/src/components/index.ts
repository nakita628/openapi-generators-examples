import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddressSchema = Type.Object(
  {
    addressId: Type.String({ description: 'Address ID.' }),
    addressType: Type.String({ description: 'Address type.' }),
    city: Type.String({ description: 'Address city.' }),
    complement: Type.String({ description: 'Address complement.' }),
    country: Type.String({ description: 'Address country.' }),
    geoCoordinates: Type.Array(Type.String(), { description: 'Geolocation coordinates.' }),
    neighborhood: Type.String({ description: 'Address neighborhood.' }),
    number: Type.String({ description: 'Address number.' }),
    postalCode: Type.String({ description: 'Address postal code.' }),
    receiverName: Type.String({ description: 'Address receiver name.' }),
    reference: Type.Union([Type.String({ description: 'Address reference.' }), Type.Null()]),
    state: Type.String({ description: 'Address state.' }),
    street: Type.String({ description: 'Address street.' }),
  },
  {
    ref: 'Address',
    examples: [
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
  },
)

export type Address = Static<typeof AddressSchema>

export const BRLSchema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'BRL',
    examples: [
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
  },
)

export type BRL = Static<typeof BRLSchema>

export const BRL1Schema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'BRL1',
    examples: [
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
  },
)

export type BRL1 = Static<typeof BRL1Schema>

export const ItemsRemovedSchema = Type.Object(
  {
    id: Type.String({ description: 'Id of removed item.' }),
    name: Type.String({ description: 'Name of removed item.' }),
    price: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Removed items price in cents.',
    }),
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of items removed.',
    }),
    unitMultiplier: Type.Union([
      Type.String({ description: 'Removed item unit multiplier.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ItemsRemoved',
    examples: [
      { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
    ],
  },
)

export type ItemsRemoved = Static<typeof ItemsRemovedSchema>

export const ReceiptSchema = Type.Object(
  {
    date: Type.String({ description: 'Date.' }),
    orderId: Type.String({ description: 'Order ID.' }),
    receipt: Type.String({ description: 'Receipt.' }),
  },
  {
    ref: 'Receipt',
    examples: [
      {
        date: '2019-02-06T20:46:04.4003606+00:00',
        orderId: 'v5195004lux-01',
        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
      },
    ],
  },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ChangesDatumSchema = Type.Object(
  {
    discountValue: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Discount value in cents.',
    }),
    incrementValue: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order value increment in cents.',
    }),
    itemsAdded: Type.Array(Type.String(), {
      description: 'Array with information on items added to the order.',
    }),
    itemsRemoved: Type.Array(ItemsRemovedSchema, {
      description: 'Array with information on items removed from the order.',
    }),
    reason: Type.String({ description: 'Change reason.' }),
    receipt: ReceiptSchema,
  },
  {
    ref: 'ChangesDatum',
    examples: [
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
  },
)

export type ChangesDatum = Static<typeof ChangesDatumSchema>

export const ChangesAttachmentSchema = Type.Object(
  {
    changesData: Type.Array(ChangesDatumSchema, {
      description: 'Array with data on order changes.',
    }),
    id: Type.String({ description: 'Change ID.' }),
  },
  {
    ref: 'ChangesAttachment',
    examples: [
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
  },
)

export type ChangesAttachment = Static<typeof ChangesAttachmentSchema>

export const ClientProfileDataSchema = Type.Object(
  {
    corporateDocument: Type.Union([
      Type.String({ description: 'Company document, in case client is corporate.' }),
      Type.Null(),
    ]),
    corporateName: Type.Union([
      Type.String({ description: 'Company name, in case client is corporate.' }),
      Type.Null(),
    ]),
    corporatePhone: Type.Union([
      Type.String({ description: 'Company telephone number, in case client is corporate.' }),
      Type.Null(),
    ]),
    customerClass: Type.Union([Type.String({ description: 'Customer class.' }), Type.Null()]),
    document: Type.String({ description: 'Client document.' }),
    documentType: Type.String({ description: 'Client document type.' }),
    email: Type.String({ description: 'Client email address.' }),
    firstName: Type.String({ description: 'Client first name.' }),
    id: Type.String({ description: 'Client ID.' }),
    isCorporate: Type.Boolean({ description: 'Indicates whether client is corporate.' }),
    lastName: Type.String({ description: 'Client last name.' }),
    phone: Type.String({ description: 'Client telephone number.' }),
    stateInscription: Type.Union([
      Type.String({ description: 'Company state inscription, in case client is corporate.' }),
      Type.Null(),
    ]),
    tradeName: Type.Union([
      Type.String({ description: 'Company trade name, in case client is corporate.' }),
      Type.Null(),
    ]),
    userProfileId: Type.String({ description: 'User profile ID.' }),
  },
  {
    ref: 'ClientProfileData',
    examples: [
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
  },
)

export type ClientProfileData = Static<typeof ClientProfileDataSchema>

export const CurrencyCodeSchema = Type.Object(
  { BRL: BRLSchema },
  {
    ref: 'CurrencyCode',
    examples: [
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
  },
)

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const CurrencyCode1Schema = Type.Object(
  { BRL: BRL1Schema },
  {
    ref: 'CurrencyCode1',
    examples: [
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
  },
)

export type CurrencyCode1 = Static<typeof CurrencyCode1Schema>

export const CurrencyFormatInfoSchema = Type.Object(
  {
    CurrencyDecimalDigits: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Currency decimal digits.',
    }),
    CurrencyDecimalSeparator: Type.String({ description: 'Currency decimal separator.' }),
    CurrencyGroupSeparator: Type.String({ description: 'Currency group separator.' }),
    CurrencyGroupSize: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Currency group size.',
    }),
    StartsWithCurrencySymbol: Type.Boolean({
      description: 'Indicates whether value representations start with currency symbol.',
    }),
  },
  {
    ref: 'CurrencyFormatInfo',
    examples: [
      {
        CurrencyDecimalDigits: 2,
        CurrencyDecimalSeparator: ',',
        CurrencyGroupSeparator: '.',
        CurrencyGroupSize: 3,
        StartsWithCurrencySymbol: true,
      },
    ],
  },
)

export type CurrencyFormatInfo = Static<typeof CurrencyFormatInfoSchema>

export const DeliveryIdSchema = Type.Object(
  {
    courierId: Type.String({ description: 'Courier ID.' }),
    courierName: Type.String({ description: 'Courier name.' }),
    dockId: Type.String({ description: 'Dock ID.' }),
    quantity: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Quantity.' }),
    warehouseId: Type.String({ description: 'Warehouse ID.' }),
  },
  {
    ref: 'DeliveryId',
    examples: [
      {
        courierId: '197a56f',
        courierName: 'Todos os CEPS',
        dockId: '1',
        quantity: 1,
        warehouseId: '1_1',
      },
    ],
  },
)

export type DeliveryId = Static<typeof DeliveryIdSchema>

export const FulfillmentSchema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Sum of squares.',
    }),
  },
  {
    ref: 'Fulfillment',
    examples: [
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
  },
)

export type Fulfillment = Static<typeof FulfillmentSchema>

export const Marketplace1Schema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'Marketplace1',
    examples: [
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
  },
)

export type Marketplace1 = Static<typeof Marketplace1Schema>

export const OriginSchema = Type.Object(
  { Fulfillment: FulfillmentSchema, Marketplace: Marketplace1Schema },
  {
    ref: 'Origin',
    examples: [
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
  },
)

export type Origin = Static<typeof OriginSchema>

export const FacetsSchema = Type.Object(
  { currencyCode: CurrencyCodeSchema, origin: OriginSchema },
  {
    ref: 'Facets',
    examples: [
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
  },
)

export type Facets = Static<typeof FacetsSchema>

export const Fulfillment1Schema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'Fulfillment1',
    examples: [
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
  },
)

export type Fulfillment1 = Static<typeof Fulfillment1Schema>

export const Marketplace2Schema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'Marketplace2',
    examples: [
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
  },
)

export type Marketplace2 = Static<typeof Marketplace2Schema>

export const Origin1Schema = Type.Object(
  { Fulfillment: Fulfillment1Schema, Marketplace: Marketplace2Schema },
  {
    ref: 'Origin1',
    examples: [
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
  },
)

export type Origin1 = Static<typeof Origin1Schema>

export const Facets1Schema = Type.Object(
  { currencyCode: CurrencyCode1Schema, origin: Origin1Schema },
  {
    ref: 'Facets1',
    examples: [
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
  },
)

export type Facets1 = Static<typeof Facets1Schema>

export const Item1Schema = Type.Object(
  {
    itemIndex: Type.String({ description: 'Index of the SKU being invoiced.', examples: [67] }),
    price: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      examples: [2499],
    }),
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity cof the SKU being invoiced.',
      examples: [3],
    }),
  },
  { ref: 'Item1', examples: [{ id: '1234', price: 10000, quantity: 1 }] },
)

export type Item1 = Static<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = Type.Object(
  {
    cfop: Type.Optional(
      Type.String({ description: 'Fiscal code used in Brazil.', examples: ['6.104'] }),
    ),
    courier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        }),
        Type.Null(),
      ]),
    ),
    extraValue: Type.Optional(
      Type.Integer({
        description:
          'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        examples: [100],
      }),
    ),
    invoiceKey: Type.Optional(
      Type.Union([Type.String({ description: 'Invoice key.' }), Type.Null()]),
    ),
    invoiceNumber: Type.String({
      description: 'Number that identifies the invoice.',
      examples: ['123456789'],
    }),
    invoiceUrl: Type.Optional(
      Type.String({
        description:
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
      }),
    ),
    invoiceValue: Type.String({
      description:
        'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      examples: [2499],
    }),
    issuedDate: Type.String({
      description: 'Issuance date of the invoice in ISO format.',
      examples: ['2020-07-15'],
    }),
    items: Type.Array(Item1Schema, {
      description: 'Array containing the SKUs that are being invoiced.',
    }),
    trackingNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        }),
        Type.Null(),
      ]),
    ),
    trackingUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.String({
      description:
        'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
      examples: ['Output'],
    }),
    volumes: Type.Optional(
      Type.Integer({ description: 'Number of volumes in the invoice.', examples: [3] }),
    ),
  },
  {
    ref: 'InvoiceNotificationRequest',
    examples: [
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
  },
)

export type InvoiceNotificationRequest = Static<typeof InvoiceNotificationRequestSchema>

export const ListSchema = Type.Object(
  {
    ShippingEstimatedDate: Type.Union([
      Type.String({ description: 'Shipping estimate date.' }),
      Type.Null(),
    ]),
    ShippingEstimatedDateMax: Type.Union([
      Type.String({ description: 'Maximum shipping estimate date.' }),
      Type.Null(),
    ]),
    ShippingEstimatedDateMin: Type.Union([
      Type.String({ description: 'Minimum shipping estimate date.' }),
      Type.Null(),
    ]),
    affiliateId: Type.String({
      description: 'Three letter code indicating the marketplace in which the order was placed.',
    }),
    authorizedDate: Type.Union([Type.String({ description: 'Authorized date.' }), Type.Null()]),
    callCenterOperatorName: Type.Union([
      Type.String({ description: 'Call center operator name.' }),
      Type.Null(),
    ]),
    clientName: Type.String({ description: 'Client name.' }),
    creationDate: Type.String({ description: 'Creation date.' }),
    currencyCode: Type.String({ description: 'Currency code.' }),
    items: Type.Union([Type.String({ description: 'Order items.' }), Type.Null()]),
    lastMessageUnread: Type.Union([
      Type.String({ description: 'Last unread message.' }),
      Type.Null(),
    ]),
    listId: Type.Union([Type.String({ description: 'List ID.' }), Type.Null()]),
    listType: Type.Union([Type.String({ description: 'List type.' }), Type.Null()]),
    marketPlaceOrderId: Type.Union([
      Type.String({ description: 'ID of the order in the marketplace.' }),
      Type.Null(),
    ]),
    orderId: Type.String({ description: 'Order ID.' }),
    orderIsComplete: Type.Boolean({ description: 'Indicates whether order is complete.' }),
    origin: Type.String({
      description: 'Indicates whether order is marketplace, fulfillment or chain.',
    }),
    paymentNames: Type.String({ description: 'Order payment names.' }),
    salesChannel: Type.String({ description: 'Sales channel.' }),
    sequence: Type.String({ description: 'Order sequence number.' }),
    status: Type.String({ description: 'Order status.' }),
    statusDescription: Type.String({ description: 'Order status description.' }),
    totalItems: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total items.',
    }),
    totalValue: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order total value in cents.',
    }),
    workflowInErrorState: Type.Boolean({
      description: 'Indicates whether order workflow is in error state.',
    }),
    workflowInRetry: Type.Boolean({ description: 'Indicates whether workflow is in retry.' }),
  },
  {
    ref: 'List',
    examples: [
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
  },
)

export type List = Static<typeof ListSchema>

export const PagingSchema = Type.Object(
  {
    currentPage: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current returned page.',
    }),
    pages: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of pages.',
    }),
    perPage: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of items returned per page.',
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Paging total.',
    }),
  },
  { ref: 'Paging', examples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] },
)

export type Paging = Static<typeof PagingSchema>

export const TotalItemsSchema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Count.' }),
    Facets: Type.Union([Type.String({ description: 'Facets.' }), Type.Null()]),
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Maximum.' }),
    Mean: Type.Number({ description: 'Mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Minimum.' }),
    Missing: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Missing.' }),
    StdDev: Type.Number({ description: 'Standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Sum.' }),
    SumOfSquares: Type.Integer({ description: 'Sum of squares.' }),
  },
  {
    ref: 'TotalItems',
    examples: [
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
  },
)

export type TotalItems = Static<typeof TotalItemsSchema>

export const TotalValueSchema = Type.Object(
  {
    Count: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Value count.' }),
    Facets: FacetsSchema,
    Max: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Value maximum.' }),
    Mean: Type.Number({ description: 'Value mean.' }),
    Min: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Value minimum.' }),
    Missing: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Missing values.',
    }),
    StdDev: Type.Number({ description: 'Values standard deviation.' }),
    Sum: Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'Values sum.' }),
    SumOfSquares: Type.Integer({ description: 'Values sum of squares' }),
  },
  {
    ref: 'TotalValue',
    examples: [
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
  },
)

export type TotalValue = Static<typeof TotalValueSchema>

export const Stats1Schema = Type.Object(
  { totalItems: TotalItemsSchema, totalValue: TotalValueSchema },
  {
    ref: 'Stats1',
    examples: [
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
  },
)

export type Stats1 = Static<typeof Stats1Schema>

export const StatsSchema = Type.Object(
  { stats: Stats1Schema },
  {
    ref: 'Stats',
    examples: [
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
  },
)

export type Stats = Static<typeof StatsSchema>

export const ListOrdersSchema = Type.Object(
  {
    facets: Type.Array(Type.String(), { description: 'Array of facets.' }),
    list: Type.Array(ListSchema, { description: 'Array containing information on orders listed.' }),
    paging: PagingSchema,
    stats: StatsSchema,
  },
  {
    ref: 'ListOrders',
    examples: [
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
  },
)

export type ListOrders = Static<typeof ListOrdersSchema>

export const PickupStoreInfoSchema = Type.Object(
  {
    additionalInfo: Type.Union([
      Type.String({ description: 'Pickup additional information.' }),
      Type.Null(),
    ]),
    address: Type.Union([Type.String({ description: 'Pickup address.' }), Type.Null()]),
    dockId: Type.Union([Type.String({ description: 'Pickup dock ID.' }), Type.Null()]),
    friendlyName: Type.Union([Type.String({ description: 'Pickup friendly name.' }), Type.Null()]),
    isPickupStore: Type.Boolean({ description: 'Indicates whether it is pickup store.' }),
  },
  {
    ref: 'PickupStoreInfo',
    examples: [
      {
        additionalInfo: null,
        address: null,
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
      },
    ],
  },
)

export type PickupStoreInfo = Static<typeof PickupStoreInfoSchema>

export const SlaSchema = Type.Object(
  {
    deliveryChannel: Type.String({ description: 'SLA delivery channel.' }),
    deliveryWindow: Type.Union([Type.String({ description: 'SLA delivery window.' }), Type.Null()]),
    id: Type.String({ description: 'SLA ID.' }),
    name: Type.String({ description: 'SLA name.' }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: Type.Union([Type.String({ description: 'SLA polygon name.' }), Type.Null()]),
    price: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SLA price in cents.',
    }),
    shippingEstimate: Type.String({ description: 'SLA shipping estimate.' }),
  },
  {
    ref: 'Sla',
    examples: [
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
  },
)

export type Sla = Static<typeof SlaSchema>

export const LogisticsInfoSchema = Type.Object(
  {
    addressId: Type.String({ description: 'Address ID.' }),
    deliveryChannel: Type.String({ description: 'Delivery channel.' }),
    deliveryCompany: Type.String({ description: 'Delivery company.' }),
    deliveryIds: Type.Array(DeliveryIdSchema, { description: 'Array of delivery IDs.' }),
    deliveryWindow: Type.Union([
      Type.String({ description: 'Delivery window information.' }),
      Type.Null(),
    ]),
    itemIndex: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Item index, matching the index in the `items` array.',
    }),
    listPrice: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'List price in cents.',
    }),
    lockTTL: Type.String({ description: 'Reservation lasting period.' }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: Type.Union([Type.String({ description: 'Polygon name.' }), Type.Null()]),
    price: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Prince in cents.',
    }),
    selectedSla: Type.String({ description: 'Selected SLA.' }),
    sellingPrice: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Selling price in cents.',
    }),
    shippingEstimate: Type.String({ description: 'Shipping estimate.' }),
    shippingEstimateDate: Type.String({ description: 'Shipping estimate date.' }),
    shipsTo: Type.Array(Type.String(), {
      description: 'List of countries (three letter ISO code) to which shipping is available.',
    }),
    slas: Type.Array(SlaSchema, { description: 'Array with information on the SLAs.' }),
  },
  {
    ref: 'LogisticsInfo',
    examples: [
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
  },
)

export type LogisticsInfo = Static<typeof LogisticsInfoSchema>

export const MarketplaceSchema = Type.Object(
  {
    baseURL: Type.String({ description: 'Marketplace base URL.' }),
    isCertified: Type.Union([
      Type.String({ description: 'Indicates whether marketplace is certified.' }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Marketplace name.' }),
  },
  {
    ref: 'Marketplace',
    examples: [
      {
        baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        isCertified: null,
        name: 'luxstore',
      },
    ],
  },
)

export type Marketplace = Static<typeof MarketplaceSchema>

export const PaymentSchema = Type.Object(
  {
    cardHolder: Type.Union([Type.String({ description: 'Card holder' }), Type.Null()]),
    cardNumber: Type.Union([Type.String({ description: 'Card number.' }), Type.Null()]),
    connectorResponses: Type.Object({}, { description: 'Connector responses.' }),
    cvv2: Type.Union([Type.String({ description: 'Card verification code.' }), Type.Null()]),
    dueDate: Type.String({ description: 'Due date.' }),
    expireMonth: Type.Union([Type.String({ description: 'Card expiration month.' }), Type.Null()]),
    expireYear: Type.Union([Type.String({ description: 'Card expiration year.' }), Type.Null()]),
    firstDigits: Type.Union([Type.String({ description: 'Card first digits.' }), Type.Null()]),
    giftCardCaption: Type.Union([Type.String({ description: 'Gift card caption.' }), Type.Null()]),
    giftCardId: Type.Union([Type.String({ description: 'Gift card ID.' }), Type.Null()]),
    giftCardName: Type.Union([Type.String({ description: 'Gift card name.' }), Type.Null()]),
    group: Type.String({ description: 'Payment group.' }),
    id: Type.String({ description: 'Payment ID.' }),
    installments: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Payment installments.',
    }),
    lastDigits: Type.Union([Type.String({ description: 'Card last digits.' }), Type.Null()]),
    paymentSystem: Type.String({ description: 'Payment system.' }),
    paymentSystemName: Type.String({ description: 'Payment system name.' }),
    redemptionCode: Type.Union([Type.String({ description: 'Redemption code.' }), Type.Null()]),
    referenceValue: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Reference value for interest calculation in cents.',
    }),
    tid: Type.Union([Type.String({ description: 'Payment TID.' }), Type.Null()]),
    url: Type.String({ description: 'Payment URL.' }),
    value: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Payment value in cents.',
    }),
  },
  {
    ref: 'Payment',
    examples: [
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
  },
)

export type Payment = Static<typeof PaymentSchema>

export const TransactionSchema = Type.Object(
  {
    isActive: Type.Boolean({ description: 'Indicates whether transaction is active.' }),
    merchantName: Type.String({ description: 'Merchant name.' }),
    payments: Type.Array(PaymentSchema, {
      description: 'Array with information on each payment for the order.',
    }),
    transactionId: Type.String({ description: 'Transaction ID.' }),
  },
  {
    ref: 'Transaction',
    examples: [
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
)

export type Transaction = Static<typeof TransactionSchema>

export const PaymentDataSchema = Type.Object(
  {
    transactions: Type.Array(TransactionSchema, {
      description: 'Array with information on each transaction of the order.',
    }),
  },
  {
    ref: 'PaymentData',
    examples: [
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
  },
)

export type PaymentData = Static<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Field ID.', default: 'ratesAndBenefitsData' })),
    rateAndBenefitsIdentifiers: Type.Array(Type.String(), {
      description: 'Array with rates and benefits IDs.',
    }),
  },
  {
    ref: 'RatesAndBenefitsData',
    examples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }],
  },
)

export type RatesAndBenefitsData = Static<typeof RatesAndBenefitsDataSchema>

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = Static<typeof SelectedAddressSchema>

export const SellerSchema = Type.Object(
  {
    id: Type.String({ description: 'Seller ID.' }),
    logo: Type.String({ description: 'Seller logo.' }),
    name: Type.String({ description: 'Seller name.' }),
  },
  { ref: 'Seller', examples: [{ id: '1', logo: '', name: 'Loja do Suporte' }] },
)

export type Seller = Static<typeof SellerSchema>

export const ShippingDataSchema = Type.Object(
  {
    address: AddressSchema,
    id: Type.Optional(Type.String({ description: 'Field ID.', default: 'shippingData' })),
    logisticsInfo: Type.Array(LogisticsInfoSchema, {
      description: 'Array with logistics information of each item in the order.',
    }),
    selectedAddresses: Type.Array(AddressSchema, {
      description: "Array of the selected addresses' information.",
    }),
    trackingHints: Type.Union([Type.String({ description: 'Tracking hints.' }), Type.Null()]),
  },
  {
    ref: 'ShippingData',
    examples: [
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
  },
)

export type ShippingData = Static<typeof ShippingDataSchema>

export const StorePreferencesDataSchema = Type.Object(
  {
    countryCode: Type.String({ description: 'Three letter ISO country code.' }),
    currencyCode: Type.String({ description: 'Currency code.' }),
    currencyFormatInfo: CurrencyFormatInfoSchema,
    currencyLocale: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Currency locale.',
    }),
    currencySymbol: Type.String({ description: 'Currency symbol.' }),
    timeZone: Type.String({ description: 'Time zone.' }),
  },
  {
    ref: 'StorePreferencesData',
    examples: [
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
  },
)

export type StorePreferencesData = Static<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const FHasInputInvoiceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const OrderIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['70caf3941s6df1'] })),
)
export const PaymentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] })),
)
export const ReasonParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['data-validation'] })),
)

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
