import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.object({
    addressId: v.pipe(v.string(), v.description('Address ID.')),
    addressType: v.pipe(v.string(), v.description('Address type.')),
    city: v.pipe(v.string(), v.description('Address city.')),
    complement: v.pipe(v.string(), v.description('Address complement.')),
    country: v.pipe(v.string(), v.description('Address country.')),
    geoCoordinates: v.pipe(v.array(v.string()), v.description('Geolocation coordinates.')),
    neighborhood: v.pipe(v.string(), v.description('Address neighborhood.')),
    number: v.pipe(v.string(), v.description('Address number.')),
    postalCode: v.pipe(v.string(), v.description('Address postal code.')),
    receiverName: v.pipe(v.string(), v.description('Address receiver name.')),
    reference: v.pipe(v.nullable(v.string()), v.description('Address reference.')),
    state: v.pipe(v.string(), v.description('Address state.')),
    street: v.pipe(v.string(), v.description('Address street.')),
  }),
  v.metadata({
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
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const BRLSchema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type BRL = v.InferOutput<typeof BRLSchema>

export const BRL1Schema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type BRL1 = v.InferOutput<typeof BRL1Schema>

export const ItemsRemovedSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Id of removed item.')),
    name: v.pipe(v.string(), v.description('Name of removed item.')),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Removed items price in cents.'),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity of items removed.'),
    ),
    unitMultiplier: v.pipe(v.nullable(v.string()), v.description('Removed item unit multiplier.')),
  }),
  v.metadata({
    examples: [
      { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
    ],
  }),
)

export type ItemsRemoved = v.InferOutput<typeof ItemsRemovedSchema>

export const ReceiptSchema = v.pipe(
  v.object({
    date: v.pipe(v.string(), v.description('Date.')),
    orderId: v.pipe(v.string(), v.description('Order ID.')),
    receipt: v.pipe(v.string(), v.description('Receipt.')),
  }),
  v.metadata({
    examples: [
      {
        date: '2019-02-06T20:46:04.4003606+00:00',
        orderId: 'v5195004lux-01',
        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
      },
    ],
  }),
)

export type Receipt = v.InferOutput<typeof ReceiptSchema>

export const ChangesDatumSchema = v.pipe(
  v.object({
    discountValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Discount value in cents.'),
    ),
    incrementValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order value increment in cents.'),
    ),
    itemsAdded: v.pipe(
      v.array(v.string()),
      v.description('Array with information on items added to the order.'),
    ),
    itemsRemoved: v.pipe(
      v.array(ItemsRemovedSchema),
      v.description('Array with information on items removed from the order.'),
    ),
    reason: v.pipe(v.string(), v.description('Change reason.')),
    receipt: ReceiptSchema,
  }),
  v.metadata({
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
  }),
)

export type ChangesDatum = v.InferOutput<typeof ChangesDatumSchema>

export const ChangesAttachmentSchema = v.pipe(
  v.object({
    changesData: v.pipe(
      v.array(ChangesDatumSchema),
      v.description('Array with data on order changes.'),
    ),
    id: v.pipe(v.string(), v.description('Change ID.')),
  }),
  v.metadata({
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
  }),
)

export type ChangesAttachment = v.InferOutput<typeof ChangesAttachmentSchema>

export const ClientProfileDataSchema = v.pipe(
  v.object({
    corporateDocument: v.pipe(
      v.nullable(v.string()),
      v.description('Company document, in case client is corporate.'),
    ),
    corporateName: v.pipe(
      v.nullable(v.string()),
      v.description('Company name, in case client is corporate.'),
    ),
    corporatePhone: v.pipe(
      v.nullable(v.string()),
      v.description('Company telephone number, in case client is corporate.'),
    ),
    customerClass: v.pipe(v.nullable(v.string()), v.description('Customer class.')),
    document: v.pipe(v.string(), v.description('Client document.')),
    documentType: v.pipe(v.string(), v.description('Client document type.')),
    email: v.pipe(v.string(), v.description('Client email address.')),
    firstName: v.pipe(v.string(), v.description('Client first name.')),
    id: v.pipe(v.string(), v.description('Client ID.')),
    isCorporate: v.pipe(v.boolean(), v.description('Indicates whether client is corporate.')),
    lastName: v.pipe(v.string(), v.description('Client last name.')),
    phone: v.pipe(v.string(), v.description('Client telephone number.')),
    stateInscription: v.pipe(
      v.nullable(v.string()),
      v.description('Company state inscription, in case client is corporate.'),
    ),
    tradeName: v.pipe(
      v.nullable(v.string()),
      v.description('Company trade name, in case client is corporate.'),
    ),
    userProfileId: v.pipe(v.string(), v.description('User profile ID.')),
  }),
  v.metadata({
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
  }),
)

