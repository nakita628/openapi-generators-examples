import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddressSchema = z
  .object({
    addressId: z.string().meta({ description: 'Address ID.' }),
    addressType: z.string().meta({ description: 'Address type.' }),
    city: z.string().meta({ description: 'Address city.' }),
    complement: z.string().meta({ description: 'Address complement.' }),
    country: z.string().meta({ description: 'Address country.' }),
    geoCoordinates: z.array(z.string()).meta({ description: 'Geolocation coordinates.' }),
    neighborhood: z.string().meta({ description: 'Address neighborhood.' }),
    number: z.string().meta({ description: 'Address number.' }),
    postalCode: z.string().meta({ description: 'Address postal code.' }),
    receiverName: z.string().meta({ description: 'Address receiver name.' }),
    reference: z.string().nullable().meta({ description: 'Address reference.' }),
    state: z.string().meta({ description: 'Address state.' }),
    street: z.string().meta({ description: 'Address street.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const BRLSchema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'BRL' })

export type BRL = z.infer<typeof BRLSchema>

export const BRL1Schema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'BRL1' })

export type BRL1 = z.infer<typeof BRL1Schema>

export const ItemsRemovedSchema = z
  .object({
    id: z.string().meta({ description: 'Id of removed item.' }),
    name: z.string().meta({ description: 'Name of removed item.' }),
    price: z.int32().meta({ description: 'Removed items price in cents.' }),
    quantity: z.int32().meta({ description: 'Quantity of items removed.' }),
    unitMultiplier: z.string().nullable().meta({ description: 'Removed item unit multiplier.' }),
  })
  .meta({
    examples: [
      { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
    ],
  })
  .meta({ ref: 'ItemsRemoved' })

export type ItemsRemoved = z.infer<typeof ItemsRemovedSchema>

export const ReceiptSchema = z
  .object({
    date: z.string().meta({ description: 'Date.' }),
    orderId: z.string().meta({ description: 'Order ID.' }),
    receipt: z.string().meta({ description: 'Receipt.' }),
  })
  .meta({
    examples: [
      {
        date: '2019-02-06T20:46:04.4003606+00:00',
        orderId: 'v5195004lux-01',
        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
      },
    ],
  })
  .meta({ ref: 'Receipt' })

export type Receipt = z.infer<typeof ReceiptSchema>

export const ChangesDatumSchema = z
  .object({
    discountValue: z.int32().meta({ description: 'Discount value in cents.' }),
    incrementValue: z.int32().meta({ description: 'Order value increment in cents.' }),
    itemsAdded: z
      .array(z.string())
      .meta({ description: 'Array with information on items added to the order.' }),
    itemsRemoved: z
      .array(ItemsRemovedSchema)
      .meta({ description: 'Array with information on items removed from the order.' }),
    reason: z.string().meta({ description: 'Change reason.' }),
    receipt: ReceiptSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'ChangesDatum' })

export type ChangesDatum = z.infer<typeof ChangesDatumSchema>

export const ChangesAttachmentSchema = z
  .object({
    changesData: z
      .array(ChangesDatumSchema)
      .meta({ description: 'Array with data on order changes.' }),
    id: z.string().meta({ description: 'Change ID.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'ChangesAttachment' })

export type ChangesAttachment = z.infer<typeof ChangesAttachmentSchema>

export const ClientProfileDataSchema = z
  .object({
    corporateDocument: z
      .string()
      .nullable()
      .meta({ description: 'Company document, in case client is corporate.' }),
    corporateName: z
      .string()
      .nullable()
      .meta({ description: 'Company name, in case client is corporate.' }),
    corporatePhone: z
      .string()
      .nullable()
      .meta({ description: 'Company telephone number, in case client is corporate.' }),
    customerClass: z.string().nullable().meta({ description: 'Customer class.' }),
    document: z.string().meta({ description: 'Client document.' }),
    documentType: z.string().meta({ description: 'Client document type.' }),
    email: z.string().meta({ description: 'Client email address.' }),
    firstName: z.string().meta({ description: 'Client first name.' }),
    id: z.string().meta({ description: 'Client ID.' }),
    isCorporate: z.boolean().meta({ description: 'Indicates whether client is corporate.' }),
    lastName: z.string().meta({ description: 'Client last name.' }),
    phone: z.string().meta({ description: 'Client telephone number.' }),
    stateInscription: z
      .string()
      .nullable()
      .meta({ description: 'Company state inscription, in case client is corporate.' }),
    tradeName: z
      .string()
      .nullable()
      .meta({ description: 'Company trade name, in case client is corporate.' }),
    userProfileId: z.string().meta({ description: 'User profile ID.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'ClientProfileData' })

export type ClientProfileData = z.infer<typeof ClientProfileDataSchema>

export const CurrencyCodeSchema = z
  .object({ BRL: BRLSchema })
  .meta({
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
  })
  .meta({ ref: 'CurrencyCode' })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const CurrencyCode1Schema = z
  .object({ BRL: BRL1Schema })
  .meta({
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
  })
  .meta({ ref: 'CurrencyCode1' })

export type CurrencyCode1 = z.infer<typeof CurrencyCode1Schema>

export const CurrencyFormatInfoSchema = z
  .object({
    CurrencyDecimalDigits: z.int32().meta({ description: 'Currency decimal digits.' }),
    CurrencyDecimalSeparator: z.string().meta({ description: 'Currency decimal separator.' }),
    CurrencyGroupSeparator: z.string().meta({ description: 'Currency group separator.' }),
    CurrencyGroupSize: z.int32().meta({ description: 'Currency group size.' }),
    StartsWithCurrencySymbol: z
      .boolean()
      .meta({ description: 'Indicates whether value representations start with currency symbol.' }),
  })
  .meta({
    examples: [
      {
        CurrencyDecimalDigits: 2,
        CurrencyDecimalSeparator: ',',
        CurrencyGroupSeparator: '.',
        CurrencyGroupSize: 3,
        StartsWithCurrencySymbol: true,
      },
    ],
  })
  .meta({ ref: 'CurrencyFormatInfo' })

export type CurrencyFormatInfo = z.infer<typeof CurrencyFormatInfoSchema>

export const DeliveryIdSchema = z
  .object({
    courierId: z.string().meta({ description: 'Courier ID.' }),
    courierName: z.string().meta({ description: 'Courier name.' }),
    dockId: z.string().meta({ description: 'Dock ID.' }),
    quantity: z.int32().meta({ description: 'Quantity.' }),
    warehouseId: z.string().meta({ description: 'Warehouse ID.' }),
  })
  .meta({
    examples: [
      {
        courierId: '197a56f',
        courierName: 'Todos os CEPS',
        dockId: '1',
        quantity: 1,
        warehouseId: '1_1',
      },
    ],
  })
  .meta({ ref: 'DeliveryId' })

export type DeliveryId = z.infer<typeof DeliveryIdSchema>

export const FulfillmentSchema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z.int32().meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Fulfillment' })

export type Fulfillment = z.infer<typeof FulfillmentSchema>

export const Marketplace1Schema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Marketplace1' })

export type Marketplace1 = z.infer<typeof Marketplace1Schema>

export const OriginSchema = z
  .object({ Fulfillment: FulfillmentSchema, Marketplace: Marketplace1Schema })
  .meta({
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
  })
  .meta({ ref: 'Origin' })

export type Origin = z.infer<typeof OriginSchema>

export const FacetsSchema = z
  .object({ currencyCode: CurrencyCodeSchema, origin: OriginSchema })
  .meta({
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
  })
  .meta({ ref: 'Facets' })

export type Facets = z.infer<typeof FacetsSchema>

export const Fulfillment1Schema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Fulfillment1' })

export type Fulfillment1 = z.infer<typeof Fulfillment1Schema>

export const Marketplace2Schema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Marketplace2' })

export type Marketplace2 = z.infer<typeof Marketplace2Schema>

export const Origin1Schema = z
  .object({ Fulfillment: Fulfillment1Schema, Marketplace: Marketplace2Schema })
  .meta({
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
  })
  .meta({ ref: 'Origin1' })

export type Origin1 = z.infer<typeof Origin1Schema>

export const Facets1Schema = z
  .object({ currencyCode: CurrencyCode1Schema, origin: Origin1Schema })
  .meta({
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
  })
  .meta({ ref: 'Facets1' })

export type Facets1 = z.infer<typeof Facets1Schema>

export const Item1Schema = z
  .object({
    itemIndex: z.string().meta({ description: 'Index of the SKU being invoiced.', examples: [67] }),
    price: z
      .int32()
      .meta({
        description:
          'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        examples: [2499],
      }),
    quantity: z
      .int32()
      .meta({ description: 'Quantity cof the SKU being invoiced.', examples: [3] }),
  })
  .meta({ examples: [{ id: '1234', price: 10000, quantity: 1 }] })
  .meta({ ref: 'Item1' })

export type Item1 = z.infer<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = z
  .object({
    cfop: z
      .string()
      .meta({ description: 'Fiscal code used in Brazil.', examples: ['6.104'] })
      .exactOptional(),
    courier: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
      })
      .exactOptional(),
    extraValue: z
      .int()
      .meta({
        description:
          'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        examples: [100],
      })
      .exactOptional(),
    invoiceKey: z.string().nullable().meta({ description: 'Invoice key.' }).exactOptional(),
    invoiceNumber: z
      .string()
      .meta({ description: 'Number that identifies the invoice.', examples: ['123456789'] }),
    invoiceUrl: z
      .string()
      .meta({
        description:
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
      })
      .exactOptional(),
    invoiceValue: z
      .string()
      .meta({
        description:
          'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        examples: [2499],
      }),
    issuedDate: z
      .string()
      .meta({
        description: 'Issuance date of the invoice in ISO format.',
        examples: ['2020-07-15'],
      }),
    items: z
      .array(Item1Schema)
      .meta({ description: 'Array containing the SKUs that are being invoiced.' }),
    trackingNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
      })
      .exactOptional(),
    trackingUrl: z
      .string()
      .nullable()
      .meta({
        description:
          'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
        examples: ['Output'],
      }),
    volumes: z
      .int()
      .meta({ description: 'Number of volumes in the invoice.', examples: [3] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InvoiceNotificationRequest' })

export type InvoiceNotificationRequest = z.infer<typeof InvoiceNotificationRequestSchema>

export const ListSchema = z
  .object({
    ShippingEstimatedDate: z.string().nullable().meta({ description: 'Shipping estimate date.' }),
    ShippingEstimatedDateMax: z
      .string()
      .nullable()
      .meta({ description: 'Maximum shipping estimate date.' }),
    ShippingEstimatedDateMin: z
      .string()
      .nullable()
      .meta({ description: 'Minimum shipping estimate date.' }),
    affiliateId: z
      .string()
      .meta({
        description: 'Three letter code indicating the marketplace in which the order was placed.',
      }),
    authorizedDate: z.string().nullable().meta({ description: 'Authorized date.' }),
    callCenterOperatorName: z
      .string()
      .nullable()
      .meta({ description: 'Call center operator name.' }),
    clientName: z.string().meta({ description: 'Client name.' }),
    creationDate: z.string().meta({ description: 'Creation date.' }),
    currencyCode: z.string().meta({ description: 'Currency code.' }),
    items: z.string().nullable().meta({ description: 'Order items.' }),
    lastMessageUnread: z.string().nullable().meta({ description: 'Last unread message.' }),
    listId: z.string().nullable().meta({ description: 'List ID.' }),
    listType: z.string().nullable().meta({ description: 'List type.' }),
    marketPlaceOrderId: z
      .string()
      .nullable()
      .meta({ description: 'ID of the order in the marketplace.' }),
    orderId: z.string().meta({ description: 'Order ID.' }),
    orderIsComplete: z.boolean().meta({ description: 'Indicates whether order is complete.' }),
    origin: z
      .string()
      .meta({ description: 'Indicates whether order is marketplace, fulfillment or chain.' }),
    paymentNames: z.string().meta({ description: 'Order payment names.' }),
    salesChannel: z.string().meta({ description: 'Sales channel.' }),
    sequence: z.string().meta({ description: 'Order sequence number.' }),
    status: z.string().meta({ description: 'Order status.' }),
    statusDescription: z.string().meta({ description: 'Order status description.' }),
    totalItems: z.int32().meta({ description: 'Total items.' }),
    totalValue: z.int32().meta({ description: 'Order total value in cents.' }),
    workflowInErrorState: z
      .boolean()
      .meta({ description: 'Indicates whether order workflow is in error state.' }),
    workflowInRetry: z.boolean().meta({ description: 'Indicates whether workflow is in retry.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const PagingSchema = z
  .object({
    currentPage: z.int32().meta({ description: 'Current returned page.' }),
    pages: z.int32().meta({ description: 'Number of pages.' }),
    perPage: z.int32().meta({ description: 'Number of items returned per page.' }),
    total: z.int32().meta({ description: 'Paging total.' }),
  })
  .meta({ examples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] })
  .meta({ ref: 'Paging' })

export type Paging = z.infer<typeof PagingSchema>

export const TotalItemsSchema = z
  .object({
    Count: z.int32().meta({ description: 'Count.' }),
    Facets: z.string().nullable().meta({ description: 'Facets.' }),
    Max: z.int32().meta({ description: 'Maximum.' }),
    Mean: z.number().meta({ description: 'Mean.' }),
    Min: z.int32().meta({ description: 'Minimum.' }),
    Missing: z.int32().meta({ description: 'Missing.' }),
    StdDev: z.number().meta({ description: 'Standard deviation.' }),
    Sum: z.int32().meta({ description: 'Sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sum of squares.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'TotalItems' })

export type TotalItems = z.infer<typeof TotalItemsSchema>

export const TotalValueSchema = z
  .object({
    Count: z.int32().meta({ description: 'Value count.' }),
    Facets: FacetsSchema,
    Max: z.int32().meta({ description: 'Value maximum.' }),
    Mean: z.number().meta({ description: 'Value mean.' }),
    Min: z.int32().meta({ description: 'Value minimum.' }),
    Missing: z.int32().meta({ description: 'Missing values.' }),
    StdDev: z.number().meta({ description: 'Values standard deviation.' }),
    Sum: z.int32().meta({ description: 'Values sum.' }),
    SumOfSquares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Values sum of squares' }),
  })
  .meta({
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
  })
  .meta({ ref: 'TotalValue' })

export type TotalValue = z.infer<typeof TotalValueSchema>

export const Stats1Schema = z
  .object({ totalItems: TotalItemsSchema, totalValue: TotalValueSchema })
  .meta({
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
  })
  .meta({ ref: 'Stats1' })

export type Stats1 = z.infer<typeof Stats1Schema>

export const StatsSchema = z
  .object({ stats: Stats1Schema })
  .meta({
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
  })
  .meta({ ref: 'Stats' })

export type Stats = z.infer<typeof StatsSchema>

export const ListOrdersSchema = z
  .object({
    facets: z.array(z.string()).meta({ description: 'Array of facets.' }),
    list: z
      .array(ListSchema)
      .meta({ description: 'Array containing information on orders listed.' }),
    paging: PagingSchema,
    stats: StatsSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'ListOrders' })

export type ListOrders = z.infer<typeof ListOrdersSchema>

export const PickupStoreInfoSchema = z
  .object({
    additionalInfo: z.string().nullable().meta({ description: 'Pickup additional information.' }),
    address: z.string().nullable().meta({ description: 'Pickup address.' }),
    dockId: z.string().nullable().meta({ description: 'Pickup dock ID.' }),
    friendlyName: z.string().nullable().meta({ description: 'Pickup friendly name.' }),
    isPickupStore: z.boolean().meta({ description: 'Indicates whether it is pickup store.' }),
  })
  .meta({
    examples: [
      {
        additionalInfo: null,
        address: null,
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
      },
    ],
  })
  .meta({ ref: 'PickupStoreInfo' })

export type PickupStoreInfo = z.infer<typeof PickupStoreInfoSchema>

export const SlaSchema = z
  .object({
    deliveryChannel: z.string().meta({ description: 'SLA delivery channel.' }),
    deliveryWindow: z.string().nullable().meta({ description: 'SLA delivery window.' }),
    id: z.string().meta({ description: 'SLA ID.' }),
    name: z.string().meta({ description: 'SLA name.' }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: z.string().nullable().meta({ description: 'SLA polygon name.' }),
    price: z.int32().meta({ description: 'SLA price in cents.' }),
    shippingEstimate: z.string().meta({ description: 'SLA shipping estimate.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Sla' })

export type Sla = z.infer<typeof SlaSchema>

export const LogisticsInfoSchema = z
  .object({
    addressId: z.string().meta({ description: 'Address ID.' }),
    deliveryChannel: z.string().meta({ description: 'Delivery channel.' }),
    deliveryCompany: z.string().meta({ description: 'Delivery company.' }),
    deliveryIds: z.array(DeliveryIdSchema).meta({ description: 'Array of delivery IDs.' }),
    deliveryWindow: z.string().nullable().meta({ description: 'Delivery window information.' }),
    itemIndex: z
      .int32()
      .meta({ description: 'Item index, matching the index in the `items` array.' }),
    listPrice: z.int32().meta({ description: 'List price in cents.' }),
    lockTTL: z.string().meta({ description: 'Reservation lasting period.' }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: z.string().nullable().meta({ description: 'Polygon name.' }),
    price: z.int32().meta({ description: 'Prince in cents.' }),
    selectedSla: z.string().meta({ description: 'Selected SLA.' }),
    sellingPrice: z.int32().meta({ description: 'Selling price in cents.' }),
    shippingEstimate: z.string().meta({ description: 'Shipping estimate.' }),
    shippingEstimateDate: z.string().meta({ description: 'Shipping estimate date.' }),
    shipsTo: z
      .array(z.string())
      .meta({
        description: 'List of countries (three letter ISO code) to which shipping is available.',
      }),
    slas: z.array(SlaSchema).meta({ description: 'Array with information on the SLAs.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'LogisticsInfo' })

export type LogisticsInfo = z.infer<typeof LogisticsInfoSchema>

export const MarketplaceSchema = z
  .object({
    baseURL: z.string().meta({ description: 'Marketplace base URL.' }),
    isCertified: z
      .string()
      .nullable()
      .meta({ description: 'Indicates whether marketplace is certified.' }),
    name: z.string().meta({ description: 'Marketplace name.' }),
  })
  .meta({
    examples: [
      {
        baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        isCertified: null,
        name: 'luxstore',
      },
    ],
  })
  .meta({ ref: 'Marketplace' })

export type Marketplace = z.infer<typeof MarketplaceSchema>

export const PaymentSchema = z
  .object({
    cardHolder: z.string().nullable().meta({ description: 'Card holder' }),
    cardNumber: z.string().nullable().meta({ description: 'Card number.' }),
    connectorResponses: z.object({}).meta({ description: 'Connector responses.' }),
    cvv2: z.string().nullable().meta({ description: 'Card verification code.' }),
    dueDate: z.string().meta({ description: 'Due date.' }),
    expireMonth: z.string().nullable().meta({ description: 'Card expiration month.' }),
    expireYear: z.string().nullable().meta({ description: 'Card expiration year.' }),
    firstDigits: z.string().nullable().meta({ description: 'Card first digits.' }),
    giftCardCaption: z.string().nullable().meta({ description: 'Gift card caption.' }),
    giftCardId: z.string().nullable().meta({ description: 'Gift card ID.' }),
    giftCardName: z.string().nullable().meta({ description: 'Gift card name.' }),
    group: z.string().meta({ description: 'Payment group.' }),
    id: z.string().meta({ description: 'Payment ID.' }),
    installments: z.int32().meta({ description: 'Payment installments.' }),
    lastDigits: z.string().nullable().meta({ description: 'Card last digits.' }),
    paymentSystem: z.string().meta({ description: 'Payment system.' }),
    paymentSystemName: z.string().meta({ description: 'Payment system name.' }),
    redemptionCode: z.string().nullable().meta({ description: 'Redemption code.' }),
    referenceValue: z
      .int32()
      .meta({ description: 'Reference value for interest calculation in cents.' }),
    tid: z.string().nullable().meta({ description: 'Payment TID.' }),
    url: z.string().meta({ description: 'Payment URL.' }),
    value: z.int32().meta({ description: 'Payment value in cents.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const TransactionSchema = z
  .object({
    isActive: z.boolean().meta({ description: 'Indicates whether transaction is active.' }),
    merchantName: z.string().meta({ description: 'Merchant name.' }),
    payments: z
      .array(PaymentSchema)
      .meta({ description: 'Array with information on each payment for the order.' }),
    transactionId: z.string().meta({ description: 'Transaction ID.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const PaymentDataSchema = z
  .object({
    transactions: z
      .array(TransactionSchema)
      .meta({ description: 'Array with information on each transaction of the order.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentData' })

export type PaymentData = z.infer<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = z
  .object({
    id: z.string().default('ratesAndBenefitsData').meta({ description: 'Field ID.' }),
    rateAndBenefitsIdentifiers: z
      .array(z.string())
      .meta({ description: 'Array with rates and benefits IDs.' }),
  })
  .meta({ examples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }] })
  .meta({ ref: 'RatesAndBenefitsData' })

export type RatesAndBenefitsData = z.infer<typeof RatesAndBenefitsDataSchema>

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = z.infer<typeof SelectedAddressSchema>

export const SellerSchema = z
  .object({
    id: z.string().meta({ description: 'Seller ID.' }),
    logo: z.string().meta({ description: 'Seller logo.' }),
    name: z.string().meta({ description: 'Seller name.' }),
  })
  .meta({ examples: [{ id: '1', logo: '', name: 'Loja do Suporte' }] })
  .meta({ ref: 'Seller' })

export type Seller = z.infer<typeof SellerSchema>

export const ShippingDataSchema = z
  .object({
    address: AddressSchema,
    id: z.string().default('shippingData').meta({ description: 'Field ID.' }),
    logisticsInfo: z
      .array(LogisticsInfoSchema)
      .meta({ description: 'Array with logistics information of each item in the order.' }),
    selectedAddresses: z
      .array(AddressSchema)
      .meta({ description: "Array of the selected addresses' information." }),
    trackingHints: z.string().nullable().meta({ description: 'Tracking hints.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'ShippingData' })

export type ShippingData = z.infer<typeof ShippingDataSchema>

export const StorePreferencesDataSchema = z
  .object({
    countryCode: z.string().meta({ description: 'Three letter ISO country code.' }),
    currencyCode: z.string().meta({ description: 'Currency code.' }),
    currencyFormatInfo: CurrencyFormatInfoSchema,
    currencyLocale: z.int32().meta({ description: 'Currency locale.' }),
    currencySymbol: z.string().meta({ description: 'Currency symbol.' }),
    timeZone: z.string().meta({ description: 'Time zone.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'StorePreferencesData' })

export type StorePreferencesData = z.infer<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = resolver(z.string().meta({ examples: ['application/json'] }))
export const ContentTypeParamsSchema = resolver(z.string().meta({ examples: ['application/json'] }))
export const FHasInputInvoiceParamsSchema = resolver(z.stringbool().default(false))
export const OrderIdParamsSchema = resolver(z.string().meta({ examples: ['70caf3941s6df1'] }))
export const PaymentIdParamsSchema = resolver(
  z.string().meta({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
)
export const ReasonParamsSchema = resolver(z.string().meta({ examples: ['data-validation'] }))

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
