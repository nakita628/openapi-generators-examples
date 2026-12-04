import { defineHandler } from 'hono/factory'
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

export type List = z.infer<typeof ListSchema>

export const PagingSchema = z
  .object({
    currentPage: z.int32().meta({ description: 'Current returned page.' }),
    pages: z.int32().meta({ description: 'Number of pages.' }),
    perPage: z.int32().meta({ description: 'Number of items returned per page.' }),
    total: z.int32().meta({ description: 'Paging total.' }),
  })
  .meta({ examples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] })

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

export type PaymentData = z.infer<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = z
  .object({
    id: z.string().default('ratesAndBenefitsData').meta({ description: 'Field ID.' }),
    rateAndBenefitsIdentifiers: z
      .array(z.string())
      .meta({ description: 'Array with rates and benefits IDs.' }),
  })
  .meta({ examples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }] })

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

export type StorePreferencesData = z.infer<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = z.string().meta({ examples: ['application/json'] })
export const ContentTypeParamsSchema = z.string().meta({ examples: ['application/json'] })
export const FHasInputInvoiceParamsSchema = z.stringbool().default(false)
export const OrderIdParamsSchema = z.string().meta({ examples: ['70caf3941s6df1'] })
export const PaymentIdParamsSchema = z
  .string()
  .meta({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] })
export const ReasonParamsSchema = z.string().meta({ examples: ['data-validation'] })

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiOrdersExtendsearchOrdersHandler = defineHandler({
  query: z.object({ f_hasInputInvoice: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    f_creationDate: z
      .string()
      .meta({
        description: 'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
        examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
      }),
    page: z.int().meta({ description: 'Number of the page to be retrieved.', examples: [1] }),
    per_page: z.int().meta({ description: 'Number of orders per page.', examples: [15] }),
    q: z
      .string()
      .meta({ description: 'Full-text search for the orders.', examples: ['Postman Test'] })
      .exactOptional(),
  }),
})

export const getApiOrdersPvtDocumentOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) }),
  query: z.object({
    reason: z
      .string()
      .meta({ examples: ['data-validation'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z
    .object({
      affiliateId: z
        .string()
        .meta({
          description: 'Three letter code identifying the marketplace where the order was placed.',
          examples: ['ABC'],
        })
        .exactOptional(),
      allowCancellation: z
        .boolean()
        .meta({ description: 'Indicates whether cancelation is allowed for the order.' })
        .exactOptional(),
      allowEdition: z
        .boolean()
        .meta({ description: 'Indicates whether edition is allowed for the order.' })
        .exactOptional(),
      approvedBy: z
        .string()
        .meta({
          description: 'User that approved the order, in case of manual approval.',
          examples: ['alex@store.com'],
        })
        .exactOptional(),
      authorizedDate: z
        .string()
        .meta({ description: 'Date in which the order was authorized in UTC.' })
        .exactOptional(),
      callCenterOperatorData: z
        .string()
        .nullable()
        .meta({ description: 'Call center operator data.' })
        .exactOptional(),
      cancelReason: z
        .string()
        .meta({ description: 'Reason for cancelation.', examples: ['Stock shortage.'] })
        .exactOptional(),
      cancelledBy: z
        .string()
        .meta({ description: 'User that canceled the order.', examples: ['alex@store.com'] })
        .exactOptional(),
      changesAttachment: ChangesAttachmentSchema.exactOptional(),
      clientProfileData: ClientProfileDataSchema.exactOptional(),
      commercialConditionData: z
        .string()
        .nullable()
        .meta({ description: 'Commercial condition data.' })
        .exactOptional(),
      creationDate: z
        .string()
        .meta({ description: 'Creation date.', examples: ['2019-01-28T20:09:43+00:00'] })
        .exactOptional(),
      customData: z.string().nullable().meta({ description: 'Custom data.' }).exactOptional(),
      emailTracked: z
        .string()
        .meta({ description: 'Email tracked.', examples: ['clark.kent@example.com'] })
        .exactOptional(),
      followUpEmail: z.string().meta({ description: 'Follow up email.' }).exactOptional(),
      giftRegistryData: z
        .string()
        .nullable()
        .meta({ description: 'Gift registry data.' })
        .exactOptional(),
      hostname: z.string().meta({ description: 'Host name.' }).exactOptional(),
      invoiceData: z
        .object({})
        .nullable()
        .meta({ description: "Information pertinent to the order's invoice." })
        .exactOptional(),
      invoicedDate: z
        .string()
        .meta({ description: 'Date in which the order was invoiced in UTC.' })
        .exactOptional(),
      isCheckedIn: z
        .boolean()
        .meta({ description: 'Indicates whether client is checked in.' })
        .exactOptional(),
      isCompleted: z
        .boolean()
        .meta({ description: 'Indicates whether order is completed.' })
        .exactOptional(),
      items: z
        .array(
          z.object({
            additionalInfo: z
              .object({
                brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                dimension: z.string().meta({ description: 'Dimension.' }).exactOptional(),
                offeringInfo: z
                  .string()
                  .meta({ description: 'Offering information.' })
                  .exactOptional(),
                offeringType: z.string().meta({ description: 'Offering type.' }).exactOptional(),
                offeringTypeId: z
                  .string()
                  .meta({ description: 'Offering type ID.' })
                  .exactOptional(),
              })
              .meta({ description: 'Additional information.' })
              .exactOptional(),
            attachments: z
              .array(z.string())
              .meta({ description: 'Array containing information on attachments.' })
              .exactOptional(),
            availability: z.string().meta({ description: 'Availability' }).exactOptional(),
            bundleItems: z
              .array(
                z.object({
                  id: z.int().meta({ description: 'Service identifier.' }).exactOptional(),
                  name: z.string().meta({ description: 'Name.' }).exactOptional(),
                  price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                  type: z.string().meta({ description: 'Type' }).exactOptional(),
                }),
              )
              .meta({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              })
              .exactOptional(),
            detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
            ean: z.string().meta({ description: 'European Article Number.' }).exactOptional(),
            id: z.string().meta({ description: 'ID.' }).exactOptional(),
            imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
            isGift: z
              .boolean()
              .meta({ description: 'Indicates whether item is a gift.' })
              .exactOptional(),
            listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
            manualPrice: z.int().meta({ description: 'Manual price in cents.' }).exactOptional(),
            manualPriceAppliedBy: z
              .string()
              .meta({ description: 'User that applied the manual price, if that is the case.' })
              .exactOptional(),
            manufacturerCode: z
              .string()
              .meta({ description: 'Manufacturer code.' })
              .exactOptional(),
            measurementUnit: z.string().meta({ description: 'Measurement unit' }).exactOptional(),
            modalType: z.string().meta({ description: 'Modal type.' }).exactOptional(),
            name: z.string().meta({ description: 'Name.' }).exactOptional(),
            parentAssemblyBinding: z
              .string()
              .meta({ description: 'Parent assembly binding.' })
              .exactOptional(),
            parentItemIndex: z.int().meta({ description: 'Parent item index.' }).exactOptional(),
            preSaleDate: z.string().meta({ description: 'Presale date.' }).exactOptional(),
            price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
            priceDefinition: z
              .object({
                calculatedSellingPrice: z
                  .int()
                  .meta({ description: 'Calculated selling price in cents.' })
                  .exactOptional(),
                sellingPrices: z
                  .array(
                    z.object({
                      quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                      value: z.int().meta({ description: 'Value in cents.' }).exactOptional(),
                    }),
                  )
                  .meta({ description: 'Selling prices.' })
                  .exactOptional(),
                total: z.int().meta({ description: 'Total in cents.' }).exactOptional(),
              })
              .meta({ description: 'Price information.' })
              .exactOptional(),
            priceTags: z
              .array(
                z.object({
                  identifier: z
                    .string()
                    .meta({ description: 'Price tag identifier.' })
                    .exactOptional(),
                  isPercentual: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Name.' }).exactOptional(),
                  rawValue: z.int().meta({ description: 'Raw value.' }).exactOptional(),
                  value: z.int().meta({ description: 'Value.' }).exactOptional(),
                }),
              )
              .meta({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              })
              .exactOptional(),
            priceValidUntil: z
              .string()
              .meta({ description: 'Price expiration date and time.' })
              .exactOptional(),
            productCategories: z
              .object({
                '{ID}': z
                  .string()
                  .meta({
                    description: 'Product category corresponding to the ID in the field key.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Object, where each field is an ID from `productCategoryIds.' })
              .exactOptional(),
            productCategoryIds: z
              .string()
              .meta({ description: 'Product category IDs.' })
              .exactOptional(),
            productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
            productRefId: z.string().meta({ description: 'Product Ref ID.' }).exactOptional(),
            quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
            refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
            rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
            seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
            sellerChain: z
              .array(z.string().meta({ description: 'Seller.' }))
              .meta({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              })
              .exactOptional(),
            sellingPrice: z
              .int()
              .meta({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              })
              .exactOptional(),
            skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
            tax: z.int().meta({ description: 'Tax value in cents.' }).exactOptional(),
            uniqueId: z.string().meta({ description: "Order's item unique ID." }).exactOptional(),
            unitMultiplier: z.int().meta({ description: 'Unit multiplier' }).exactOptional(),
          }),
        )
        .meta({ description: 'Information on each item in the order.' })
        .exactOptional(),
      lastChange: z
        .string()
        .meta({
          description: 'Date of last change.',
          examples: ['2019-02-06T20:46:11.7010747+00:00'],
        })
        .exactOptional(),
      lastMessage: z.string().nullable().meta({ description: 'Last message.' }).exactOptional(),
      marketingData: z.string().nullable().meta({ description: 'Marketing data.' }).exactOptional(),
      marketplace: MarketplaceSchema.exactOptional(),
      marketplaceItems: z
        .array(z.string())
        .meta({ description: 'Marketplace items.' })
        .exactOptional(),
      marketplaceOrderId: z
        .string()
        .meta({
          description: 'ID of the order in the marketplace.',
          examples: ['ABC-v5195004lux-01'],
        })
        .exactOptional(),
      marketplaceServicesEndpoint: z
        .string()
        .meta({
          description: 'Marketplace endpoint for post purchase communication.',
          examples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'],
        })
        .exactOptional(),
      merchantName: z
        .string()
        .meta({ description: 'Merchant name.', examples: ['luxstore'] })
        .exactOptional(),
      openTextField: z
        .string()
        .nullable()
        .meta({ description: 'Open text field.' })
        .exactOptional(),
      orderFormId: z
        .string()
        .meta({ description: 'ID of the shopping cart from which the order was created.' })
        .exactOptional(),
      orderGroup: z
        .string()
        .meta({ description: 'Order group.', examples: ['00'] })
        .exactOptional(),
      orderId: z
        .string()
        .meta({ description: 'Order ID.', examples: ['v5195004lux-01'] })
        .exactOptional(),
      origin: z
        .string()
        .meta({ description: 'Origin.', examples: ['Marketplace'] })
        .exactOptional(),
      packageAttachment: z
        .object({
          packages: z
            .array(
              z.object({
                cfop: z.string().meta({ description: 'Fiscal operation code.' }).exactOptional(),
                courier: z.string().meta({ description: 'Courier.' }).exactOptional(),
                courierStatus: z.string().meta({ description: 'Courier status.' }).exactOptional(),
                embeddedInvoice: z
                  .string()
                  .meta({ description: 'Embedded voice in XML.' })
                  .exactOptional(),
                invoiceKey: z.string().meta({ description: 'Invoice key.' }).exactOptional(),
                invoiceNumber: z.string().meta({ description: 'Invoice number.' }).exactOptional(),
                invoiceUrl: z.string().meta({ description: 'Invoice URL.' }).exactOptional(),
                invoiceValue: z
                  .int()
                  .meta({ description: 'Invoice value in cents.' })
                  .exactOptional(),
                issuanceDate: z.string().meta({ description: 'Issuance date.' }).exactOptional(),
                items: z
                  .array(
                    z.object({
                      description: z
                        .string()
                        .meta({ description: 'Item description.' })
                        .exactOptional(),
                      itemIndex: z
                        .int()
                        .meta({
                          description:
                            'Item index in reference to the position of the item in the `items` array.',
                        })
                        .exactOptional(),
                      price: z.int().meta({ description: 'Item price in cents.' }).exactOptional(),
                      quantity: z.int().meta({ description: 'Item quantity.' }).exactOptional(),
                      unitMultiplier: z
                        .number()
                        .meta({ description: 'Item unit multiplier.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Information on each item in the package.' })
                  .exactOptional(),
                restitutions: z
                  .object({
                    refund: z
                      .object({
                        items: z
                          .array(
                            z.object({
                              itemIndex: z
                                .string()
                                .meta({
                                  description:
                                    'Item index corresponding to the position of the item in the main `items` array.',
                                })
                                .exactOptional(),
                              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on items.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Information on refunds.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                  })
                  .exactOptional(),
                trackingNumber: z
                  .string()
                  .meta({ description: 'Tracking number.' })
                  .exactOptional(),
                trackingUrl: z.string().meta({ description: 'Tracking URL.' }).exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'Invoice type `Output` for sales and `Input` for returns.' })
                  .exactOptional(),
                volumes: z
                  .int()
                  .meta({ description: 'Quantity of packages involved in the order.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Information on each package.' })
            .exactOptional(),
        })
        .meta({ description: 'Package attachment.', examples: [{ packages: [] }] })
        .exactOptional(),
      paymentData: PaymentDataSchema.exactOptional(),
      ratesAndBenefitsData: RatesAndBenefitsDataSchema.exactOptional(),
      roundingError: z.int32().meta({ description: 'Rounding error in cents.' }).exactOptional(),
      salesChannel: z
        .string()
        .meta({ description: 'Sales channel.', examples: ['1'] })
        .exactOptional(),
      sellerOrderId: z
        .string()
        .meta({ description: 'Seller order ID.', examples: ['00-v5195004lux-01'] })
        .exactOptional(),
      sellers: z
        .array(SellerSchema)
        .meta({ description: 'Array with sellers information.' })
        .exactOptional(),
      sequence: z
        .string()
        .meta({ description: 'Sequence number.', examples: ['502556'] })
        .exactOptional(),
      shippingData: ShippingDataSchema.exactOptional(),
      status: z
        .string()
        .meta({ description: 'Status in the order workflow.', examples: ['invoiced'] })
        .exactOptional(),
      statusDescription: z
        .string()
        .meta({
          description: 'Status description which is displayed on the Admin panel.',
          examples: ['Faturado'],
        })
        .exactOptional(),
      storePreferencesData: StorePreferencesDataSchema.exactOptional(),
      totals: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: "Order's total ID.", examples: ['Discounts'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: "Order's total name.", examples: ['Discount total.'] })
              .exactOptional(),
            value: z
              .int32()
              .meta({ description: "Order's total value.", examples: [199] })
              .exactOptional(),
          }),
        )
        .meta({ description: "Information on each of the order's totals." })
        .exactOptional(),
      value: z
        .int32()
        .meta({ description: 'Value in cents.', examples: [2499] })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler = defineHandler({
  param: z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiOrdersPvtDocumentOrderIdCancelHandler = defineHandler({
  param: z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    reason: z
      .string()
      .meta({
        description: 'Reason for cancelling the order.',
        examples: ['Unexpected stock shortage'],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      date: z
        .string()
        .meta({ description: 'Date and time when the notification was received.' })
        .exactOptional(),
      orderId: z
        .string()
        .meta({ description: 'Identification of the order in the seller.' })
        .exactOptional(),
      receipt: z
        .string()
        .meta({ description: 'Protocol code generated by the update. It may be `null`.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          date: '2014-02-07T15:22:56.7612218-02:00',
          orderId: '123543123',
          receipt: '38e0e47da2934847b489216d208cfd91',
        },
      ],
    }),
})

export const postApiOrdersPvtDocumentOrderIdInvoicesHandler = defineHandler({
  param: z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: InvoiceNotificationRequestSchema,
  response: z
    .object({
      date: z
        .string()
        .meta({ description: 'Date and time when the notification was received.' })
        .exactOptional(),
      orderId: z
        .string()
        .meta({ description: 'Identification of the order in the seller.' })
        .exactOptional(),
      receipt: z
        .string()
        .meta({ description: 'Protocol code generated by the update. It may be `null`.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          date: '2014-02-07T15:22:56.7612218-02:00',
          orderId: '123543123',
          receipt: '38e0e47da2934847b489216d208cfd91',
        },
      ],
    }),
})

export const postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentHandler = defineHandler({
  param: z.object({
    orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
    paymentId: z.string().meta({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})