export type ClientProfileData = v.InferOutput<typeof ClientProfileDataSchema>

export const CurrencyCodeSchema = v.pipe(
  v.object({ BRL: BRLSchema }),
  v.metadata({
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
  }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const CurrencyCode1Schema = v.pipe(
  v.object({ BRL: BRL1Schema }),
  v.metadata({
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
  }),
)

export type CurrencyCode1 = v.InferOutput<typeof CurrencyCode1Schema>

export const CurrencyFormatInfoSchema = v.pipe(
  v.object({
    CurrencyDecimalDigits: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Currency decimal digits.'),
    ),
    CurrencyDecimalSeparator: v.pipe(v.string(), v.description('Currency decimal separator.')),
    CurrencyGroupSeparator: v.pipe(v.string(), v.description('Currency group separator.')),
    CurrencyGroupSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Currency group size.'),
    ),
    StartsWithCurrencySymbol: v.pipe(
      v.boolean(),
      v.description('Indicates whether value representations start with currency symbol.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        CurrencyDecimalDigits: 2,
        CurrencyDecimalSeparator: ',',
        CurrencyGroupSeparator: '.',
        CurrencyGroupSize: 3,
        StartsWithCurrencySymbol: true,
      },
    ],
  }),
)

export type CurrencyFormatInfo = v.InferOutput<typeof CurrencyFormatInfoSchema>

export const DeliveryIdSchema = v.pipe(
  v.object({
    courierId: v.pipe(v.string(), v.description('Courier ID.')),
    courierName: v.pipe(v.string(), v.description('Courier name.')),
    dockId: v.pipe(v.string(), v.description('Dock ID.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity.'),
    ),
    warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
  }),
  v.metadata({
    examples: [
      {
        courierId: '197a56f',
        courierName: 'Todos os CEPS',
        dockId: '1',
        quantity: 1,
        warehouseId: '1_1',
      },
    ],
  }),
)

export type DeliveryId = v.InferOutput<typeof DeliveryIdSchema>

export const FulfillmentSchema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Fulfillment = v.InferOutput<typeof FulfillmentSchema>

export const Marketplace1Schema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Marketplace1 = v.InferOutput<typeof Marketplace1Schema>

export const OriginSchema = v.pipe(
  v.object({ Fulfillment: FulfillmentSchema, Marketplace: Marketplace1Schema }),
  v.metadata({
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
  }),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const FacetsSchema = v.pipe(
  v.object({ currencyCode: CurrencyCodeSchema, origin: OriginSchema }),
  v.metadata({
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
  }),
)

export type Facets = v.InferOutput<typeof FacetsSchema>

export const Fulfillment1Schema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Fulfillment1 = v.InferOutput<typeof Fulfillment1Schema>

export const Marketplace2Schema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Marketplace2 = v.InferOutput<typeof Marketplace2Schema>

export const Origin1Schema = v.pipe(
  v.object({ Fulfillment: Fulfillment1Schema, Marketplace: Marketplace2Schema }),
  v.metadata({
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
  }),
)

export type Origin1 = v.InferOutput<typeof Origin1Schema>

export const Facets1Schema = v.pipe(
  v.object({ currencyCode: CurrencyCode1Schema, origin: Origin1Schema }),
  v.metadata({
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
  }),
)

export type Facets1 = v.InferOutput<typeof Facets1Schema>

export const Item1Schema = v.pipe(
  v.object({
    itemIndex: v.pipe(
      v.string(),
      v.description('Index of the SKU being invoiced.'),
      v.metadata({ examples: [67] }),
    ),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      ),
      v.metadata({ examples: [2499] }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity cof the SKU being invoiced.'),
      v.metadata({ examples: [3] }),
    ),
  }),
  v.metadata({ examples: [{ id: '1234', price: 10000, quantity: 1 }] }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = v.pipe(
  v.object({
    cfop: v.optional(
      v.pipe(
        v.string(),
        v.description('Fiscal code used in Brazil.'),
        v.metadata({ examples: ['6.104'] }),
      ),
    ),
    courier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
      ),
    ),
    extraValue: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    invoiceKey: v.optional(v.pipe(v.nullable(v.string()), v.description('Invoice key.'))),
    invoiceNumber: v.pipe(
      v.string(),
      v.description('Number that identifies the invoice.'),
      v.metadata({ examples: ['123456789'] }),
    ),
    invoiceUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
        ),
      ),
    ),
    invoiceValue: v.pipe(
      v.string(),
      v.description(
        'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      ),
      v.metadata({ examples: [2499] }),
    ),
    issuedDate: v.pipe(
      v.string(),
      v.description('Issuance date of the invoice in ISO format.'),
      v.metadata({ examples: ['2020-07-15'] }),
    ),
    items: v.pipe(
      v.array(Item1Schema),
      v.description('Array containing the SKUs that are being invoiced.'),
    ),
    trackingNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
      ),
    ),
    trackingUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
      ),
      v.metadata({ examples: ['Output'] }),
    ),
    volumes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of volumes in the invoice.'),
        v.metadata({ examples: [3] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type InvoiceNotificationRequest = v.InferOutput<typeof InvoiceNotificationRequestSchema>

export const ListSchema = v.pipe(
  v.object({
    ShippingEstimatedDate: v.pipe(v.nullable(v.string()), v.description('Shipping estimate date.')),
    ShippingEstimatedDateMax: v.pipe(
      v.nullable(v.string()),
      v.description('Maximum shipping estimate date.'),
    ),
    ShippingEstimatedDateMin: v.pipe(
      v.nullable(v.string()),
      v.description('Minimum shipping estimate date.'),
    ),
    affiliateId: v.pipe(
      v.string(),
      v.description('Three letter code indicating the marketplace in which the order was placed.'),
    ),
    authorizedDate: v.pipe(v.nullable(v.string()), v.description('Authorized date.')),
    callCenterOperatorName: v.pipe(
      v.nullable(v.string()),
      v.description('Call center operator name.'),
    ),
    clientName: v.pipe(v.string(), v.description('Client name.')),
    creationDate: v.pipe(v.string(), v.description('Creation date.')),
    currencyCode: v.pipe(v.string(), v.description('Currency code.')),
    items: v.pipe(v.nullable(v.string()), v.description('Order items.')),
    lastMessageUnread: v.pipe(v.nullable(v.string()), v.description('Last unread message.')),
    listId: v.pipe(v.nullable(v.string()), v.description('List ID.')),
    listType: v.pipe(v.nullable(v.string()), v.description('List type.')),
    marketPlaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description('ID of the order in the marketplace.'),
    ),
    orderId: v.pipe(v.string(), v.description('Order ID.')),
    orderIsComplete: v.pipe(v.boolean(), v.description('Indicates whether order is complete.')),
    origin: v.pipe(
      v.string(),
      v.description('Indicates whether order is marketplace, fulfillment or chain.'),
    ),
    paymentNames: v.pipe(v.string(), v.description('Order payment names.')),
    salesChannel: v.pipe(v.string(), v.description('Sales channel.')),
    sequence: v.pipe(v.string(), v.description('Order sequence number.')),
    status: v.pipe(v.string(), v.description('Order status.')),
    statusDescription: v.pipe(v.string(), v.description('Order status description.')),
    totalItems: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total items.'),
    ),
    totalValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order total value in cents.'),
    ),
    workflowInErrorState: v.pipe(
      v.boolean(),
      v.description('Indicates whether order workflow is in error state.'),
    ),
    workflowInRetry: v.pipe(v.boolean(), v.description('Indicates whether workflow is in retry.')),
  }),
  v.metadata({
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
  }),
)

export type List = v.InferOutput<typeof ListSchema>

export const PagingSchema = v.pipe(
  v.object({
    currentPage: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Current returned page.'),
    ),
    pages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of pages.'),
    ),
    perPage: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items returned per page.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Paging total.'),
    ),
  }),
  v.metadata({ examples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const TotalItemsSchema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count.'),
    ),
    Facets: v.pipe(v.nullable(v.string()), v.description('Facets.')),
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sum of squares.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type TotalItems = v.InferOutput<typeof TotalItemsSchema>

export const TotalValueSchema = v.pipe(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value count.'),
    ),
    Facets: FacetsSchema,
    Max: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value maximum.'),
    ),
    Mean: v.pipe(v.number(), v.description('Value mean.')),
    Min: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value minimum.'),
    ),
    Missing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Missing values.'),
    ),
    StdDev: v.pipe(v.number(), v.description('Values standard deviation.')),
    Sum: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Values sum.'),
    ),
    SumOfSquares: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Values sum of squares'),
    ),
  }),
  v.metadata({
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
  }),
)

export type TotalValue = v.InferOutput<typeof TotalValueSchema>

export const Stats1Schema = v.pipe(
  v.object({ totalItems: TotalItemsSchema, totalValue: TotalValueSchema }),
  v.metadata({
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
  }),
)

export type Stats1 = v.InferOutput<typeof Stats1Schema>

export const StatsSchema = v.pipe(
  v.object({ stats: Stats1Schema }),
  v.metadata({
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
  }),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const ListOrdersSchema = v.pipe(
  v.object({
    facets: v.pipe(v.array(v.string()), v.description('Array of facets.')),
    list: v.pipe(
      v.array(ListSchema),
      v.description('Array containing information on orders listed.'),
    ),
    paging: PagingSchema,
    stats: StatsSchema,
  }),
  v.metadata({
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
  }),
)

export type ListOrders = v.InferOutput<typeof ListOrdersSchema>

export const PickupStoreInfoSchema = v.pipe(
  v.object({
    additionalInfo: v.pipe(v.nullable(v.string()), v.description('Pickup additional information.')),
    address: v.pipe(v.nullable(v.string()), v.description('Pickup address.')),
    dockId: v.pipe(v.nullable(v.string()), v.description('Pickup dock ID.')),
    friendlyName: v.pipe(v.nullable(v.string()), v.description('Pickup friendly name.')),
    isPickupStore: v.pipe(v.boolean(), v.description('Indicates whether it is pickup store.')),
  }),
  v.metadata({
    examples: [
      {
        additionalInfo: null,
        address: null,
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
      },
    ],
  }),
)

export type PickupStoreInfo = v.InferOutput<typeof PickupStoreInfoSchema>

export const SlaSchema = v.pipe(
  v.object({
    deliveryChannel: v.pipe(v.string(), v.description('SLA delivery channel.')),
    deliveryWindow: v.pipe(v.nullable(v.string()), v.description('SLA delivery window.')),
    id: v.pipe(v.string(), v.description('SLA ID.')),
    name: v.pipe(v.string(), v.description('SLA name.')),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: v.pipe(v.nullable(v.string()), v.description('SLA polygon name.')),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SLA price in cents.'),
    ),
    shippingEstimate: v.pipe(v.string(), v.description('SLA shipping estimate.')),
  }),
  v.metadata({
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
  }),
)

export type Sla = v.InferOutput<typeof SlaSchema>

export const LogisticsInfoSchema = v.pipe(
  v.object({
    addressId: v.pipe(v.string(), v.description('Address ID.')),
    deliveryChannel: v.pipe(v.string(), v.description('Delivery channel.')),
    deliveryCompany: v.pipe(v.string(), v.description('Delivery company.')),
    deliveryIds: v.pipe(v.array(DeliveryIdSchema), v.description('Array of delivery IDs.')),
    deliveryWindow: v.pipe(v.nullable(v.string()), v.description('Delivery window information.')),
    itemIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Item index, matching the index in the `items` array.'),
    ),
    listPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('List price in cents.'),
    ),
    lockTTL: v.pipe(v.string(), v.description('Reservation lasting period.')),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: v.pipe(v.nullable(v.string()), v.description('Polygon name.')),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Prince in cents.'),
    ),
    selectedSla: v.pipe(v.string(), v.description('Selected SLA.')),
    sellingPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Selling price in cents.'),
    ),
    shippingEstimate: v.pipe(v.string(), v.description('Shipping estimate.')),
    shippingEstimateDate: v.pipe(v.string(), v.description('Shipping estimate date.')),
    shipsTo: v.pipe(
      v.array(v.string()),
      v.description('List of countries (three letter ISO code) to which shipping is available.'),
    ),
    slas: v.pipe(v.array(SlaSchema), v.description('Array with information on the SLAs.')),
  }),
  v.metadata({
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
  }),
)

export type LogisticsInfo = v.InferOutput<typeof LogisticsInfoSchema>

export const MarketplaceSchema = v.pipe(
  v.object({
    baseURL: v.pipe(v.string(), v.description('Marketplace base URL.')),
    isCertified: v.pipe(
      v.nullable(v.string()),
      v.description('Indicates whether marketplace is certified.'),
    ),
    name: v.pipe(v.string(), v.description('Marketplace name.')),
  }),
  v.metadata({
    examples: [
      {
        baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        isCertified: null,
        name: 'luxstore',
      },
    ],
  }),
)

export type Marketplace = v.InferOutput<typeof MarketplaceSchema>

export const PaymentSchema = v.pipe(
  v.object({
    cardHolder: v.pipe(v.nullable(v.string()), v.description('Card holder')),
    cardNumber: v.pipe(v.nullable(v.string()), v.description('Card number.')),
    connectorResponses: v.pipe(v.object({}), v.description('Connector responses.')),
    cvv2: v.pipe(v.nullable(v.string()), v.description('Card verification code.')),
    dueDate: v.pipe(v.string(), v.description('Due date.')),
    expireMonth: v.pipe(v.nullable(v.string()), v.description('Card expiration month.')),
    expireYear: v.pipe(v.nullable(v.string()), v.description('Card expiration year.')),
    firstDigits: v.pipe(v.nullable(v.string()), v.description('Card first digits.')),
    giftCardCaption: v.pipe(v.nullable(v.string()), v.description('Gift card caption.')),
    giftCardId: v.pipe(v.nullable(v.string()), v.description('Gift card ID.')),
    giftCardName: v.pipe(v.nullable(v.string()), v.description('Gift card name.')),
    group: v.pipe(v.string(), v.description('Payment group.')),
    id: v.pipe(v.string(), v.description('Payment ID.')),
    installments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment installments.'),
    ),
    lastDigits: v.pipe(v.nullable(v.string()), v.description('Card last digits.')),
    paymentSystem: v.pipe(v.string(), v.description('Payment system.')),
    paymentSystemName: v.pipe(v.string(), v.description('Payment system name.')),
    redemptionCode: v.pipe(v.nullable(v.string()), v.description('Redemption code.')),
    referenceValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Reference value for interest calculation in cents.'),
    ),
    tid: v.pipe(v.nullable(v.string()), v.description('Payment TID.')),
    url: v.pipe(v.string(), v.description('Payment URL.')),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment value in cents.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const TransactionSchema = v.pipe(
  v.object({
    isActive: v.pipe(v.boolean(), v.description('Indicates whether transaction is active.')),
    merchantName: v.pipe(v.string(), v.description('Merchant name.')),
    payments: v.pipe(
      v.array(PaymentSchema),
      v.description('Array with information on each payment for the order.'),
    ),
    transactionId: v.pipe(v.string(), v.description('Transaction ID.')),
  }),
  v.metadata({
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
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const PaymentDataSchema = v.pipe(
  v.object({
    transactions: v.pipe(
      v.array(TransactionSchema),
      v.description('Array with information on each transaction of the order.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentData = v.InferOutput<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.optional(v.string(), 'ratesAndBenefitsData'), v.description('Field ID.')),
    rateAndBenefitsIdentifiers: v.pipe(
      v.array(v.string()),
      v.description('Array with rates and benefits IDs.'),
    ),
  }),
  v.metadata({ examples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }] }),
)

export type RatesAndBenefitsData = v.InferOutput<typeof RatesAndBenefitsDataSchema>

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = v.InferOutput<typeof SelectedAddressSchema>

export const SellerSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Seller ID.')),
    logo: v.pipe(v.string(), v.description('Seller logo.')),
    name: v.pipe(v.string(), v.description('Seller name.')),
  }),
  v.metadata({ examples: [{ id: '1', logo: '', name: 'Loja do Suporte' }] }),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const ShippingDataSchema = v.pipe(
  v.object({
    address: AddressSchema,
    id: v.pipe(v.optional(v.string(), 'shippingData'), v.description('Field ID.')),
    logisticsInfo: v.pipe(
      v.array(LogisticsInfoSchema),
      v.description('Array with logistics information of each item in the order.'),
    ),
    selectedAddresses: v.pipe(
      v.array(AddressSchema),
      v.description("Array of the selected addresses' information."),
    ),
    trackingHints: v.pipe(v.nullable(v.string()), v.description('Tracking hints.')),
  }),
  v.metadata({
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
  }),
)

export type ShippingData = v.InferOutput<typeof ShippingDataSchema>

export const StorePreferencesDataSchema = v.pipe(
  v.object({
    countryCode: v.pipe(v.string(), v.description('Three letter ISO country code.')),
    currencyCode: v.pipe(v.string(), v.description('Currency code.')),
    currencyFormatInfo: CurrencyFormatInfoSchema,
    currencyLocale: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Currency locale.'),
    ),
    currencySymbol: v.pipe(v.string(), v.description('Currency symbol.')),
    timeZone: v.pipe(v.string(), v.description('Time zone.')),
  }),
  v.metadata({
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
  }),
)

export type StorePreferencesData = v.InferOutput<typeof StorePreferencesDataSchema>

export const AcceptParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['application/json'] }))
export const ContentTypeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['application/json'] }),
)
export const FHasInputInvoiceParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.metadata({ type: 'boolean' }),
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'false',
  ),
  v.metadata({ default: false }),
)
export const OrderIdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] }))
export const PaymentIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
)
export const ReasonParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiOrdersExtendsearchOrdersHandler = defineHandler({
  query: v.object({
    f_hasInputInvoice: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.object({
    f_creationDate: v.pipe(
      v.string(),
      v.description('Concatened value sufix {{creationDate}} and range date in Timestamp format.'),
      v.metadata({
        examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
      }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of the page to be retrieved.'),
      v.metadata({ examples: [1] }),
    ),
    per_page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of orders per page.'),
      v.metadata({ examples: [15] }),
    ),
    q: v.optional(
      v.pipe(
        v.string(),
        v.description('Full-text search for the orders.'),
        v.metadata({ examples: ['Postman Test'] }),
      ),
    ),
  }),
})

export const getApiOrdersPvtDocumentOrderIdHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
  query: v.partial(
    v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
  ),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        affiliateId: v.pipe(
          v.string(),
          v.description(
            'Three letter code identifying the marketplace where the order was placed.',
          ),
          v.metadata({ examples: ['ABC'] }),
        ),
        allowCancellation: v.pipe(
          v.boolean(),
          v.description('Indicates whether cancelation is allowed for the order.'),
        ),
        allowEdition: v.pipe(
          v.boolean(),
          v.description('Indicates whether edition is allowed for the order.'),
        ),
        approvedBy: v.pipe(
          v.string(),
          v.description('User that approved the order, in case of manual approval.'),
          v.metadata({ examples: ['alex@store.com'] }),
        ),
        authorizedDate: v.pipe(
          v.string(),
          v.description('Date in which the order was authorized in UTC.'),
        ),
        callCenterOperatorData: v.pipe(
          v.nullable(v.string()),
          v.description('Call center operator data.'),
        ),
        cancelReason: v.pipe(
          v.string(),
          v.description('Reason for cancelation.'),
          v.metadata({ examples: ['Stock shortage.'] }),
        ),
        cancelledBy: v.pipe(
          v.string(),
          v.description('User that canceled the order.'),
          v.metadata({ examples: ['alex@store.com'] }),
        ),
        changesAttachment: ChangesAttachmentSchema,
        clientProfileData: ClientProfileDataSchema,
        commercialConditionData: v.pipe(
          v.nullable(v.string()),
          v.description('Commercial condition data.'),
        ),
        creationDate: v.pipe(
          v.string(),
          v.description('Creation date.'),
          v.metadata({ examples: ['2019-01-28T20:09:43+00:00'] }),
        ),
        customData: v.pipe(v.nullable(v.string()), v.description('Custom data.')),
        emailTracked: v.pipe(
          v.string(),
          v.description('Email tracked.'),
          v.metadata({ examples: ['clark.kent@example.com'] }),
        ),
        followUpEmail: v.pipe(v.string(), v.description('Follow up email.')),
        giftRegistryData: v.pipe(v.nullable(v.string()), v.description('Gift registry data.')),
        hostname: v.pipe(v.string(), v.description('Host name.')),
        invoiceData: v.pipe(
          v.nullable(v.object({})),
          v.description("Information pertinent to the order's invoice."),
        ),
        invoicedDate: v.pipe(
          v.string(),
          v.description('Date in which the order was invoiced in UTC.'),
        ),
        isCheckedIn: v.pipe(v.boolean(), v.description('Indicates whether client is checked in.')),
        isCompleted: v.pipe(v.boolean(), v.description('Indicates whether order is completed.')),
        items: v.pipe(
          v.array(
            v.partial(
              v.object({
                additionalInfo: v.pipe(
                  v.partial(
                    v.object({
                      brandId: v.pipe(v.string(), v.description('Brand ID.')),
                      brandName: v.pipe(v.string(), v.description('Brand name.')),
                      dimension: v.pipe(v.string(), v.description('Dimension.')),
                      offeringInfo: v.pipe(v.string(), v.description('Offering information.')),
                      offeringType: v.pipe(v.string(), v.description('Offering type.')),
                      offeringTypeId: v.pipe(v.string(), v.description('Offering type ID.')),
                    }),
                  ),
                  v.description('Additional information.'),
                ),
                attachments: v.pipe(
                  v.array(v.string()),
                  v.description('Array containing information on attachments.'),
                ),
                availability: v.pipe(v.string(), v.description('Availability')),
                bundleItems: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Service identifier.'),
                        ),
                        name: v.pipe(v.string(), v.description('Name.')),
                        price: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Price in cents.'),
                        ),
                        type: v.pipe(v.string(), v.description('Type')),
                      }),
                    ),
                  ),
                  v.description(
                    'Information on services sold along with the SKU. Example: a gift package.',
                  ),
                ),
                detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                ean: v.pipe(v.string(), v.description('European Article Number.')),
                id: v.pipe(v.string(), v.description('ID.')),
                imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                isGift: v.pipe(v.boolean(), v.description('Indicates whether item is a gift.')),
                listPrice: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('List price in cents.'),
                ),
                manualPrice: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Manual price in cents.'),
                ),
                manualPriceAppliedBy: v.pipe(
                  v.string(),
                  v.description('User that applied the manual price, if that is the case.'),
                ),
                manufacturerCode: v.pipe(v.string(), v.description('Manufacturer code.')),
                measurementUnit: v.pipe(v.string(), v.description('Measurement unit')),
                modalType: v.pipe(v.string(), v.description('Modal type.')),
                name: v.pipe(v.string(), v.description('Name.')),
                parentAssemblyBinding: v.pipe(
                  v.string(),
                  v.description('Parent assembly binding.'),
                ),
                parentItemIndex: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Parent item index.'),
                ),
                preSaleDate: v.pipe(v.string(), v.description('Presale date.')),
                price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price in cents.')),
                priceDefinition: v.pipe(
                  v.partial(
                    v.object({
                      calculatedSellingPrice: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Calculated selling price in cents.'),
                      ),
                      sellingPrices: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              quantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Quantity.'),
                              ),
                              value: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Value in cents.'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Selling prices.'),
                      ),
                      total: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total in cents.'),
                      ),
                    }),
                  ),
                  v.description('Price information.'),
                ),
                priceTags: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        identifier: v.pipe(v.string(), v.description('Price tag identifier.')),
                        isPercentual: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether price tag value is applied through a percentage.',
                          ),
                        ),
                        name: v.pipe(v.string(), v.description('Name.')),
                        rawValue: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Raw value.'),
                        ),
                        value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Value.')),
                      }),
                    ),
                  ),
                  v.description(
                    'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  ),
                ),
                priceValidUntil: v.pipe(
                  v.string(),
                  v.description('Price expiration date and time.'),
                ),
                productCategories: v.pipe(
                  v.partial(
                    v.object({
                      '{ID}': v.pipe(
                        v.string(),
                        v.description('Product category corresponding to the ID in the field key.'),
                      ),
                    }),
                  ),
                  v.description('Object, where each field is an ID from `productCategoryIds.'),
                ),
                productCategoryIds: v.pipe(v.string(), v.description('Product category IDs.')),
                productId: v.pipe(v.string(), v.description('Product ID.')),
                productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quantity.')),
                refId: v.pipe(v.string(), v.description('Ref ID.')),
                rewardValue: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Reward value in cents.'),
                ),
                seller: v.pipe(v.string(), v.description('Seller.')),
                sellerChain: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Seller.'))),
                  v.description(
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  ),
                ),
                sellingPrice: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  ),
                ),
                skuName: v.pipe(v.string(), v.description('SKU name.')),
                tax: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax value in cents.')),
                uniqueId: v.pipe(v.string(), v.description("Order's item unique ID.")),
                unitMultiplier: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unit multiplier'),
                ),
              }),
            ),
          ),
          v.description('Information on each item in the order.'),
        ),
        lastChange: v.pipe(
          v.string(),
          v.description('Date of last change.'),
          v.metadata({ examples: ['2019-02-06T20:46:11.7010747+00:00'] }),
        ),
        lastMessage: v.pipe(v.nullable(v.string()), v.description('Last message.')),
        marketingData: v.pipe(v.nullable(v.string()), v.description('Marketing data.')),
        marketplace: MarketplaceSchema,
        marketplaceItems: v.pipe(v.array(v.string()), v.description('Marketplace items.')),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description('ID of the order in the marketplace.'),
          v.metadata({ examples: ['ABC-v5195004lux-01'] }),
        ),
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.description('Marketplace endpoint for post purchase communication.'),
          v.metadata({ examples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'] }),
        ),
        merchantName: v.pipe(
          v.string(),
          v.description('Merchant name.'),
          v.metadata({ examples: ['luxstore'] }),
        ),
        openTextField: v.pipe(v.nullable(v.string()), v.description('Open text field.')),
        orderFormId: v.pipe(
          v.string(),
          v.description('ID of the shopping cart from which the order was created.'),
        ),
        orderGroup: v.pipe(
          v.string(),
          v.description('Order group.'),
          v.metadata({ examples: ['00'] }),
        ),
        orderId: v.pipe(
          v.string(),
          v.description('Order ID.'),
          v.metadata({ examples: ['v5195004lux-01'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description('Origin.'),
          v.metadata({ examples: ['Marketplace'] }),
        ),
        packageAttachment: v.pipe(
          v.partial(
            v.object({
              packages: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      cfop: v.pipe(v.string(), v.description('Fiscal operation code.')),
                      courier: v.pipe(v.string(), v.description('Courier.')),
                      courierStatus: v.pipe(v.string(), v.description('Courier status.')),
                      embeddedInvoice: v.pipe(v.string(), v.description('Embedded voice in XML.')),
                      invoiceKey: v.pipe(v.string(), v.description('Invoice key.')),
                      invoiceNumber: v.pipe(v.string(), v.description('Invoice number.')),
                      invoiceUrl: v.pipe(v.string(), v.description('Invoice URL.')),
                      invoiceValue: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Invoice value in cents.'),
                      ),
                      issuanceDate: v.pipe(v.string(), v.description('Issuance date.')),
                      items: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              description: v.pipe(v.string(), v.description('Item description.')),
                              itemIndex: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Item index in reference to the position of the item in the `items` array.',
                                ),
                              ),
                              price: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Item price in cents.'),
                              ),
                              quantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Item quantity.'),
                              ),
                              unitMultiplier: v.pipe(
                                v.number(),
                                v.description('Item unit multiplier.'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Information on each item in the package.'),
                      ),
                      restitutions: v.pipe(
                        v.partial(
                          v.object({
                            refund: v.pipe(
                              v.partial(
                                v.object({
                                  items: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          itemIndex: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Item index corresponding to the position of the item in the main `items` array.',
                                            ),
                                          ),
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Quantity.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on items.'),
                                  ),
                                }),
                              ),
                              v.description('Information on refunds.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                        ),
                      ),
                      trackingNumber: v.pipe(v.string(), v.description('Tracking number.')),
                      trackingUrl: v.pipe(v.string(), v.description('Tracking URL.')),
                      type: v.pipe(
                        v.string(),
                        v.description('Invoice type `Output` for sales and `Input` for returns.'),
                      ),
                      volumes: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Quantity of packages involved in the order.'),
                      ),
                    }),
                  ),
                ),
                v.description('Information on each package.'),
              ),
            }),
          ),
          v.description('Package attachment.'),
          v.metadata({ examples: [{ packages: [] }] }),
        ),
        paymentData: PaymentDataSchema,
        ratesAndBenefitsData: RatesAndBenefitsDataSchema,
        roundingError: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Rounding error in cents.'),
        ),
        salesChannel: v.pipe(
          v.string(),
          v.description('Sales channel.'),
          v.metadata({ examples: ['1'] }),
        ),
        sellerOrderId: v.pipe(
          v.string(),
          v.description('Seller order ID.'),
          v.metadata({ examples: ['00-v5195004lux-01'] }),
        ),
        sellers: v.pipe(v.array(SellerSchema), v.description('Array with sellers information.')),
        sequence: v.pipe(
          v.string(),
          v.description('Sequence number.'),
          v.metadata({ examples: ['502556'] }),
        ),
        shippingData: ShippingDataSchema,
        status: v.pipe(
          v.string(),
          v.description('Status in the order workflow.'),
          v.metadata({ examples: ['invoiced'] }),
        ),
        statusDescription: v.pipe(
          v.string(),
          v.description('Status description which is displayed on the Admin panel.'),
          v.metadata({ examples: ['Faturado'] }),
        ),
        storePreferencesData: StorePreferencesDataSchema,
        totals: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description("Order's total ID."),
                  v.metadata({ examples: ['Discounts'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description("Order's total name."),
                  v.metadata({ examples: ['Discount total.'] }),
                ),
                value: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description("Order's total value."),
                  v.metadata({ examples: [199] }),
                ),
              }),
            ),
          ),
          v.description("Information on each of the order's totals."),
        ),
        value: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Value in cents.'),
          v.metadata({ examples: [2499] }),
        ),
      }),
    ),
    v.metadata({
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
  ),
})

export const postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiOrdersPvtDocumentOrderIdCancelHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.partial(
    v.object({
      reason: v.pipe(
        v.string(),
        v.description('Reason for cancelling the order.'),
        v.metadata({ examples: ['Unexpected stock shortage'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          v.string(),
          v.description('Date and time when the notification was received.'),
        ),
        orderId: v.pipe(v.string(), v.description('Identification of the order in the seller.')),
        receipt: v.pipe(
          v.string(),
          v.description('Protocol code generated by the update. It may be `null`.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: InvoiceNotificationRequestSchema,
  response: v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          v.string(),
          v.description('Date and time when the notification was received.'),
        ),
        orderId: v.pipe(v.string(), v.description('Identification of the order in the seller.')),
        receipt: v.pipe(
          v.string(),
          v.description('Protocol code generated by the update. It may be `null`.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
    paymentId: v.pipe(v.string(), v.metadata({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] })),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})
