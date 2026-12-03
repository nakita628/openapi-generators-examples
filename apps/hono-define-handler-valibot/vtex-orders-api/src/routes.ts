import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddLogRequestSchema = v.pipe(
  v.object({ message: v.string(), source: v.string() }),
  v.metadata({ examples: [{ message: 'Teste add interactions', source: 'Postman' }] }),
)

export type AddLogRequest = v.InferOutput<typeof AddLogRequestSchema>

export const DimensionSchema = v.pipe(
  v.object({
    cubicweight: v.pipe(v.number(), v.description("Item's cubic weight.")),
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's height."),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's length."),
    ),
    weight: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's weight."),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's width."),
    ),
  }),
  v.metadata({
    examples: [{ cubicweight: 0.7031, height: 15, length: 15, weight: 15, width: 15 }],
  }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const AdditionalInfoSchema = v.pipe(
  v.object({
    brandId: v.pipe(v.string(), v.description("Item's brand ID.")),
    brandName: v.pipe(v.string(), v.description("Item's brand name.")),
    categoriesIds: v.pipe(v.string(), v.description("Item's category ID.")),
    commercialConditionId: v.pipe(v.string(), v.description('Commercial conditions ID.')),
    dimension: DimensionSchema,
    offeringInfo: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Information about services related to the item. For example: guarantee or installation.',
      ),
    ),
    offeringType: v.pipe(v.nullable(v.string()), v.description('Offering type.')),
    offeringTypeId: v.pipe(v.nullable(v.string()), v.description('Offering type ID.')),
    productClusterId: v.pipe(
      v.string(),
      v.description('All product clusters related to the item.'),
    ),
  }),
  v.description('Additional information about the item.'),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type AdditionalInfo = v.InferOutput<typeof AdditionalInfoSchema>

export const AddressSchema = v.pipe(
  v.object({
    addressId: v.pipe(v.string(), v.description('Shipping address ID.')),
    addressType: v.pipe(
      v.string(),
      v.description('Type of address. For example, `Residential` or `Pickup`, among others.'),
    ),
    city: v.pipe(v.string(), v.description('City of the shipping address.')),
    complement: v.pipe(
      v.string(),
      v.description('Complement to the shipping address when it applies.'),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
      ),
    ),
    entityId: v.pipe(v.nullable(v.string()), v.description('Shipping address entity ID.')),
    geoCoordinates: v.pipe(
      v.array(v.string()),
      v.description('Array with two numbers with geocoordinates, first longitude then latitude.'),
    ),
    neighborhood: v.pipe(v.string(), v.description('Neighborhood of the shipping address.')),
    number: v.pipe(
      v.string(),
      v.description('Number of the building, house or apartment in the shipping address.'),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal code of the shipping address.')),
    receiverName: v.pipe(
      v.string(),
      v.description('Name of the person who is going to receive the order.'),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description('Complement to help locate the shipping address, in case of delivery.'),
    ),
    state: v.pipe(v.string(), v.description('State of the shipping address.')),
    street: v.pipe(v.string(), v.description('Street of the shipping address.')),
    versionId: v.pipe(v.nullable(v.string()), v.description('Shipping address version ID.')),
  }),
  v.description('Shipping address details.'),
  v.metadata({
    examples: [
      {
        addressId: '-1425945657910',
        addressType: 'residential',
        city: 'Rio de Janeiro',
        complement: '3',
        country: 'BRA',
        entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
        geoCoordinates: [],
        neighborhood: 'Botafogo',
        number: '300',
        postalCode: '22250-040',
        receiverName: 'Rodrigo Cunha',
        reference: null,
        state: 'RJ',
        street: 'Praia de Botafogo',
        versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
      },
    ],
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const BRLSchema = v.pipe(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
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
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    id: v.pipe(v.string(), v.description('SKU ID of the item removed from the order.')),
    name: v.pipe(v.string(), v.description('Name of the item removed from the order.')),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total amount of items removed from the order.'),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity of items removed from the order.'),
    ),
    unitMultiplier: v.pipe(
      v.nullable(v.string()),
      v.description('Unit multiplier of the item removed from the order.'),
    ),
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
    date: v.pipe(v.string(), v.description('Date when the receipt was created.')),
    orderId: v.pipe(v.string(), v.description('ID of the order.')),
    receipt: v.pipe(v.string(), v.description("Receipt's unique identifier code.")),
  }),
  v.description('Information about the receipt for changed orders.'),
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
      v.description('Order change discount value.'),
    ),
    incrementValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order change increment value.'),
    ),
    itemsAdded: v.pipe(v.array(v.string()), v.description('List of items added to the order.')),
    itemsRemoved: v.pipe(
      v.array(ItemsRemovedSchema),
      v.description('List of items removed from the order.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'Text explaining why there was a change in the order. This information may be shown to the customer in the UI or transactional emails.',
      ),
    ),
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
    changesData: v.pipe(v.array(ChangesDatumSchema), v.description('Order change details.')),
    id: v.pipe(v.string(), v.description('Object ID, the expect value is `changeAttachment`.')),
  }),
  v.description('Information about changes in the order.'),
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
      v.description('If the customer is a legal entity, here goes the corporate document.'),
    ),
    corporateName: v.pipe(
      v.nullable(v.string()),
      v.description('If the customer is a legal entity, here goes the corporate name.'),
    ),
    corporatePhone: v.pipe(
      v.nullable(v.string()),
      v.description("If the customer is a legal entity, here goes the corpany's phone number."),
    ),
    customerClass: v.pipe(
      v.nullable(v.string()),
      v.description('Identification of the class the customer belongs to.'),
    ),
    document: v.pipe(
      v.string(),
      v.description('Document identification code informed by the customer.'),
    ),
    documentType: v.pipe(
      v.string(),
      v.description('Type of the document informed by the customer.'),
    ),
    email: v.pipe(v.string(), v.description("Customer's email.")),
    firstName: v.pipe(v.string(), v.description("Customer's first name.")),
    id: v.pipe(v.string(), v.description('Object ID, the expected value is `clientProfileData`.')),
    isCorporate: v.pipe(
      v.boolean(),
      v.description(
        'The value is `true` when the customer is a legal entity and `false` when not.',
      ),
    ),
    lastName: v.pipe(v.string(), v.description("Customer's last name.")),
    phone: v.pipe(v.string(), v.description("Customers's phone number.")),
    stateInscription: v.pipe(
      v.nullable(v.string()),
      v.description('If the customer is a legal entity, here goes the state inscription.'),
    ),
    tradeName: v.pipe(
      v.nullable(v.string()),
      v.description('If the customer is a legal entity, here goes the trade name.'),
    ),
    userProfileId: v.pipe(v.string(), v.description('Customer user profile ID.')),
  }),
  v.description("Object with information on the client's profile."),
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

export const CommititemfeedorderstatusRequestSchema = v.pipe(
  v.object({
    handles: v.pipe(v.array(v.string()), v.description('List of item handles to commit')),
  }),
  v.metadata({
    examples: [
      {
        handles: [
          'AQEBSM/bSqonHYtx+UrHdbuJ0i7M9yMbI2jtYwMIPdEc4BenuneaCTC9VEJ3dgAy1XtfQvHBvgwZTO8LvGObIKNqiKXDZiMKY25vK+pblZEqf1pWdLMugu5XoHA5ZAd4IcBcXrBcrlr1GU8uvPEBoVLOsVBP9IAxIZkkeEedIDg3K6GPyEXVuPlTEYb/0OCunEGxWF+AZ1frFdXh7ulORTcuqO5oDlBGbpD+QYzCmF4mUZtQ0VVWh9icM1QBVh6PlJ0D/lfwnJKWpBn3jf8c+DTm7sD7wb1Lcz9uWMLhDtPwvH9vue4MvKU9sCahEQe7K5jWuwwb54szGbFKdfcACsTSQ9WlyBfMdbV83c27k68G3cnaBFExkC1MLHHE9UzpQ6l4s43BT4k95ocgMXffnj/HMUYXn+OCvlvjytY59x1OCRE=',
        ],
      },
    ],
  }),
)

export type CommititemfeedorderstatusRequest = v.InferOutput<
  typeof CommititemfeedorderstatusRequestSchema
>

export const ConfirmitemfeedorderstatusRequestSchema = v.pipe(
  v.object({ commitToken: v.string() }),
  v.metadata({
    examples: [
      {
        commitToken:
          'Marketplace##{"Receipt":"+eXJYhj5rDqHa28+XUcfebDO4pve3TvMpPlW0ivc5STyE/40J6wxooXgBF8LZ9CdhZkFJnMYBVDwPwQtNEoZQrVtErDB2Yq2zs16QqsJuYxSrQtBfl9rMfmkO5orB9oDHSpvwL6DjDzcuJeQBBNxono/m4F6BloJEsk9BmuTmPaRI+7xsrN5Oeg8NPUoNSnsT983JPr1B+Y+TbbFjC1R8ZkvFHGVfti1QbhOwmYWTHPG08YMqla+Qwh7kUONLBXPqporF/CcqJo5YVTSu2uBcCuXkUo+OH9uUTn6hHkUROo=","PublisheId":"C0111A50CEB244E59C95422870127A4F","PublisheId_Item":"C0111A50CEB244E59C95422870127A4F","EventId":"0dc05b6b-48a5-4f03-975a-a69fb6550aaa","LastSendOverwrite":null}',
      },
    ],
  }),
)

export type ConfirmitemfeedorderstatusRequest = v.InferOutput<
  typeof ConfirmitemfeedorderstatusRequestSchema
>

export const ConnectorResponsesSchema = v.pipe(
  v.object({
    Message: v.pipe(
      v.nullable(v.string()),
      v.description("Information about the connector's responses."),
    ),
    ReturnCode: v.pipe(v.nullable(v.string()), v.description('Connector return code.')),
    Tid: v.pipe(v.string(), v.description('Connector transaction ID.')),
    authId: v.pipe(v.string(), v.description('Connector authorization ID.')),
  }),
  v.metadata({
    examples: [{ Message: null, ReturnCode: null, Tid: '101770752', authId: '170852' }],
  }),
)

export type ConnectorResponses = v.InferOutput<typeof ConnectorResponsesSchema>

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
      v.description('Quantity of currency decimal digits.'),
    ),
    CurrencyDecimalSeparator: v.pipe(
      v.string(),
      v.description('Defines what currency decimal separator will be applied.'),
    ),
    CurrencyGroupSeparator: v.pipe(
      v.string(),
      v.description('Defines what currency group separator will be applied.'),
    ),
    CurrencyGroupSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Defines how many characters will be grouped.'),
    ),
    StartsWithCurrencySymbol: v.pipe(
      v.boolean(),
      v.description(
        'Defines if all prices will be initiated with the currency symbol (`true`) or not (`false`).',
      ),
    ),
  }),
  v.description('Object with currency format details.'),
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
    accountCarrierName: v.pipe(
      v.string(),
      v.description(
        "Name of the account's [carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE).",
      ),
    ),
    courierId: v.pipe(
      v.string(),
      v.description(
        "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE)'s ID.",
      ),
    ),
    courierName: v.pipe(v.string(), v.description("Carrier's name.")),
    dockId: v.pipe(
      v.string(),
      v.description(
        'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj).',
      ),
    ),
    kitItemDetails: v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Information about [kits](https://help.vtex.com/tutorial/what-is-a-kit--5ov5s3eHM4AqAAgqWwoc28), if there are any.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity of items.'),
    ),
    warehouseId: v.pipe(
      v.string(),
      v.description(
        'ID of the [warehouse](https://help.vtex.com/tutorial/warehouse--6oIxvsVDTtGpO7y6zwhGpb).',
      ),
    ),
  }),
  v.description('Information about delivery IDs.'),
  v.metadata({
    examples: [
      {
        accountCarrierName: 'recorrenciaqa',
        courierId: '197a56f',
        courierName: 'Todos os CEPS',
        dockId: '1',
        kitItemDetails: [],
        quantity: 1,
        warehouseId: '1_1',
      },
    ],
  }),
)

export type DeliveryId = v.InferOutput<typeof DeliveryIdSchema>

export const EventSchema = v.pipe(
  v.object({ city: v.string(), date: v.string(), description: v.string(), state: v.string() }),
  v.metadata({
    examples: [
      {
        city: 'Rio de Janeiro',
        date: '2015-06-23',
        description: 'Coletado pela transportadora',
        state: 'RJ',
      },
    ],
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ExportCompletedResponseSchema = v.pipe(
  v.object({
    cancelled: v.pipe(
      v.boolean(),
      v.description('If the export request was cancelled (`true`) or not (`false`).'),
    ),
    completedDate: v.pipe(v.string(), v.description('Order export process completed date.')),
    dateOfRequest: v.pipe(v.string(), v.description('Order export request date.')),
    email: v.pipe(v.string(), v.description('Order export requester email.')),
    filter: v.pipe(v.string(), v.description('Order export request filter.')),
    hostUri: v.pipe(v.string(), v.description('Host URL.')),
    id: v.pipe(v.string(), v.description('Order export request ID.')),
    instanceId: v.pipe(v.string(), v.description('Instance ID.')),
    lasUpdateTime: v.pipe(v.string(), v.description('Order export process update time.')),
    linkToDownload: v.pipe(v.string(), v.description('Link to order export download.')),
    publishId: v.pipe(v.string(), v.description('Order export publish ID.')),
    query: v.pipe(v.string(), v.description('Order export request filter query.')),
    rowNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order export total rows.'),
    ),
    rowsProcessed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order export total processed rows.'),
    ),
    startDate: v.pipe(v.string(), v.description('Order export process start date.')),
    utcTime: v.pipe(v.string(), v.description('UTC time.')),
  }),
  v.metadata({
    examples: [
      {
        cancelled: false,
        completedDate: '2017-05-10T18:31:35.5530698+00:00',
        dateOfRequest: '2017-05-10T18:31:28.3984674+00:00',
        email: 'renan.servare@vtex.com.br',
        filter: 'generateCsv=true&orderBy=creationDate%2cdesc&page=1&utc=-0300',
        hostUri: 'http://accountname.vtexcommercestable.com.br/',
        id: 'a83d6d30-a52a-4706-9fc9-e2e7c1841acb',
        instanceId: 'i-0b359c34e40c3f281',
        lasUpdateTime: '2017-05-10T18:31:35.5250685+00:00',
        linkToDownload:
          'http://accountname.vtexcommercestable.com.br/api/oms/pub/636300378883984674/report?AWSAccessKeyId=ASIAJM7A43QHIYFHFSMQ&Expires=1494527496&x-amz-security-token=FQoDYXdzEHsaDBnJIX7Yxf7j6gEuTCK3A3AS4wJiFF97%2FpIGtq4rpqA2F7CqU0g%2BIhPPdD%2FaqnF9TKxX1%2BSj4JloO%2F54XdgL3VZyb%2B76Z0FrOZAYnGZvuE%2FMB4KUz1d4NKFOh0sFt%2FxzYFrBOLvMO%2F%2FW3LMG%2FuyiHecP9pYceVysntj41jJeRcLG%2BRBN4Z69TQBQrUp%2FOS%2FOaJFssVvF6olk5WjK9gYxBDpUUiOQvyAIdhmRKiMfhfOSdT%2FgrPG06YGJE18lm4kIThxH3aqE1k2pl3gVd250QRFzGrFRCPgylnlm5C9xEFf2Mr794Dc2I2ki5GCR8Vhxwgi3rlCvI4G8R1PIXcwG7YfFyzb%2BgKUYCsAcvUschtbpWm5ahXZsJG2FioeFIzHbd3xQ5I2yjV9lrKyUiQHjxsyX7Z0dd7YkKkclmOR85wrhgxHLLpOrM021lYNbm1K9a%2FfPjIOxhMt3a1dgkwNaIJmgxnY3n%2FDgNSJsDpYEpckx9tNqbcuCEJYLC54fmbOH%2B3Nip%2Fks3X%2FBmvzo2iB79Y5cucIEkl9wFeKr9kqw5t5u4ciFf%2F4opHnT85eHZm3POEYsD9XxcIHUrlYyLbMawaFwBgklp6oo7LDNyAU%3D&Signature=%2BFGUxl8zViIqttg5f5y%2F9tbAQhw%3D',
        publishId: '263fd533551e445caceec991385ef610',
        query:
          '{"Queries":[{"Quoted":true,"FieldName":"InstanceId","FieldValue":"263FD533551E445CACEEC991385EF610"},{"Quoted":true,"FieldName":"OrderIsComplete","FieldValue":"True"}],"Oper":"AND"}',
        rowNumber: 8,
        rowsProcessed: 8,
        startDate: '2017-05-10T18:31:27.4043359+00:00',
        utcTime: '-0300',
      },
    ],
  }),
)

export type ExportCompletedResponse = v.InferOutput<typeof ExportCompletedResponseSchema>

export const ExportInProgressResponseSchema = v.pipe(
  v.object({
    cancelled: v.pipe(
      v.boolean(),
      v.description('If the export request was cancelled (`true`) or not (`false`).'),
    ),
    completedDate: v.pipe(v.string(), v.description('Order export process completed date.')),
    dateOfRequest: v.pipe(v.string(), v.description('Order export request date.')),
    email: v.pipe(v.string(), v.description('Order export requester email.')),
    filter: v.pipe(v.string(), v.description('Order export request filter.')),
    hostUri: v.pipe(v.string(), v.description('Host URL.')),
    id: v.pipe(v.string(), v.description('Order export request ID.')),
    instanceId: v.pipe(v.string(), v.description('Instance ID.')),
    lasUpdateTime: v.pipe(v.string(), v.description('Order export process update time.')),
    linkToDownload: v.pipe(v.string(), v.description('Link to order export download.')),
    publishId: v.pipe(v.string(), v.description('Order export publish ID.')),
    query: v.pipe(v.string(), v.description('Order export request filter query.')),
    rowNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order export total rows.'),
    ),
    rowsProcessed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order export total processed rows.'),
    ),
    startDate: v.pipe(v.string(), v.description('Order export process start date.')),
    utcTime: v.pipe(v.string(), v.description('UTC time.')),
  }),
  v.metadata({
    examples: [
      {
        cancelled: false,
        completedDate: '2022-05-10T16:21:30.7714518+00:00',
        dateOfRequest: '2017-05-10T16:21:31.7452567+00:00',
        email: 'renan.servare@vtex.com.br',
        filter: 'generateCsv=true&orderBy=creationDate%2cdesc&page=1&utc=-0300',
        hostUri: 'http://accountname.vtexcommercestable.com.br/',
        id: 'b7bdafba-2456-4aba-9bc0-1d598df685bd',
        instanceId: 'i-0a3b7a89f1fe13ba9',
        lasUpdateTime: '2017-05-10T16:21:30.7714518+00:00',
        linkToDownload:
          'http://accountname.vtexcommercestable.com.br/api/oms/pub/636300378883984674/report?AWSAccessKeyId=ASIAJM7A43QHIYFHFSMQ&Expires=1494527496&x-amz-security-token=FQoDYXdzEHsaDBnJIX7Yxf7j6gEuTCK3A',
        publishId: '263fd533551e445caceec991385ef610',
        query:
          '{"Queries":[{"Quoted":true,"FieldName":"InstanceId","FieldValue":"263FD533551E445CACEEC991385EF610"},{"Quoted":true,"FieldName":"OrderIsComplete","FieldValue":"True"}],"Oper":"AND"}',
        rowNumber: 0,
        rowsProcessed: 0,
        startDate: '2017-05-10T16:21:30.7714518+00:00',
        utcTime: '-0300',
      },
    ],
  }),
)

export type ExportInProgressResponse = v.InferOutput<typeof ExportInProgressResponseSchema>

export const FulfillmentSchema = v.pipe(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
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
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.nullable(v.string()),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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

export const FeedFilterSchema = v.pipe(
  v.object({
    disableSingleFire: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
      ),
    ),
    expression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is set to `FromOrders`.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "List of order statuses that should be included in the feed. This should only be used in case `type` is set to `FromWorkflow`. The status event will be removed, if it can't deliver a message more than 100 times, 4 days progressively. \r\n\r\n**Status available to filter** \r\n\r\n- order-created \n\r\n- on-order-completed \n\r\n- on-order-completed-ffm \n\r\n- payment-pending \n\r\n- waiting-for-order-authorization \n\r\n- approve-payment \n\r\n- payment-approved \n\r\n- request-cancel \n\r\n- waiting-for-seller-decision \n\r\n- waiting-ffmt-authorization \n\r\n- waiting-for-authorization \n\r\n- waiting-for-manual-authorization \n\r\n- authorize-fulfillment \n\r\n- order-create-error \n\r\n- order-creation-error \n\r\n- window-to-cancel \n\r\n- window-to-change-seller \n\r\n- waiting-for-mkt-authorization \n\r\n- waiting-seller-handling \n\r\n- ready-for-handling \n\r\n- start-handling \n\r\n- handling \n\r\n- invoice-after-cancellation-deny \n\r\n- order-accepted \n\r\n- invoice \n\r\n- invoiced \n\r\n- replaced \n\r\n- cancellation-requested \n\r\n- cancel \n\r\n- canceled",
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.string(), 'FromWorkflow'),
      v.description(
        'Determines what orders appear in the feed and how they are filtered. There are two possible values:\n\r\n\r-`FromWorkflow`: the feed will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field described below.\n\r\n\r-`FromOrders`: the feed gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field described below.',
      ),
    ),
  }),
  v.description('Object with type and status that will filter feed orders.'),
)

export type FeedFilter = v.InferOutput<typeof FeedFilterSchema>

export const QueueSchema = v.pipe(
  v.object({
    MessageRetentionPeriodInSeconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Maximum life span of an order update in the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
      ),
      v.metadata({ examples: [3456000] }),
    ),
    visibilityTimeoutInSeconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Period of time for which an item becomes invisible after it has been [retrieved](https://developers.vtex.com/vtex-rest-api/reference/feed-v3#getfeedorderstatus1). Measured in seconds.',
      ),
      v.metadata({ examples: [250] }),
    ),
  }),
  v.description('Object with information about timeout and message retention.'),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const FeedConfigurationRequestSchema = v.object({
  filter: FeedFilterSchema,
  queue: QueueSchema,
})

export type FeedConfigurationRequest = v.InferOutput<typeof FeedConfigurationRequestSchema>

export const FromSchema = v.pipe(
  v.object({
    aliasMaskType: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Conversation tracker mask type.'),
      v.metadata({ examples: [0] }),
    ),
    conversationRelatedTo: v.pipe(
      v.string(),
      v.description('Related order ID.'),
      v.metadata({ examples: ['1305371685465-01'] }),
    ),
    conversationSubject: v.pipe(
      v.string(),
      v.description('Conversation subject.'),
      v.metadata({ examples: ['oms'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description("Sender's email."),
      v.metadata({ examples: ['noreply@store.com.br'] }),
    ),
    emailAlias: v.pipe(
      v.string(),
      v.description('Sender transactional tracker email.'),
      v.metadata({ examples: ['64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("Sender's name."),
      v.metadata({ examples: ['no reply'] }),
    ),
    role: v.pipe(
      v.nullable(v.string()),
      v.description('If it is a client or null, for transactional emails.'),
      v.metadata({ examples: ['null'] }),
    ),
  }),
  v.description('Conversation sender.'),
  v.metadata({
    examples: [
      {
        aliasMaskType: 0,
        conversationRelatedTo: '1305371685465-01',
        conversationSubject: 'oms',
        email: 'noreply@store.com.br',
        emailAlias: 'noreply@vtexcommerce.com.br-9814872b.ct.store.com.br',
        name: 'no reply',
        role: 'null',
      },
    ],
  }),
)

export type From = v.InferOutput<typeof FromSchema>

export const ToSchema = v.pipe(
  v.object({
    aliasMaskType: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Conversation tracker mask type.'),
      v.metadata({ examples: [0] }),
    ),
    conversationRelatedTo: v.pipe(
      v.string(),
      v.description('Related order ID.'),
      v.metadata({ examples: ['1305371685465-01'] }),
    ),
    conversationSubject: v.pipe(
      v.string(),
      v.description('Conversation subject.'),
      v.metadata({ examples: ['oms'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description("Receiver's email."),
      v.metadata({ examples: ['customer.name@email.com'] }),
    ),
    emailAlias: v.pipe(
      v.string(),
      v.description('Sender transactional tracker email.'),
      v.metadata({ examples: ['64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("Receiver's name."),
      v.metadata({ examples: ['Mary John'] }),
    ),
    role: v.pipe(
      v.string(),
      v.description('If it is a customer or null, for transactional emails.'),
      v.metadata({ examples: ['Customer'] }),
    ),
  }),
  v.description('Conversation receiver.'),
  v.metadata({
    examples: [
      {
        aliasMaskType: 0,
        conversationRelatedTo: '1305371685465-01',
        conversationSubject: 'oms',
        email: 'customer.name@email.com',
        emailAlias: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
        name: 'Mary John',
        role: 'Customer',
      },
    ],
  }),
)

export type To = v.InferOutput<typeof ToSchema>

export const GetConversationSchema = v.pipe(
  v.object({
    attachmentNames: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Name of the attachment.'),
          v.metadata({ examples: ['attachments439505'] }),
        ),
      ),
      v.description("List with attachments' names, if there are any."),
    ),
    body: v.pipe(
      v.string(),
      v.description('Conversation content body.'),
      v.metadata({
        examples: [
          '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml" style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important;"> <head> <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <meta name="viewport" content="width=device-width, initial-scale=1.0"/> <title>recorrenciaqa</title> <!--[if gte mso 9]> <xml> <o:OfficeDocumentSettings> <o:AllowPNG/> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> <![endif]--> <style> a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; } </style> <style> @media (max-width: 600px) { img { max-width: 100% !important; height: auto !important; } } </style> <style> @media screen and (min-width: 30em) { .ph4-ns { padding-left: 2rem !important; padding-right: 2rem !important; } .mv4-ns { margin-top: 2rem !important; margin-bottom: 2rem !important; } } </style> </head> <body style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table width="100%" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; margin: 0; padding: 0; background: #f1f1f1; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; width: 100%; height: 100%; line-height: 100% !important;"> <tr style="box-sizing: border-box !important;"> <td align="left" valign="top" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table class="mv4-ns" width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; max-width: 40rem; width: 100%; background-color: #fff; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" bgcolor="#fff"> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; border-bottom-style: solid; border-bottom-width: 1px; border-color: #eee; width: 100%; padding-bottom: 2rem; text-align: center !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="center"> <div style="box-sizing: border-box; width: 8rem; margin-bottom: 1rem; margin-top: 2rem; margin-right: auto; margin-left: auto !important;"> <a href="http://.com.br" style="box-sizing: border-box !important;"> <img alt="" border="0" width="auto" src="http://licensemanager.vtex.com.br/api/site/pub/accounts/9ddcfba5-3855-49ec-b61e-b2847b9314cc/logos/show" style="vertical-align: top; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100%; border: none; max-height: 80px !important;"> </img></a> </div> <h1 style="margin: 0; font-size: 50px; line-height: 58px; box-sizing: border-box !important;">Seu pagamento foi aprovado.</h1> <div style="box-sizing: border-box; color: #777; margin-top: .5rem !important;"> Referente ao Pedido <span style="font-weight: 700 !important;">#1305371685465-01</span> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <div style="box-sizing: border-box; margin-top: 2rem !important;"> <p style="box-sizing: border-box !important;">    Olá, jose.     Estamos providenciando a emissão da Nota Fiscal do seu pedido e o envio do seu produto.  </p> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100%; padding-bottom: 2rem; padding-top: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <h3 style="font-size: 20px; line-height: 36px; text-transform: uppercase; letter-spacing: 1.2pt; font-weight: 300; margin-top: 16px; box-sizing: border-box; margin: 0 !important;">Pagamento</h3>    <div style="box-sizing: border-box; line-height: 1.5; font-size: 1.25rem !important;"> Visa  final 1111  <br/>R$ 3,99  à vista  </div>     </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; border-top-style: solid; border-top-width: 1px; border-color: #eee; padding-top: 1rem; padding-bottom: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <p style="box-sizing: border-box !important;"> Atenciosamente,<br/>Equipe recorrenciaqa </p> </td> </tr> </table> </td> </tr> </table> </body> </html>',
        ],
      }),
    ),
    date: v.pipe(
      v.string(),
      v.description('Conversation date.'),
      v.metadata({ examples: ['2023-01-23T09:23:31.0000000+00:00'] }),
    ),
    firstWords: v.pipe(
      v.string(),
      v.description('First words of Conversation content.'),
      v.metadata({ examples: ['Your payment has been aproved and we are waiting for...'] }),
    ),
    from: FromSchema,
    hasAttachment: v.pipe(
      v.boolean(),
      v.description(
        'When set as `true`, it means there are attachments, when set as `false`, there are not.',
      ),
      v.metadata({ examples: [false] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Conversation ID.'),
      v.metadata({ examples: ['2023-01-23t09-23-08_619a80a05aa34efb982b309c7a1910e3'] }),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Conversation content subject.'),
      v.metadata({ examples: ['Your payment has been aproved.'] }),
    ),
    to: v.pipe(v.array(ToSchema), v.description('Conversation receiver.')),
  }),
  v.metadata({
    examples: [
      {
        attachmentNames: ['attachments439505'],
        body: '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml" style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important;"> <head> <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <meta name="viewport" content="width=device-width, initial-scale=1.0"/> <title>recorrenciaqa</title> <!--[if gte mso 9]> <xml> <o:OfficeDocumentSettings> <o:AllowPNG/> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> <![endif]--> <style> a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; } </style> <style> @media (max-width: 600px) { img { max-width: 100% !important; height: auto !important; } } </style> <style> @media screen and (min-width: 30em) { .ph4-ns { padding-left: 2rem !important; padding-right: 2rem !important; } .mv4-ns { margin-top: 2rem !important; margin-bottom: 2rem !important; } } </style> </head> <body style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table width="100%" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; margin: 0; padding: 0; background: #f1f1f1; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; width: 100%; height: 100%; line-height: 100% !important;"> <tr style="box-sizing: border-box !important;"> <td align="left" valign="top" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table class="mv4-ns" width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; max-width: 40rem; width: 100%; background-color: #fff; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" bgcolor="#fff"> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; border-bottom-style: solid; border-bottom-width: 1px; border-color: #eee; width: 100%; padding-bottom: 2rem; text-align: center !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="center"> <div style="box-sizing: border-box; width: 8rem; margin-bottom: 1rem; margin-top: 2rem; margin-right: auto; margin-left: auto !important;"> <a href="http://.com.br" style="box-sizing: border-box !important;"> <img alt="" border="0" width="auto" src="http://licensemanager.vtex.com.br/api/site/pub/accounts/9ddcfba5-3855-49ec-b61e-b2847b9314cc/logos/show" style="vertical-align: top; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100%; border: none; max-height: 80px !important;"> </img></a> </div> <h1 style="margin: 0; font-size: 50px; line-height: 58px; box-sizing: border-box !important;">Seu pagamento foi aprovado.</h1> <div style="box-sizing: border-box; color: #777; margin-top: .5rem !important;"> Referente ao Pedido <span style="font-weight: 700 !important;">#1305371685465-01</span> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <div style="box-sizing: border-box; margin-top: 2rem !important;"> <p style="box-sizing: border-box !important;">    Olá, jose.     Estamos providenciando a emissão da Nota Fiscal do seu pedido e o envio do seu produto.  </p> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100%; padding-bottom: 2rem; padding-top: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <h3 style="font-size: 20px; line-height: 36px; text-transform: uppercase; letter-spacing: 1.2pt; font-weight: 300; margin-top: 16px; box-sizing: border-box; margin: 0 !important;">Pagamento</h3>    <div style="box-sizing: border-box; line-height: 1.5; font-size: 1.25rem !important;"> Visa  final 1111  <br/>R$ 3,99  à vista  </div>     </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; border-top-style: solid; border-top-width: 1px; border-color: #eee; padding-top: 1rem; padding-bottom: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <p style="box-sizing: border-box !important;"> Atenciosamente,<br/>Equipe recorrenciaqa </p> </td> </tr> </table> </td> </tr> </table> </body> </html>',
        date: '2023-01-23T09:23:31.0000000+00:00',
        firstWords: 'Your payment has been aproved and we are waiting for...',
        from: {
          aliasMaskType: 0,
          conversationRelatedTo: '1305371685465-01',
          conversationSubject: 'oms',
          email: 'noreply@store.com.br',
          emailAlias: 'noreply@vtexcommerce.com.br-9814872b.ct.store.com.br',
          name: 'no reply',
          role: 'null',
        },
        hasAttachment: false,
        id: '2023-01-23t09-23-08_619a80a05aa34efb982b309c7a1910e3',
        subject: 'Your payment has been aproved.',
        to: [
          {
            aliasMaskType: 0,
            conversationRelatedTo: '1305371685465-01',
            conversationSubject: 'oms',
            email: 'customer.name@email.com',
            emailAlias: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
            name: 'Mary John',
            role: 'Customer',
          },
        ],
      },
    ],
  }),
)

export type GetConversation = v.InferOutput<typeof GetConversationSchema>

export const ItemAttachmentSchema = v.pipe(
  v.object({
    content: v.pipe(v.object({}), v.description("Attachment's custom field for content.")),
    name: v.pipe(v.nullable(v.string()), v.description("Attachment's name.")),
  }),
  v.description('Information about attachments, if it applies.'),
  v.metadata({ examples: [{ content: {}, name: null }] }),
)

export type ItemAttachment = v.InferOutput<typeof ItemAttachmentSchema>

export const ItemSchema = v.pipe(
  v.object({
    additionalInfo: AdditionalInfoSchema,
    assemblies: v.pipe(
      v.nullable(v.array(v.any())),
      v.description("Retrieves information about orders item's customizations."),
    ),
    attachmentOfferings: v.pipe(
      v.nullable(
        v.array(
          v.object({
            name: v.pipe(v.nullable(v.string()), v.description('Name of the attachment.')),
            required: v.pipe(
              v.nullable(v.boolean()),
              v.description('If the attachment is required (`true`) or not (`false`).'),
            ),
            schema: v.pipe(
              v.nullable(v.object({})),
              v.description('Schema of the content declared in the field `attachmentOfferings`.'),
            ),
          }),
        ),
      ),
      v.description('List of attachments details.'),
    ),
    attachments: v.pipe(
      v.array(v.string()),
      v.description('Array containing information on attachments.'),
    ),
    bundleItems: v.pipe(
      v.array(v.string()),
      v.description(
        "Information on services sold along with the item's SKU. For example, a gift package.",
      ),
    ),
    callCenterOperator: v.pipe(
      v.nullable(v.string()),
      v.description('Call center operator responsible for the order.'),
    ),
    commission: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Commission value registered for the seller.'),
    ),
    components: v.pipe(v.array(v.string()), v.description("Item's components.")),
    costPrice: v.pipe(v.pipe(v.number(), v.integer()), v.description("Item's cost price.")),
    detailUrl: v.pipe(v.string(), v.description('URL slug of the item.')),
    ean: v.pipe(v.nullable(v.string()), v.description('EAN of the SKU.')),
    freightCommission: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value of the freight commission.'),
    ),
    id: v.pipe(v.string(), v.description("Item's SKU ID, which is a unique numerical identifier.")),
    imageUrl: v.pipe(v.string(), v.description("Item's SKU image URL.")),
    isGift: v.pipe(
      v.boolean(),
      v.description(
        'This field is `true` when the item is a gift in order context and `false` when it is not.',
      ),
    ),
    itemAttachment: ItemAttachmentSchema,
    listPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's list price."),
    ),
    lockId: v.pipe(v.string(), v.description('Reservation ID.')),
    manualPrice: v.pipe(v.nullable(v.string()), v.description("Item's manual price.")),
    measurementUnit: v.pipe(v.string(), v.description("Item's measurement unit.")),
    name: v.pipe(v.string(), v.description("Item's name.")),
    offerings: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'Name of the service related to the item. For example, guarantee or installation.',
          ),
        ),
      ),
      v.description(
        "Item's offerings, which are services related to the item. For example, guarantee or installation.",
      ),
    ),
    params: v.pipe(v.array(v.string()), v.description('Information about params.')),
    parentAssemblyBinding: v.pipe(
      v.nullable(v.string()),
      v.description('Parent assembly binding.'),
    ),
    parentItemIndex: v.pipe(v.nullable(v.string()), v.description('Parent item index.')),
    preSaleDate: v.pipe(v.nullable(v.string()), v.description("Item's pre sale date.")),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's price."),
    ),
    priceDefinitions: v.pipe(
      v.object({
        calculatedSellingPrice: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Item's calculated unitary selling price in cents."),
        ),
        sellingPrices: v.pipe(
          v.array(
            v.object({
              quantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Quantity of items.'),
              ),
              value: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total value of items in cents.'),
              ),
            }),
          ),
          v.description("Details on item's selling price."),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Total value of all item's units in cents."),
        ),
      }),
      v.description("Item's price information."),
    ),
    priceTags: v.pipe(
      v.array(v.string()),
      v.description("List of objects with item's price modifiers."),
    ),
    priceValidUntil: v.pipe(
      v.nullable(v.string()),
      v.description('Date until when the price is going to be valid if there is a promotion.'),
    ),
    productId: v.pipe(v.string(), v.description('ID of the Product associated with the item.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity of items.'),
    ),
    refId: v.pipe(v.string(), v.description('Product referencial code associated with the item.')),
    rewardValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's reward value."),
    ),
    seller: v.pipe(v.string(), v.description('Seller related to the order.')),
    sellerSku: v.pipe(v.string(), v.description('SKU ID from the seller perspective.')),
    sellingPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's selling price."),
    ),
    serialNumbers: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This field identifies the order in the `handling` status in the workflow, and it was used for VTEX internal control.',
      ),
      v.metadata({ deprecated: true }),
    ),
    shippingPrice: v.pipe(v.nullable(v.string()), v.description("Item's shipping price.")),
    tax: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's tax."),
    ),
    taxCode: v.pipe(v.nullable(v.string()), v.description(" Item's tax code.")),
    uniqueId: v.pipe(
      v.string(),
      v.description(
        'Unique ID is an alphanumeric sequence that identifies an SKU in a given order.',
      ),
    ),
    unitMultiplier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's unit multiplier."),
    ),
  }),
  v.metadata({
    examples: [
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
        assemblies: [],
        attachmentOfferings: [
          {
            name: 'vtex.subscription.weekly',
            required: false,
            schema: {
              'vtex.subscription.key.frequency': {
                Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                MaximumNumberOfCharacters: 7,
              },
            },
          },
          {
            name: 'vtex.subscription.daily',
            required: false,
            schema: {
              'vtex.subscription.key.frequency': {
                Domain: ['1 day'],
                MaximumNumberOfCharacters: 5,
              },
            },
          },
        ],
        attachments: [],
        bundleItems: [],
        callCenterOperator: 'callCenterOp5473869',
        commission: 0,
        components: [],
        costPrice: 52,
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
        priceDefinitions: {
          calculatedSellingPrice: 99,
          sellingPrices: [{ quantity: 1, value: 99 }],
          total: 99,
        },
        priceTags: [],
        priceValidUntil: null,
        productId: '9429485',
        quantity: 1,
        refId: 'BIGHEROBML',
        rewardValue: 0,
        seller: '1',
        sellerSku: '1234568358',
        sellingPrice: 3290,
        serialNumbers: '3',
        shippingPrice: null,
        tax: 0,
        taxCode: null,
        uniqueId: '87F0945396994B349158C7D9C9941442',
        unitMultiplier: 1,
      },
    ],
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const MarketplaceSchema = v.pipe(
  v.object({
    baseURL: v.pipe(v.string(), v.description('Marketplace base URL.')),
    isCertified: v.pipe(v.nullable(v.string()), v.description('If is a certified marketplace.')),
    name: v.pipe(v.string(), v.description('Name of the marketplace.')),
  }),
  v.description('Details about the marketplace related to the order.'),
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

export const PackageAttachmentSchema = v.pipe(
  v.object({ packages: v.pipe(v.array(v.string()), v.description('Packages details.')) }),
  v.description('Package object populated after order invoiced.'),
  v.metadata({ examples: [{ packages: [] }] }),
)

export type PackageAttachment = v.InferOutput<typeof PackageAttachmentSchema>

export const PaymentSchema = v.pipe(
  v.object({
    accountId: v.pipe(v.string(), v.description("Payment's account ID.")),
    bankIssuedInvoiceBarCodeNumber: v.pipe(
      v.string(),
      v.description('Number of the bank issued invoice bar code.'),
    ),
    bankIssuedInvoiceBarCodeType: v.pipe(
      v.string(),
      v.description('Type of the bank issued invoice bar code.'),
    ),
    bankIssuedInvoiceIdentificationNumber: v.pipe(
      v.string(),
      v.description('Numeric sequence that identifies the bank issued invoice.'),
    ),
    bankIssuedInvoiceIdentificationNumberFormatted: v.pipe(
      v.string(),
      v.description('Bank issued invoice ID formatted.'),
    ),
    billingAddress: v.pipe(v.object({}), v.description('Billing address information.')),
    cardHolder: v.pipe(
      v.nullable(v.string()),
      v.description('Name of the person who owns the card.'),
    ),
    cardNumber: v.pipe(
      v.nullable(v.string()),
      v.description('Numeric sequence of the card used in the transaction.'),
    ),
    connectorResponses: v.pipe(
      v.object({
        Message: v.pipe(
          v.string(),
          v.description("Provider's operation/error message to be logged."),
        ),
        ReturnCode: v.pipe(
          v.string(),
          v.description("Provider's operation/error code to be logged."),
        ),
        Tid: v.pipe(v.string(), v.description("Provider's unique identifier for the transaction.")),
        authId: v.pipe(v.string(), v.description("Connector's authorization ID.")),
      }),
      v.description('Information about the connector responses.'),
    ),
    cvv2: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
      ),
    ),
    dueDate: v.pipe(v.string(), v.description('Payment due date, with the format `yyyy-mm-dd`.')),
    expireMonth: v.pipe(
      v.nullable(v.string()),
      v.description('Expire month of the card used in the transaction (2-digits).'),
    ),
    expireYear: v.pipe(
      v.nullable(v.string()),
      v.description('Expire year of the card used in the transaction (4-digits).'),
    ),
    firstDigits: v.pipe(
      v.nullable(v.string()),
      v.description('Fist digits of the card used in the transaction.'),
    ),
    giftCardAsDiscount: v.pipe(
      v.boolean(),
      v.description(
        'When this field is set as `true`, the Gift Card is a discount over the price, and when set as `false`, it is not a discount.',
      ),
    ),
    giftCardCaption: v.pipe(v.nullable(v.string()), v.description("Gift Card's caption.")),
    giftCardId: v.pipe(v.nullable(v.string()), v.description("Gift Card's ID.")),
    giftCardName: v.pipe(v.nullable(v.string()), v.description("Gift Card's name.")),
    giftCardProvider: v.pipe(v.string(), v.description("Gift Card provider's ID.")),
    group: v.pipe(v.string(), v.description('Name of the collection the Gift Card belongs to.')),
    id: v.pipe(v.string(), v.description('VTEX payment ID that can be used as unique identifier.')),
    installments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of payment installments.'),
    ),
    koinUrl: v.pipe(v.string(), v.description("Payment's account ID.")),
    lastDigits: v.pipe(
      v.nullable(v.string()),
      v.description('Last digits of the card used in the transaction.'),
    ),
    parentAccountId: v.pipe(
      v.string(),
      v.description(
        'This field retrieves the main account if the payment was made in a subaccount.',
      ),
    ),
    paymentSystem: v.pipe(v.string(), v.description("Payment system's ID.")),
    paymentSystemName: v.pipe(v.string(), v.description("Payment system's name.")),
    redemptionCode: v.pipe(
      v.nullable(v.string()),
      v.description('Code for the customer to use the Gift Card.'),
    ),
    referenceValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Payment's reference value in cents."),
    ),
    tid: v.pipe(
      v.nullable(v.string()),
      v.description("Provider's unique identifier for the transaction."),
    ),
    url: v.pipe(v.string(), v.description("Payment's URL.")),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Payment's final amount in cents."),
    ),
  }),
  v.description('Payment details.'),
  v.metadata({
    examples: [
      {
        accountId: '5BC5C6B417FE432AB971B1D399F190C9',
        bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
        bankIssuedInvoiceBarCodeType: 'i25',
        bankIssuedInvoiceIdentificationNumber: '23797770100000019003099260100022107500729050',
        bankIssuedInvoiceIdentificationNumberFormatted: '32534.95739 75945.24534 54395.734214 5',
        billingAddress: {},
        cardHolder: null,
        cardNumber: null,
        connectorResponses: {
          Message: 'logMessage',
          ReturnCode: '200',
          Tid: '94857956',
          authId: '857956',
        },
        cvv2: null,
        dueDate: '2019-02-02',
        expireMonth: null,
        expireYear: null,
        firstDigits: null,
        giftCardAsDiscount: false,
        giftCardCaption: null,
        giftCardId: null,
        giftCardName: null,
        giftCardProvider: 'presentCard',
        group: 'bankInvoice',
        id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
        installments: 1,
        koinUrl: 'koinURL',
        lastDigits: null,
        parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
    isActive: v.pipe(
      v.boolean(),
      v.description(
        'When this field is set as `true`, the payment is active, and when it is `false`, the payment is inactive.',
      ),
    ),
    merchantName: v.pipe(
      v.string(),
      v.description('Name of the merchant that will receive the payment.'),
    ),
    payments: v.pipe(v.array(PaymentSchema), v.description('Detailed information about payment.')),
    transactionId: v.pipe(v.string(), v.description('ID of the transaction.')),
  }),
  v.description('Financial transaction details.'),
  v.metadata({
    examples: [
      {
        isActive: true,
        merchantName: 'luxstore',
        payments: [
          {
            accountId: '5BC5C6B417FE432AB971B1D399F190C9',
            bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
            bankIssuedInvoiceBarCodeType: 'i25',
            bankIssuedInvoiceIdentificationNumber: '23797770100000019003099260100022107500729050',
            bankIssuedInvoiceIdentificationNumberFormatted:
              '32534.95739 75945.24534 54395.734214 5',
            billingAddress: {},
            cardHolder: null,
            cardNumber: null,
            connectorResponses: {
              Message: 'logMessage',
              ReturnCode: '200',
              Tid: '94857956',
              authId: '857956',
            },
            cvv2: null,
            dueDate: '2019-02-02',
            expireMonth: null,
            expireYear: null,
            firstDigits: null,
            giftCardAsDiscount: false,
            giftCardCaption: null,
            giftCardId: null,
            giftCardName: null,
            giftCardProvider: 'presentCard',
            group: 'bankInvoice',
            id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
            installments: 1,
            koinUrl: 'koinURL',
            lastDigits: null,
            parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
    giftCards: v.optional(
      v.pipe(v.array(v.any()), v.description('Array with information about Gift Cards.')),
    ),
    transactions: v.pipe(
      v.array(TransactionSchema),
      v.description('Information about financial transactions.'),
    ),
  }),
  v.description('Object with information about the payment.'),
  v.metadata({
    examples: [
      {
        giftCards: [],
        transactions: [
          {
            isActive: true,
            merchantName: 'luxstore',
            payments: [
              {
                accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
                bankIssuedInvoiceBarCodeType: 'i25',
                bankIssuedInvoiceIdentificationNumber:
                  '23797770100000019003099260100022107500729050',
                bankIssuedInvoiceIdentificationNumberFormatted:
                  '32534.95739 75945.24534 54395.734214 5',
                billingAddress: {},
                cardHolder: null,
                cardNumber: null,
                connectorResponses: {
                  Message: 'logMessage',
                  ReturnCode: '200',
                  Tid: '94857956',
                  authId: '857956',
                },
                cvv2: null,
                dueDate: '2019-02-02',
                expireMonth: null,
                expireYear: null,
                firstDigits: null,
                giftCardAsDiscount: false,
                giftCardCaption: null,
                giftCardId: null,
                giftCardName: null,
                giftCardProvider: 'presentCard',
                group: 'bankInvoice',
                id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                installments: 1,
                koinUrl: 'koinURL',
                lastDigits: null,
                parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
    id: v.pipe(v.string(), v.description('ID of the rate or benefit.')),
    rateAndBenefitsIdentifiers: v.pipe(
      v.array(v.string()),
      v.description("Information about order's promotions and taxes identifiers."),
    ),
  }),
  v.description('Information on promotions and taxes that apply to the order.'),
  v.metadata({ examples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }] }),
)

export type RatesAndBenefitsData = v.InferOutput<typeof RatesAndBenefitsDataSchema>

export const SellerSchema = v.pipe(
  v.object({
    fulfillmentEndpoint: v.pipe(
      v.string(),
      v.description("URL of the endpoint for fulfillment of seller's orders."),
    ),
    id: v.pipe(v.string(), v.description('Seller ID that identifies the seller.')),
    logo: v.pipe(v.string(), v.description("URL of the seller's logo.")),
    name: v.pipe(v.string(), v.description("Seller's name.")),
  }),
  v.description('Information about the seller associated with the order.'),
  v.metadata({
    examples: [
      {
        fulfillmentEndpoint:
          'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
        id: '1',
        logo: 'https://sellersLogo/images.png',
        name: 'Loja do Suporte',
      },
    ],
  }),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const PickupStoreInfoSchema = v.pipe(
  v.object({
    additionalInfo: v.pipe(
      v.nullable(v.string()),
      v.description('Additional information about the pickup point.'),
    ),
    address: v.pipe(v.nullable(v.string()), v.description("Pickup point's address.")),
    dockId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj) related to the delivery or the pickup point.',
      ),
    ),
    friendlyName: v.pipe(
      v.nullable(v.string()),
      v.description('Name of the pickup point displayed at checkout.'),
    ),
    isPickupStore: v.pipe(
      v.boolean(),
      v.description(
        'If this field is set `true`, it means the type of shipping is pickup, and if set as `false`, it is not.',
      ),
    ),
  }),
  v.description(
    'Detailed information about a [pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R).',
  ),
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
    deliveryChannel: v.pipe(
      v.string(),
      v.description('If the delivery channel is `delivery` or `pickup-in-point`.'),
    ),
    deliveryWindow: v.pipe(
      v.nullable(v.string()),
      v.description(
        '[Scheduled delivery window](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) information, if it applies to the item.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'ID of the shipping method used in the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140).',
      ),
    ),
    lockTTL: v.pipe(
      v.string(),
      v.description(
        'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time of the SLA.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the shipping policy.')),
    pickupDistance: v.pipe(
      v.number(),
      v.description(
        "Distance in kilometers between the pickup point and the customer's address. The distance is measured as a straight line.",
      ),
    ),
    pickupPointId: v.pipe(
      v.string(),
      v.description(
        '[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) ID related to the SLA.',
      ),
    ),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
      ),
    ),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
      ),
    ),
    shippingEstimate: v.pipe(
      v.string(),
      v.description(
        'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
      ),
    ),
    transitTime: v.pipe(
      v.string(),
      v.description(
        'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        deliveryChannel: 'delivery',
        deliveryWindow: null,
        id: 'Normal',
        lockTTL: '12d',
        name: 'Normal',
        pickupDistance: 0,
        pickupPointId: '1_VTEX-RJ',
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
        transitTime: '3d',
      },
    ],
  }),
)

export type Sla = v.InferOutput<typeof SlaSchema>

export const LogisticsInfoSchema = v.pipe(
  v.object({
    addressId: v.pipe(v.string(), v.description('Address ID.')),
    deliveryChannel: v.pipe(
      v.string(),
      v.description('If the delivery channel is `delivery` or `pickup-in-point`.'),
    ),
    deliveryChannels: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              "Delivery channel's shipping type, which can be `delivery` or `pickup-in-point`.",
            ),
          ),
          stockBalance: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stock check for an SKU availability.'),
          ),
        }),
      ),
      v.description('List of delivery channels associated with the trade policy.'),
    ),
    deliveryCompany: v.pipe(
      v.string(),
      v.description(
        "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE) company's name.",
      ),
    ),
    deliveryIds: v.pipe(
      v.array(DeliveryIdSchema),
      v.description('Information about delivery IDs.'),
    ),
    deliveryWindow: v.pipe(
      v.nullable(v.string()),
      v.description(
        '[Scheduled delivery](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) window information, if it applies to the item.',
      ),
    ),
    entityId: v.pipe(v.string(), v.description('Shipping address entity ID.')),
    itemIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Index of the item starting from 0.'),
    ),
    listPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("SKU's optional price for a specific trade policy."),
    ),
    lockTTL: v.pipe(
      v.string(),
      v.description(
        'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time.',
      ),
    ),
    pickupPointId: v.pipe(
      v.string(),
      v.description(
        "[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R)'s ID.",
      ),
    ),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
      ),
    ),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
      ),
    ),
    selectedSla: v.pipe(v.string(), v.description('Selected shipping option.')),
    sellingPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's selling price."),
    ),
    shippingEstimate: v.pipe(
      v.string(),
      v.description(
        'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
      ),
    ),
    shippingEstimateDate: v.pipe(
      v.string(),
      v.description(
        'Shipping estimate date. It is defined only after the confirmation of the order.',
      ),
    ),
    shipsTo: v.pipe(
      v.array(v.string()),
      v.description(
        'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
      ),
    ),
    slas: v.pipe(
      v.array(SlaSchema),
      v.description(
        'Information on Service Level Agreement (SLA), corresponding to [shipping policies](https://help.vtex.com/tutorial/shipping-policy--tutorials_140).',
      ),
    ),
    transitTime: v.pipe(
      v.string(),
      v.description(
        'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
      ),
    ),
    versionId: v.pipe(v.nullable(v.string()), v.description('Shipping address version ID.')),
  }),
  v.metadata({
    examples: [
      {
        addressId: '-1425945657910',
        deliveryChannel: 'delivery',
        deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
        deliveryCompany: 'Todos os CEPS',
        deliveryIds: [
          {
            accountCarrierName: 'recorrenciaqa',
            courierId: '197a56f',
            courierName: 'Todos os CEPS',
            dockId: '1',
            kitItemDetails: [],
            quantity: 1,
            warehouseId: '1_1',
          },
        ],
        deliveryWindow: null,
        entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
        itemIndex: 0,
        listPrice: 1160,
        lockTTL: '10d',
        pickupPointId: '1_VTEX-RJ',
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
            lockTTL: '12d',
            name: 'Normal',
            pickupDistance: 0,
            pickupPointId: '1_VTEX-RJ',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: 'region196',
            price: 1160,
            shippingEstimate: '5bd',
            transitTime: '3d',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Expressa',
            lockTTL: '12d',
            name: 'Expressa',
            pickupDistance: 0,
            pickupPointId: '1_VTEX-RJ',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: 'region196',
            price: 1160,
            shippingEstimate: '5bd',
            transitTime: '3d',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Quebra Kit',
            lockTTL: '12d',
            name: 'Quebra Kit',
            pickupDistance: 0,
            pickupPointId: '1_VTEX-RJ',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: 'region196',
            price: 1392,
            shippingEstimate: '2bd',
            transitTime: '3d',
          },
          {
            deliveryChannel: 'delivery',
            deliveryWindow: null,
            id: 'Sob Encomenda',
            lockTTL: '12d',
            name: 'Sob Encomenda',
            pickupDistance: 0,
            pickupPointId: '1_VTEX-RJ',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: 'region196',
            price: 1392,
            shippingEstimate: '32bd',
            transitTime: '3d',
          },
        ],
        transitTime: '3d',
        versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
      },
    ],
  }),
)

export type LogisticsInfo = v.InferOutput<typeof LogisticsInfoSchema>

export const SelectedAddressSchema = v.pipe(
  v.object({
    addressId: v.pipe(v.string(), v.description('Selected address ID.')),
    addressType: v.pipe(
      v.string(),
      v.description(
        "Selected adress's shipping type, which can be `pickup`, `residential`, `invoice`, `search`, `inStore`, `commercial` or `giftRegistry`.",
      ),
    ),
    city: v.pipe(v.string(), v.description('City of the selected address.')),
    complement: v.pipe(
      v.string(),
      v.description('Complement to the selected address if it applies.'),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'Three letters ISO code of the country of the selected address (ISO 3166 ALPHA-3).',
      ),
    ),
    entityId: v.pipe(
      v.nullable(v.string()),
      v.description('Shipping address entity ID  of the selected address.'),
    ),
    geoCoordinates: v.pipe(
      v.array(v.string()),
      v.description(
        "Array with two numbers with the selected address's geocoordinates, first longitude then latitude.",
      ),
    ),
    neighborhood: v.pipe(v.string(), v.description('Neighborhood of the selected address.')),
    number: v.pipe(
      v.string(),
      v.description('Number of the building, house or apartment of the selected address.'),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal code of the selected address.')),
    receiverName: v.pipe(
      v.string(),
      v.description(
        'Name of the person who is going to receive the order in the selected address.',
      ),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description('Complement to help locate the selected address.'),
    ),
    state: v.pipe(v.string(), v.description('State of the selected address.')),
    street: v.pipe(v.string(), v.description('Street of the selected address.')),
    versionId: v.pipe(
      v.nullable(v.string()),
      v.description('Shipping address version ID of the selected address.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        addressId: '-1425945657910',
        addressType: 'residential',
        city: 'Rio de Janeiro',
        complement: '10',
        country: 'BRA',
        entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
        geoCoordinates: [],
        neighborhood: 'Botafogo',
        number: '518',
        postalCode: '22250-040',
        receiverName: 'Rodrigo Cunha',
        reference: null,
        state: 'RJ',
        street: 'Praia de Botafogo',
        versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
      },
    ],
  }),
)

export type SelectedAddress = v.InferOutput<typeof SelectedAddressSchema>

export const ShippingDataSchema = v.pipe(
  v.object({
    address: AddressSchema,
    id: v.pipe(v.string(), v.description('Object ID, the expected value is `shippingData`.')),
    logisticsInfo: v.pipe(
      v.array(LogisticsInfoSchema),
      v.description("Array of objects containing item's logistics information."),
    ),
    selectedAddresses: v.pipe(
      v.array(SelectedAddressSchema),
      v.description('Information about selected adresses.'),
    ),
    trackingHints: v.nullable(v.string()),
  }),
  v.description('Object containing shipping data.'),
  v.metadata({
    examples: [
      {
        address: {
          addressId: '-1425945657910',
          addressType: 'residential',
          city: 'Rio de Janeiro',
          complement: '3',
          country: 'BRA',
          entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
          geoCoordinates: [],
          neighborhood: 'Botafogo',
          number: '300',
          postalCode: '22250-040',
          receiverName: 'Rodrigo Cunha',
          reference: null,
          state: 'RJ',
          street: 'Praia de Botafogo',
          versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
        },
        id: 'shippingData',
        logisticsInfo: [
          {
            addressId: '4791759472332',
            deliveryChannel: 'delivery',
            deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
            deliveryCompany: 'Todos os CEPS',
            deliveryIds: [
              {
                accountCarrierName: 'recorrenciaqa',
                courierId: '197a56f',
                courierName: 'Todos os CEPS',
                dockId: '1',
                kitItemDetails: [],
                quantity: 1,
                warehouseId: '1_1',
              },
            ],
            deliveryWindow: null,
            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
            itemIndex: 0,
            listPrice: 1160,
            lockTTL: '10d',
            pickupPointId: 'store67',
            pickupStoreInfo: {
              additionalInfo: null,
              address: null,
              dockId: null,
              friendlyName: null,
              isPickupStore: false,
            },
            polygonName: '',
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
                lockTTL: '12d',
                name: 'Normal',
                pickupDistance: 0,
                pickupPointId: 'store35',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: '',
                price: 1160,
                shippingEstimate: '5bd',
                transitTime: '3d',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Expressa',
                lockTTL: '12d',
                name: 'Expressa',
                pickupDistance: 0,
                pickupPointId: 'store45',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: '',
                price: 1160,
                shippingEstimate: '5bd',
                transitTime: '3d',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Quebra Kit',
                lockTTL: '12d',
                name: 'Quebra Kit',
                pickupDistance: 0,
                pickupPointId: 'store45',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: '',
                price: 1392,
                shippingEstimate: '2bd',
                transitTime: '3d',
              },
              {
                deliveryChannel: 'delivery',
                deliveryWindow: null,
                id: 'Sob Encomenda',
                lockTTL: '12d',
                name: 'Sob Encomenda',
                pickupDistance: 0,
                pickupPointId: 'store46',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: '',
                price: 1392,
                shippingEstimate: '32bd',
                transitTime: '3d',
              },
            ],
            transitTime: '3d',
            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
          },
        ],
        selectedAddresses: [
          {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '10',
            country: 'BRA',
            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '518',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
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
    countryCode: v.pipe(
      v.string(),
      v.description('Three letters ISO code of the country (ISO 3166 ALPHA-3).'),
    ),
    currencyCode: v.pipe(
      v.string(),
      v.description('Currency code in ISO 4217. For example, `BRL`.'),
    ),
    currencyFormatInfo: CurrencyFormatInfoSchema,
    currencyLocale: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Currency Locale Code in LCID in decimal.'),
    ),
    currencySymbol: v.pipe(v.string(), v.description('Currency symbol.')),
    timeZone: v.pipe(v.string(), v.description('Time zone from where the order was made.')),
  }),
  v.description(
    "Object with data from the store's configuration - stored in VTEX's License Manager.",
  ),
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

export const TotalSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Code that identifies if the information is about `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total amount of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.'),
    ),
  }),
  v.metadata({ examples: [{ id: 'Items', name: 'Total dos Itens', value: 3290 }] }),
)

export type Total = v.InferOutput<typeof TotalSchema>

export const GetOrderSchema = v.pipe(
  v.object({
    affiliateId: v.string(),
    allowCancellation: v.boolean(),
    allowEdition: v.boolean(),
    approvedBy: v.nullable(v.string()),
    authorizedDate: v.string(),
    callCenterOperatorData: v.nullable(v.string()),
    cancelReason: v.pipe(v.nullable(v.string()), v.description('Explanation for cancellation')),
    cancelledBy: v.pipe(v.nullable(v.string()), v.description('User that canceled the order.')),
    changesAttachment: ChangesAttachmentSchema,
    clientProfileData: ClientProfileDataSchema,
    commercialConditionData: v.nullable(v.string()),
    creationDate: v.string(),
    customData: v.nullable(v.string()),
    emailTracked: v.string(),
    followUpEmail: v.string(),
    giftRegistryData: v.nullable(v.string()),
    hostname: v.string(),
    invoiceData: v.pipe(
      v.nullable(v.object({})),
      v.description("Information pertinent to the order's invoice."),
    ),
    invoicedDate: v.nullable(v.string()),
    isCheckedIn: v.boolean(),
    isCompleted: v.boolean(),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    lastChange: v.string(),
    lastMessage: v.nullable(v.string()),
    marketingData: v.nullable(v.string()),
    marketplace: MarketplaceSchema,
    marketplaceItems: v.pipe(v.array(v.string()), v.description('')),
    marketplaceOrderId: v.string(),
    marketplaceServicesEndpoint: v.string(),
    merchantName: v.nullable(v.string()),
    openTextField: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
      ),
    ),
    orderFormId: v.string(),
    orderGroup: v.nullable(v.string()),
    orderId: v.string(),
    origin: v.string(),
    packageAttachment: PackageAttachmentSchema,
    paymentData: PaymentDataSchema,
    ratesAndBenefitsData: RatesAndBenefitsDataSchema,
    roundingError: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    salesChannel: v.string(),
    sellerOrderId: v.string(),
    sellers: v.pipe(v.array(SellerSchema), v.description('')),
    sequence: v.string(),
    shippingData: ShippingDataSchema,
    status: v.string(),
    statusDescription: v.pipe(
      v.string(),
      v.description(
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
      ),
      v.metadata({ deprecated: true }),
    ),
    storePreferencesData: StorePreferencesDataSchema,
    totals: v.pipe(v.array(TotalSchema), v.description('')),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      {
        affiliateId: '',
        allowCancellation: false,
        allowEdition: false,
        approvedBy: "Person's name",
        authorizedDate: '2019-01-28T20:33:04+00:00',
        callCenterOperatorData: null,
        cancelReason: 'Explanation for cancellation',
        cancelledBy: "Person's name",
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
            assemblies: [],
            attachmentOfferings: [
              {
                name: 'vtex.subscription.weekly',
                required: false,
                schema: {
                  'vtex.subscription.key.frequency': {
                    Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                    MaximumNumberOfCharacters: 7,
                  },
                },
              },
            ],
            attachments: [],
            bundleItems: [],
            callCenterOperator: 'callCenterOp5473869',
            commission: 0,
            components: [],
            costPrice: 52,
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
            priceDefinitions: {
              calculatedSellingPrice: 99,
              sellingPrices: [{ quantity: 1, value: 99 }],
              total: 99,
            },
            priceTags: [],
            priceValidUntil: null,
            productId: '9429485',
            quantity: 1,
            refId: 'BIGHEROBML',
            rewardValue: 0,
            seller: '1',
            sellerSku: '1234568358',
            sellingPrice: 3290,
            serialNumbers: '3',
            shippingPrice: null,
            tax: 0,
            taxCode: null,
            uniqueId: '87F0945396994B349158C7D9C9941442',
            unitMultiplier: 1,
          },
        ],
        lastChange: '2019-02-06T20:46:11.7010747+00:00',
        lastMessage: null,
        marketingData: 'marketing data',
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
                  accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                  bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
                  bankIssuedInvoiceBarCodeType: 'i25',
                  bankIssuedInvoiceIdentificationNumber:
                    '23797770100000019003099260100022107500729050',
                  bankIssuedInvoiceIdentificationNumberFormatted:
                    '32534.95739 75945.24534 54395.734214 5',
                  billingAddress: {},
                  cardHolder: null,
                  cardNumber: null,
                  connectorResponses: {
                    Message: 'logMessage',
                    ReturnCode: '200',
                    Tid: '94857956',
                    authId: '857956',
                  },
                  cvv2: null,
                  dueDate: '2019-02-02',
                  expireMonth: null,
                  expireYear: null,
                  firstDigits: null,
                  giftCardAsDiscount: false,
                  giftCardCaption: null,
                  giftCardId: null,
                  giftCardName: null,
                  giftCardProvider: 'presentCard',
                  group: 'bankInvoice',
                  id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                  installments: 1,
                  koinUrl: 'koinURL',
                  lastDigits: null,
                  parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
        sellers: [
          {
            fulfillmentEndpoint:
              'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
            id: '1',
            logo: 'https://sellersLogo/images.png',
            name: 'Loja do Suporte',
          },
        ],
        sequence: '502556',
        shippingData: {
          address: {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '3',
            country: 'BRA',
            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '300',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
          },
          id: 'shippingData',
          logisticsInfo: [
            {
              addressId: '-1425945657910',
              deliveryChannel: 'delivery',
              deliveryChannels: [
                { id: 'delivery', stockBalance: 0 },
                { id: 'pickup-in-point', stockBalance: 0 },
              ],
              deliveryCompany: 'Todos os CEPS',
              deliveryIds: [
                {
                  accountCarrierName: 'recorrenciaqa',
                  courierId: '197a56f',
                  courierName: 'Todos os CEPS',
                  dockId: '1',
                  kitItemDetails: [],
                  quantity: 1,
                  warehouseId: '1_1',
                },
              ],
              deliveryWindow: null,
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              itemIndex: 1,
              listPrice: 1160,
              lockTTL: '10d',
              pickupPointId: '1_VTEX-RJ',
              pickupStoreInfo: {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
              },
              polygonName: 'region46',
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
                  lockTTL: '12d',
                  name: 'Normal',
                  pickupDistance: 0,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region196',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Expressa',
                  lockTTL: '12d',
                  name: 'Expressa',
                  pickupDistance: 0,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region196',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Quebra Kit',
                  lockTTL: '12d',
                  name: 'Quebra Kit',
                  pickupDistance: 0,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region196',
                  price: 1392,
                  shippingEstimate: '2bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Sob Encomenda',
                  lockTTL: '12d',
                  name: 'Sob Encomenda',
                  pickupDistance: 0,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region196',
                  price: 1392,
                  shippingEstimate: '32bd',
                  transitTime: '3d',
                },
              ],
              transitTime: '3d',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
            },
          ],
          selectedAddresses: [
            {
              addressId: '-1425945657910',
              addressType: 'residential',
              city: 'Rio de Janeiro',
              complement: '10',
              country: 'BRA',
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              geoCoordinates: [],
              neighborhood: 'Botafogo',
              number: '518',
              postalCode: '22250-040',
              receiverName: 'Rodrigo Cunha',
              reference: null,
              state: 'RJ',
              street: 'Praia de Botafogo',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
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
)

export type GetOrder = v.InferOutput<typeof GetOrderSchema>

export const Payment1Schema = v.pipe(
  v.object({
    cardHolder: v.pipe(v.nullable(v.string()), v.description('Payment card holder.')),
    cardNumber: v.pipe(v.nullable(v.string()), v.description('Payment card number.')),
    connectorResponses: ConnectorResponsesSchema,
    cvv2: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
      ),
    ),
    dueDate: v.pipe(v.nullable(v.string()), v.description('Payment due date.')),
    expireMonth: v.pipe(v.nullable(v.string()), v.description('Payment card expire month.')),
    expireYear: v.pipe(v.nullable(v.string()), v.description('Payment card expire year.')),
    firstDigits: v.pipe(v.string(), v.description('Payment card first digits.')),
    giftCardCaption: v.pipe(v.nullable(v.string()), v.description('Gift Card caption.')),
    giftCardId: v.pipe(v.nullable(v.string()), v.description('Gift Card ID.')),
    giftCardName: v.pipe(v.nullable(v.string()), v.description('Gift Card name.')),
    group: v.pipe(
      v.string(),
      v.description(
        'It represents the payment method. For each method, it can have the following values: \n\r\n- **Credit card:** `creditCard` \r\n\r\n- **Debid card:** `debitCard`\r\n\r\n- **Bank invoice:** `bankInvoice`\r\n\r\n- **Promissory:** `promissory` \r\n\r\n- **Gift card:** `giftCard` \n\r\n- **Pix:** `instantPayment`',
      ),
    ),
    id: v.pipe(v.string(), v.description('Payment ID.')),
    installments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment Installments quantity.'),
    ),
    lastDigits: v.pipe(v.string(), v.description('Payment card last digits.')),
    paymentSystem: v.pipe(v.string(), v.description('Payment system ID.')),
    paymentSystemName: v.pipe(v.string(), v.description('Payment system name.')),
    redemptionCode: v.pipe(
      v.nullable(v.string()),
      v.description('Code for the customer to use the Gift Card.'),
    ),
    referenceValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment reference Value.'),
    ),
    tid: v.pipe(v.string(), v.description('Payment transaction ID.')),
    url: v.pipe(v.nullable(v.string()), v.description('Payment URL.')),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment value.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        cardHolder: null,
        cardNumber: null,
        connectorResponses: {
          Message: 'logMessage',
          ReturnCode: '200',
          Tid: '101770752',
          authId: '170852',
        },
        cvv2: null,
        dueDate: null,
        expireMonth: null,
        expireYear: null,
        firstDigits: '412341',
        giftCardCaption: null,
        giftCardId: null,
        giftCardName: null,
        group: 'creditCard',
        id: '721CBE1090324D12ABE301FE33DE775A',
        installments: 1,
        lastDigits: '4123',
        paymentSystem: '4',
        paymentSystemName: 'Mastercard',
        redemptionCode: null,
        referenceValue: 10150,
        tid: '101770752',
        url: null,
        value: 10150,
      },
    ],
  }),
)

export type Payment1 = v.InferOutput<typeof Payment1Schema>

export const GetPaymenttransactionSchema = v.pipe(
  v.object({
    isActive: v.pipe(
      v.boolean(),
      v.description('If it is an active transaction (`true`) or not (`false`).'),
    ),
    merchantName: v.pipe(v.string(), v.description("Transaction merchant's name.")),
    payments: v.pipe(v.array(Payment1Schema), v.description("Payments' details object.")),
    status: v.pipe(v.string(), v.description('Transaction status.')),
    transactionId: v.pipe(v.string(), v.description('Transaction ID.')),
  }),
  v.metadata({
    examples: [
      {
        isActive: true,
        merchantName: 'LUXSTORE',
        payments: [
          {
            cardHolder: null,
            cardNumber: null,
            connectorResponses: {
              Message: 'logMessage',
              ReturnCode: '200',
              Tid: '101770752',
              authId: '170852',
            },
            cvv2: null,
            dueDate: null,
            expireMonth: null,
            expireYear: null,
            firstDigits: '412341',
            giftCardCaption: null,
            giftCardId: null,
            giftCardName: null,
            group: 'creditCard',
            id: '721CBE1090324D12ABE301FE33DE775A',
            installments: 1,
            lastDigits: '4123',
            paymentSystem: '4',
            paymentSystemName: 'Mastercard',
            redemptionCode: null,
            referenceValue: 10150,
            tid: '101770752',
            url: null,
            value: 10150,
          },
        ],
        status: 'Finished',
        transactionId: 'CB452D77E7D04099A4DB0479087B1D2C',
      },
    ],
  }),
)

export type GetPaymenttransaction = v.InferOutput<typeof GetPaymenttransactionSchema>

export const GetfeedorderstatusSchema = v.pipe(
  v.object({
    currentChange: v.string(),
    domain: v.string(),
    eventId: v.string(),
    handle: v.string(),
    lastChange: v.string(),
    lastState: v.string(),
    orderId: v.string(),
    state: v.string(),
  }),
  v.metadata({
    examples: [
      {
        currentChange: '2019-08-12T20:54:23.7153839Z',
        domain: 'Fulfillment',
        eventId: 'ED423DDED4C1AE580CADAC1A4D02DA3F',
        handle:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoidnRleGFwcGtleS1wYXJ0bmVyc2xhdGFtLVJNQkpNUyIsIkFwcEtleSI6InZ0ZXhhcHBrZXktcGFydG5lcnNsYXRhbS1STUJKTVMiLCJBY2NvdW50IjoicGFydG5lcnNsYXRhbSIsIkhhbmRsZSI6IkFRRUIzbmtWR0piOXhhNGRjYlpkOTFVVWMyL2JObHc0Qnp3ZlNLV201Rjg2QXgrSGlRM053bEJkb2NwM2wvVytLdjFNQTZ4d3ZLcFYwYjlSeUttNVRpb3hrSVFMSG1Uck9xenB2aFlwU29uMzRrVmlNaWZHY2lnZFFqalBJdk00eWU4amVuaS9QKytaTmVxOFZWeFNGay81Yzg3YS84MTRjTFg2WGZPR2x2WitlTnVjTzA3S3UxK0xXaU5vQmJEY0cycGxKekxkRks3Qld3b1NTV3BmSWhrOGhmSFNkSzlzZVpJeG01QXFLbHFrUHNDNGk5emVaYVpBUVVrSi9aZWo3UjRrRDVRaXFjNmpjcnFheEdHc1lsNHMzUWM0ZmtWdmhYblJVQ2l2ZGdpMEtUYS8zcXlWWU9QTktIV2huTlZxMEZHNDNjME4vaWh6dDc0d1laNVl6aDFJRitHU2t1YTkrN1pCdnQ2VGs1cFRhZmVVclk0ckNPL2Fobnl1eXFLOG53ZkorVWxUTmt2ZVNFS29FdTNiUWQzSmc5R1lYWHlXOVVxRGo5dHJIZ1N5M3ZZa0dBWjd0MDZNZWUwQnBsdFBxWExaIiwiT3JkZXJJZCI6Ijk1MzcxMjAwNDEyNi0wMSIsIk1lc3NhZ2VJZCI6ImI5YjI4NDkwLTNjNzAtNDdjNi1hMTE3LWNhN2FjMTk2MDY1OSIsIkRvbWFpbiI6IkZ1bGZpbGxtZW50IiwiU3RhdGUiOiJyZWFkeS1mb3ItaGFuZGxpbmciLCJMYXN0U3RhdGUiOiJ3aW5kb3ctdG8tY2FuY2VsIiwiTGFzdENoYW5nZSI6IjA4LzEyLzIwMTkgMjA6NTQ6MDEiLCJDdXJyZW50Q2hhbmdlIjoiMDgvMTIvMjAxOSAyMDo1NDoyMyIsIkNyZWF0ZWRBdCI6IjA4LzEyLzIwMTkgMjE6MDE6MzAiLCJpc3MiOiJicm9hZGNhc3QtYXBpLnZ0ZXhjb21tZXJjZS5jb20uYnIiLCJhdWQiOiJwYXJ0bmVyc2xhdGFtX3Z0ZXhhcHBrZXktcGFydG5lcnNsYXRhbS1STUJKTVMifQ.7RQBZQb6pHhFhA_jMKTiSoJbDck7awgD3Xx7sdJcW6w',
        lastChange: '2019-08-12T20:54:01.134057Z',
        lastState: 'window-to-cancel',
        orderId: '953712004126-01',
        state: 'ready-for-handling',
      },
    ],
  }),
)

export type Getfeedorderstatus = v.InferOutput<typeof GetfeedorderstatusSchema>

export const HeadersSchema = v.pipe(
  v.object({ key: v.string() }),
  v.metadata({ examples: [{ key: 'value' }] }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const HookSchema = v.pipe(
  v.object({ headers: HeadersSchema, url: v.string() }),
  v.metadata({ examples: [{ headers: { key: 'value' }, url: 'https://endpoint.example/path' }] }),
)

export type Hook = v.InferOutput<typeof HookSchema>

export const Origin2Schema = v.pipe(
  v.object({ Account: v.string(), Key: v.string() }),
  v.metadata({ examples: [{ Account: 'automacaoqa', Key: 'vtexappkey-appvtex' }] }),
)

export type Origin2 = v.InferOutput<typeof Origin2Schema>

export const HookConfigurationSchema = v.pipe(
  v.object({
    CurrentChange: v.string(),
    Domain: v.string(),
    LastChange: v.string(),
    LastState: v.string(),
    OrderId: v.string(),
    Origin: Origin2Schema,
    State: v.string(),
  }),
  v.metadata({
    examples: [
      {
        CurrentChange: '2019-08-14T17:12:48.0965893Z',
        Domain: 'Fulfillment',
        LastChange: '2019-08-14T17:11:39.2550122Z',
        LastState: 'window-to-cancel',
        OrderId: 'v52277740atmc-01',
        Origin: { Account: 'automacaoqa', Key: 'vtexappkey-appvtex' },
        State: 'ready-for-handling',
      },
    ],
  }),
)

export type HookConfiguration = v.InferOutput<typeof HookConfigurationSchema>

export const HookFilterSchema = v.object({
  disableSingleFire: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sets a limit to how many times a specific order shows on the hook, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the hook only once. Send this field if you want to filter `FromOrders`.',
    ),
  ),
  expression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSONata query expression that defines what conditions must be met for an order to be included in the hook. This should only be used in case `type` is `FromOrders`.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of order statuses that should be included in the hook. This should only be used in case `type` is `FromWorkflow`.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.string(), 'FromWorkflow'),
    v.description(
      'Determines what orders appear in the hook and how they are filtered. As shown in the examples above, there are two ways:\r\n\r\n - `FromWorkflow`: the hook will receive order updates only when there is a change or update in the [order status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196). You must send at least one value for the `status` field to determine by which status the orders will be filtered.\r\n\r\n - `FromOrders`: the hook will receive order updates when there is a change in the order. In this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field. You must send the request with values for the `expression` and `disableSingleFire` fields.',
    ),
  ),
})

export type HookFilter = v.InferOutput<typeof HookFilterSchema>

export const HookConfigurationRequestSchema = v.pipe(
  v.object({ filter: HookFilterSchema, hook: HookSchema }),
  v.metadata({
    examples: [
      {
        filter: {
          status: [
            'order-completed',
            'handling',
            'ready-for-handling',
            'waiting-ffmt-authorization',
            'cancel',
          ],
          type: 'FromWorkflow',
        },
        hook: { headers: { key: 'value' }, url: 'https://endpoint.example/path' },
      },
    ],
  }),
)

export type HookConfigurationRequest = v.InferOutput<typeof HookConfigurationRequestSchema>

export const Item1Schema = v.pipe(
  v.object({
    description: v.pipe(
      v.optional(v.string(), '335'),
      v.description(
        'You can use this field for additional information about the SKU being invoiced.',
      ),
    ),
    id: v.pipe(v.string(), v.description('ID of the SKU being invoiced.')),
    price: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        2499,
      ),
      v.description(
        'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      ),
    ),
    quantity: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        2,
      ),
      v.description('Quantity currently in inventory of the SKU being invoiced.'),
    ),
  }),
  v.metadata({ examples: [{ description: '335', id: '1234', price: 10000, quantity: 1 }] }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = v.pipe(
  v.object({
    courier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
      ),
    ),
    dispatchedDate: v.pipe(
      v.optional(v.nullable(v.string()), '2019-02-08T13:16:13.4617653+00:00'),
      v.description('Order dispatch date. May be `null`.'),
    ),
    embeddedInvoice: v.pipe(
      v.optional(
        v.nullable(v.string()),
        '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
      ),
      v.description(
        'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
      ),
    ),
    invoiceKey: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
    invoiceNumber: v.pipe(
      v.nullable(v.string()),
      v.description('Number that identifies the invoice.'),
    ),
    invoiceUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
        ),
      ),
    ),
    invoiceValue: v.pipe(
      v.optional(v.string(), '2499'),
      v.description(
        'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      ),
    ),
    issuanceDate: v.pipe(
      v.string(),
      v.description('Issuance date of the invoice. You must add date and time in this field.'),
      v.metadata({ examples: ['2019-01-31T18:25:43-05:00'] }),
    ),
    items: v.pipe(
      v.array(Item1Schema),
      v.description('Array containing the SKUs that are being invoiced.'),
    ),
    trackingNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
      ),
    ),
    trackingUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        courier: null,
        dispatchedDate: '2019-01-31T18:25:43-05:00',
        invoiceKey: null,
        invoiceNumber: '9999',
        invoiceUrl: null,
        invoiceValue: '10000',
        issuanceDate: '2019-01-302019-01-31T18:25:43-05:00',
        items: [{ id: '1234', price: 10000, quantity: 1 }],
        trackingNumber: null,
        trackingUrl: null,
        type: 'Output',
      },
    ],
  }),
)

export type InvoiceNotificationRequest = v.InferOutput<typeof InvoiceNotificationRequestSchema>

export const Item2Schema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Description of items.')),
    ean: v.pipe(v.nullable(v.string()), v.description('EAN of the SKU.')),
    id: v.pipe(v.string(), v.description("Item's SKU ID, which is a unique numerical identifier.")),
    price: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Item's price."),
    ),
    productId: v.pipe(v.string(), v.description('ID of the Product associated with the item.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Quantity of SKUs.'),
    ),
    refId: v.pipe(v.nullable(v.string()), v.description("Item's reference ID.")),
    seller: v.pipe(v.string(), v.description('Seller related to the order.')),
    sellingPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Details on item's selling price."),
    ),
  }),
  v.metadata({
    examples: [
      {
        description: 'Mangueira Reservatório Ao Cavalete',
        ean: null,
        id: '195',
        price: 7390,
        productId: '134',
        quantity: 1,
        refId: 'TE3121110',
        seller: '1',
        sellingPrice: 7390,
      },
    ],
  }),
)

export type Item2 = v.InferOutput<typeof Item2Schema>

export const ListSchema = v.pipe(
  v.object({
    ShippingEstimatedDate: v.nullable(v.string()),
    ShippingEstimatedDateMax: v.nullable(v.string()),
    ShippingEstimatedDateMin: v.nullable(v.string()),
    affiliateId: v.string(),
    authorizedDate: v.nullable(v.string()),
    callCenterOperatorName: v.nullable(v.string()),
    clientName: v.string(),
    creationDate: v.string(),
    currencyCode: v.string(),
    items: v.nullable(v.string()),
    lastMessageUnread: v.nullable(v.string()),
    listId: v.nullable(v.string()),
    listType: v.nullable(v.string()),
    marketPlaceOrderId: v.nullable(v.string()),
    orderId: v.string(),
    orderIsComplete: v.boolean(),
    origin: v.string(),
    paymentNames: v.string(),
    salesChannel: v.string(),
    sequence: v.string(),
    status: v.string(),
    statusDescription: v.pipe(
      v.string(),
      v.description(
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
      ),
    ),
    totalItems: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    workflowInErrorState: v.boolean(),
    workflowInRetry: v.boolean(),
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

export const List1Schema = v.pipe(
  v.object({
    ShippingEstimatedDate: v.pipe(v.nullable(v.string()), v.description('Estimate shipping date.')),
    ShippingEstimatedDateMax: v.pipe(
      v.nullable(v.string()),
      v.description('The most extended shipping estimation possible.'),
    ),
    ShippingEstimatedDateMin: v.pipe(
      v.nullable(v.string()),
      v.description('The least extended shipping estimation possible.'),
    ),
    affiliateId: v.pipe(
      v.string(),
      v.description(
        'Corresponds to the three-digits [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
      ),
    ),
    authorizedDate: v.pipe(v.nullable(v.string()), v.description('Authorized order date.')),
    callCenterOperatorName: v.pipe(
      v.nullable(v.string()),
      v.description('Call center operator responsible for the order.'),
    ),
    clientName: v.pipe(v.string(), v.description("Order's customer name.")),
    creationDate: v.pipe(v.string(), v.description("Order's creation date.")),
    currencyCode: v.pipe(
      v.nullable(v.string()),
      v.description('Currency code in ISO 4217. For example, `BRL`.'),
    ),
    items: v.pipe(
      v.nullable(v.array(Item2Schema)),
      v.description("Information about order's items"),
      v.metadata({ deprecated: true }),
    ),
    lastMessageUnread: v.pipe(
      v.nullable(v.string()),
      v.description('Last sent transactional message.'),
    ),
    listId: v.pipe(v.nullable(v.string()), v.description('Related Gift List ID.')),
    listType: v.pipe(v.nullable(v.string()), v.description('Related Gift list type.')),
    marketPlaceOrderId: v.pipe(v.nullable(v.string()), v.description('Marketplace order ID.')),
    orderId: v.pipe(
      v.string(),
      v.description('Order ID is a unique code that identifies an order.'),
    ),
    orderIsComplete: v.pipe(
      v.boolean(),
      v.description(
        'If it is a completed order (`true`) or not (`false`). For more information, see [Order flow and status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
      ),
    ),
    origin: v.pipe(v.string(), v.description('Order Origin, if `Marketplace` or `Fulfillment`.')),
    paymentNames: v.pipe(v.nullable(v.string()), v.description('Payment system name.')),
    salesChannel: v.pipe(
      v.string(),
      v.description(
        'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
      ),
    ),
    sequence: v.pipe(
      v.string(),
      v.description(
        'Six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
      ),
    ),
    statusDescription: v.pipe(
      v.string(),
      v.description(
        'Status description which is displayed on the Admin panel. This field is deprecated and may not return any value.',
      ),
      v.metadata({ deprecated: true }),
    ),
    totalItems: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Order's total amount of items."),
    ),
    totalValue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total value amount.'),
    ),
    workflowInErrorState: v.pipe(
      v.boolean(),
      v.description('If there is a work flow error (`true`) or not (`false`).'),
    ),
    workflowInRetry: v.pipe(
      v.boolean(),
      v.description('If the order is in a work flow retry (`true`) or not (`false`).'),
    ),
  }),
  v.metadata({
    examples: [
      {
        ShippingEstimatedDate: '2019-02-04T20:33:46+00:00',
        ShippingEstimatedDateMax: null,
        ShippingEstimatedDateMin: null,
        affiliateId: 'GTB',
        authorizedDate: '2019-01-28T20:33:04+00:00',
        callCenterOperatorName: null,
        clientName: 'Cunha VTEX',
        creationDate: '2019-01-28T20:09:43+00:00',
        currencyCode: 'BRL',
        items: [
          {
            description: 'Reservoir hose',
            ean: null,
            id: '195',
            price: 7390,
            productId: '134',
            quantity: 1,
            refId: 'TE3121110',
            seller: '1',
            sellingPrice: 7390,
          },
          {
            description: 'Reservoir filter',
            ean: null,
            id: '238',
            price: 5190,
            productId: '162',
            quantity: 1,
            refId: 'XC459N610CA',
            seller: '1',
            sellingPrice: 5190,
          },
        ],
        lastMessageUnread:
          ' Lux Store Seu pedido foi alterado! Pedido realizado em: 28/01/2019 Olá, Rodrigo. Seu pedido foi alterado. Seguem informações abaixo: ',
        listId: null,
        listType: null,
        marketPlaceOrderId: null,
        orderId: '1172452900788-01',
        orderIsComplete: true,
        origin: 'Marketplace',
        paymentNames: 'Boleto Bancário',
        salesChannel: '1',
        sequence: '502556',
        status: 'handling',
        statusDescription: 'Preparing for delivery',
        totalItems: 1,
        totalValue: 1160,
        workflowInErrorState: false,
        workflowInRetry: false,
      },
    ],
  }),
)

export type List1 = v.InferOutput<typeof List1Schema>

export const PagingSchema = v.pipe(
  v.object({
    currentPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    perPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const TotalItemsSchema = v.pipe(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: Facets1Schema,
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: FacetsSchema,
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.number(),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.number(),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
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
    facets: v.pipe(v.array(v.string()), v.description('')),
    list: v.pipe(v.array(ListSchema), v.description('')),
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

export const RegisterChangeSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(v.string(), v.description('Date of order change.')),
      orderId: v.pipe(v.string(), v.description('ID of the order.')),
      receipt: v.pipe(v.string(), v.description('Receipt')),
    }),
  ),
  v.metadata({
    examples: [
      {
        date: '2019-02-08T13:54:33.6868469+00:00',
        orderId: 'v502538llux-01',
        receipt: '535d4581-a2a2-4fd2-a206-1c61eae91b1e',
      },
    ],
  }),
)

export type RegisterChange = v.InferOutput<typeof RegisterChangeSchema>

export const RegisterChangeRequestSchema = v.pipe(
  v.object({
    discountValue: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        100,
      ),
      v.description(
        'This field can be used to apply a discount to the total value of the order. Value in cents.',
      ),
    ),
    incrementValue: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        100,
      ),
      v.description(
        'This field can be used to increment the total value of the order. Value in cents.',
      ),
    ),
    itemsAdded: v.optional(
      v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.optional(v.string(), '0'), v.description('Product ID of the item.')),
            price: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                2499,
              ),
              v.description('Price of the item in cents.'),
            ),
            quantity: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                1,
              ),
              v.description('Amount of items to be added.'),
            ),
          }),
        ),
        v.description('List of items that should be added to the order.'),
      ),
    ),
    itemsRemoved: v.optional(
      v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.optional(v.string(), '0'), v.description('Product ID of the item.')),
            price: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                2499,
              ),
              v.description('Price of the item in cents.'),
            ),
            quantity: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                1,
              ),
              v.description('Amount of items to be removed.'),
            ),
          }),
        ),
        v.description('List of items that should be removed from the order.'),
      ),
    ),
    reason: v.pipe(
      v.optional(v.string(), 'Stock shortage'),
      v.description(
        'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
      ),
    ),
    requestId: v.pipe(
      v.optional(v.string(), 'change-request-0123'),
      v.description(
        'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        discountValue: 1000,
        incrementValue: 0,
        itemsAdded: [{ id: '234788', price: 200, quantity: 1 }],
        itemsRemoved: [{ id: '234794', price: 600, quantity: 2 }],
        reason: 'Promoção dada por telefone',
        requestId: 'change-request-0123',
      },
    ],
  }),
)

export type RegisterChangeRequest = v.InferOutput<typeof RegisterChangeRequestSchema>

export const TotalItems1Schema = v.pipe(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.object({}),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      {
        Count: 19,
        Facets: {},
        Max: 0,
        Mean: 0,
        Min: 0,
        Missing: 0,
        StdDev: 0,
        Sum: 0,
        SumOfSquares: 0,
      },
    ],
  }),
)

export type TotalItems1 = v.InferOutput<typeof TotalItems1Schema>

export const TotalValue1Schema = v.pipe(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Facets: v.object({}),
    Max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Mean: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StdDev: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Sum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SumOfSquares: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      {
        Count: 19,
        Facets: {},
        Max: 0,
        Mean: 0,
        Min: 0,
        Missing: 0,
        StdDev: 0,
        Sum: 0,
        SumOfSquares: 0,
      },
    ],
  }),
)

export type TotalValue1 = v.InferOutput<typeof TotalValue1Schema>

export const Stats3Schema = v.pipe(
  v.object({ totalItems: TotalItems1Schema, totalValue: TotalValue1Schema }),
  v.metadata({
    examples: [
      {
        totalItems: {
          Count: 19,
          Facets: {},
          Max: 0,
          Mean: 0,
          Min: 0,
          Missing: 0,
          StdDev: 0,
          Sum: 0,
          SumOfSquares: 0,
        },
        totalValue: {
          Count: 19,
          Facets: {},
          Max: 0,
          Mean: 0,
          Min: 0,
          Missing: 0,
          StdDev: 0,
          Sum: 0,
          SumOfSquares: 0,
        },
      },
    ],
  }),
)

export type Stats3 = v.InferOutput<typeof Stats3Schema>

export const Stats2Schema = v.pipe(
  v.object({ stats: Stats3Schema }),
  v.metadata({
    examples: [
      {
        stats: {
          totalItems: {
            Count: 19,
            Facets: {},
            Max: 0,
            Mean: 0,
            Min: 0,
            Missing: 0,
            StdDev: 0,
            Sum: 0,
            SumOfSquares: 0,
          },
          totalValue: {
            Count: 19,
            Facets: {},
            Max: 0,
            Mean: 0,
            Min: 0,
            Missing: 0,
            StdDev: 0,
            Sum: 0,
            SumOfSquares: 0,
          },
        },
      },
    ],
  }),
)

export type Stats2 = v.InferOutput<typeof Stats2Schema>

export const TestJSONataExpressionSchema = v.object({
  Document: v.pipe(v.string(), v.description('JSON document to be evaluated by the expression.')),
  Expression: v.pipe(v.string(), v.description('JSONata expression to be tested.')),
})

export type TestJSONataExpression = v.InferOutput<typeof TestJSONataExpressionSchema>

export const UpdateTrackingStatusSchema = v.pipe(
  v.object({ date: v.string(), orderId: v.string(), receipt: v.string() }),
  v.metadata({
    examples: [
      {
        date: '2017-03-29T18:04:31.0521233+00:00',
        orderId: 'v501245lspt-01',
        receipt: 'f67d33a8029c42ce9a8f07fc17f54449',
      },
    ],
  }),
)

export type UpdateTrackingStatus = v.InferOutput<typeof UpdateTrackingStatusSchema>

export const UpdateTrackingStatusRequestSchema = v.pipe(
  v.object({
    deliveredDate: v.pipe(
      v.optional(v.nullable(v.string()), '2022-10-01 21:15'),
      v.description(
        'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
      ),
    ),
    events: v.pipe(v.array(EventSchema), v.description('')),
    isDelivered: v.boolean(),
  }),
  v.metadata({
    examples: [
      {
        deliveredDate: null,
        events: [
          {
            city: 'Rio de Janeiro',
            date: '2015-06-23',
            description: 'Coletado pela transportadora',
            state: 'RJ',
          },
          {
            city: 'Sao Paulo',
            date: '2015-06-24',
            description: 'A caminho de Curitiba',
            state: 'SP',
          },
        ],
        isDelivered: false,
      },
    ],
  }),
)

export type UpdateTrackingStatusRequest = v.InferOutput<typeof UpdateTrackingStatusRequestSchema>

export const UpdatepartialinvoiceSendTrackingNumberSchema = v.pipe(
  v.object({ date: v.string(), orderId: v.string(), receipt: v.string() }),
  v.metadata({
    examples: [
      {
        date: '2019-02-08T13:16:13.4617653+00:00',
        orderId: '00-v5195004lux-01',
        receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
      },
    ],
  }),
)

export type UpdatepartialinvoiceSendTrackingNumber = v.InferOutput<
  typeof UpdatepartialinvoiceSendTrackingNumberSchema
>

export const UpdatepartialinvoiceSendTrackingNumberRequestSchema = v.pipe(
  v.object({
    courier: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the carrier responsible for delivering the order.'),
    ),
    dispatchedDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
      ),
    ),
    trackingNumber: v.pipe(
      v.string(),
      v.description('The number code that identifies the order tracking.'),
    ),
    trackingUrl: v.pipe(v.nullable(v.string()), v.description('Package tracking URL.')),
  }),
  v.metadata({
    examples: [
      {
        courier: 'carrierOne',
        dispatchedDate: '2022-02-08T13:16:13.4617653+00:00',
        trackingNumber: '87658',
        trackingUrl: 'https://www.tracking.com/url',
      },
    ],
  }),
)

export type UpdatepartialinvoiceSendTrackingNumberRequest = v.InferOutput<
  typeof UpdatepartialinvoiceSendTrackingNumberRequestSchema
>

export const UserorderdetailsSchema = v.pipe(
  v.object({
    affiliateId: v.pipe(
      v.string(),
      v.description(
        'Corresponds to the three-digit [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
      ),
    ),
    allowCancellation: v.pipe(
      v.boolean(),
      v.description(
        'When set as `true`, the order can be canceled, and when set as `false`, it is no longer possible to cancel the order.',
      ),
    ),
    allowEdition: v.pipe(
      v.boolean(),
      v.description(
        'When set as `true`, the order can be edited, and when set as `false`, it is no longer possible to edit the order.',
      ),
    ),
    authorizedDate: v.pipe(v.string(), v.description('Authorized order date.')),
    callCenterOperatorData: v.pipe(
      v.nullable(v.string()),
      v.description('Call center operator responsible for the order.'),
    ),
    cancelReason: v.pipe(v.nullable(v.string()), v.description('Reason for order cancellation.')),
    cancellationData: v.pipe(
      v.object({
        CancellationDate: v.pipe(
          v.string(),
          v.description('The date when the order was cancelled.'),
        ),
        Reason: v.pipe(v.string(), v.description('The reason why the order was cancelled.')),
        RequestedByPaymentNotification: v.pipe(
          v.boolean(),
          v.description(
            'If the order cancellation was requested by the payment gateway (`true`) or not (`false`).',
          ),
        ),
        RequestedBySellerNotification: v.pipe(
          v.boolean(),
          v.description(
            'If the order cancellation was requested by the seller (`true`) or not (`false`).',
          ),
        ),
        RequestedBySystem: v.pipe(
          v.boolean(),
          v.description(
            'If the order cancellation was made by the system (`true`) or not (`false`). This type of order cancellation happens in [incomplete orders](https://help.vtex.com/en/tutorial/how-incomplete-orders-work--tutorials_294), for example.',
          ),
        ),
        RequestedByUser: v.pipe(
          v.boolean(),
          v.description(
            'If the order cancellation was requested by the costumer (`true`) or not (`false`).',
          ),
        ),
      }),
      v.description('Information about order cancellation, when it applies.'),
    ),
    changesAttachment: ChangesAttachmentSchema,
    checkedInPickupPointId: v.pipe(
      v.string(),
      v.description(
        'If the field `isCheckedIn` is set as `true`, the `checkedInPickupPointId` will retrieve the ID of the physical store where the order was made.',
      ),
    ),
    clientPreferencesData: v.pipe(
      v.object({
        locale: v.pipe(
          v.string(),
          v.description("Customer's prefered language while accessing the store."),
        ),
        optinNewsLetter: v.pipe(
          v.boolean(),
          v.description(
            'When set as `true`, this field indicates customers opted to receive the newsletters, and when set as `false`, it means they did not.',
          ),
        ),
      }),
      v.description("Information about customer's preferences."),
    ),
    clientProfileData: ClientProfileDataSchema,
    commercialConditionData: v.pipe(
      v.nullable(v.string()),
      v.description('Information about commercial conditions.'),
    ),
    creationDate: v.pipe(v.string(), v.description("Order's creation date.")),
    customData: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Custom information in the order. This field is useful for storing data not included in other fields, for example, a message for a gift or a name to be printed in a shirt.',
      ),
    ),
    followUpEmail: v.pipe(
      v.string(),
      v.description("Email of the store's employee responsible for managing the order."),
    ),
    giftRegistryData: v.pipe(
      v.nullable(v.string()),
      v.description('Information about gift list, when it applies.'),
    ),
    hostname: v.pipe(v.string(), v.description('Account Hostname registered in License Manager.')),
    invoiceData: v.pipe(
      v.nullable(v.object({})),
      v.description("Information pertinent to the order's invoice."),
    ),
    invoicedDate: v.pipe(v.nullable(v.string()), v.description("Order's invoice date.")),
    isCheckedIn: v.pipe(
      v.boolean(),
      v.description(
        'This field is set `true` when the order was made via inStore and `false` when it was not.',
      ),
    ),
    isCompleted: v.pipe(
      v.boolean(),
      v.description(
        "When set as `true`, the order's payment has been settled, and when set as `false`, it has not been settled yet.",
      ),
    ),
    itemMetadata: v.pipe(
      v.object({
        Items: v.pipe(
          v.array(
            v.object({
              AssemblyOptions: v.pipe(
                v.array(
                  v.object({
                    Composition: v.pipe(
                      v.nullable(v.object({})),
                      v.description("Displays the attachment's composition."),
                    ),
                    Id: v.pipe(
                      v.string(),
                      v.description('ID of the attachment related to the order.'),
                    ),
                    InputValues: v.pipe(
                      v.nullable(v.object({})),
                      v.description("Displays the attachment's content."),
                    ),
                    Name: v.pipe(
                      v.string(),
                      v.description('Name of the attachment related to the order.'),
                    ),
                    Required: v.pipe(
                      v.boolean(),
                      v.description(
                        'If this field is set as `true`, when the customer purchases the item sending the attachment is required, and when set as `false`, sending the attachment is optional.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Displays information about [assembly options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH) related to the item, if there are any.',
                ),
              ),
              DetailUrl: v.pipe(v.string(), v.description('URL slug of the item.')),
              Ean: v.pipe(v.string(), v.description('EAN of the item.')),
              Id: v.pipe(
                v.string(),
                v.description("Item's SKU ID, which is a unique numerical identifier."),
              ),
              ImageUrl: v.pipe(v.string(), v.description("Item's SKU image URL.")),
              Name: v.pipe(
                v.string(),
                v.description('Name of the item as displayed to customers in the storefront.'),
              ),
              ProductId: v.pipe(
                v.string(),
                v.description('ID of the Product associated with the item.'),
              ),
              RefId: v.pipe(v.string(), v.description("Item's reference ID.")),
              Seller: v.pipe(
                v.string(),
                v.description('Seller ID that identifies the seller the item belongs to.'),
              ),
              SkuName: v.pipe(
                v.string(),
                v.description('Name of the SKU corresponding to the item.'),
              ),
            }),
          ),
          v.description('Metadata items.'),
        ),
      }),
      v.description("Metadata information about the order's items."),
    ),
    items: v.pipe(v.array(ItemSchema), v.description("Information about order's items.")),
    lastChange: v.pipe(v.string(), v.description("Order's last change date.")),
    lastMessage: v.pipe(v.nullable(v.string()), v.description('Last sent transactional message.')),
    marketingData: v.pipe(
      v.object({
        coupon: v.pipe(v.string(), v.description("Coupon's code information.")),
        id: v.pipe(v.string(), v.description('Object ID which expected value is `marketingData`.')),
        marketingTags: v.pipe(
          v.array(v.string()),
          v.description(
            'Marketing tags information. This field can be used to register campaign data or informative tags regarding promotions.',
          ),
        ),
        utmCampaign: v.pipe(
          v.string(),
          v.description(
            'Value of the `utm_campaign` parameter of the URL that led to the request.',
          ),
        ),
        utmMedium: v.pipe(
          v.string(),
          v.description('Value of the `utm_medium` parameter of the URL that led to the request.'),
        ),
        utmPartner: v.pipe(v.string(), v.description('UTM Source Parameters.')),
        utmSource: v.pipe(
          v.string(),
          v.description('Value of the `utm_source` parameter of the URL that led to the request.'),
        ),
        utmiCampaign: v.pipe(v.string(), v.description('Internal UTM value `utmi_cp`.')),
        utmiPart: v.pipe(v.string(), v.description('Internal UTM value `utmi_pc`.')),
        utmipage: v.pipe(v.string(), v.description('Internal UTM value `utmi_p`.')),
      }),
      v.description(
        'Information about promotions and marketing. For example, coupon tracking information and internal or external UTMs.',
      ),
    ),
    marketplace: MarketplaceSchema,
    marketplaceItems: v.pipe(v.array(v.string()), v.description('Marketplace details object.')),
    marketplaceOrderId: v.pipe(v.string(), v.description('Marketplace order ID.')),
    marketplaceServicesEndpoint: v.pipe(
      v.string(),
      v.description('Marketplace services endpoint.'),
    ),
    merchantName: v.pipe(v.string(), v.description('Name of the merchant.')),
    openTextField: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional field with order\'s additional information. This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
      ),
    ),
    orderFormId: v.pipe(
      v.string(),
      v.description('[Order form](https://developers.vtex.com/docs/guides/orderform-fields) ID. '),
    ),
    orderGroup: v.pipe(v.string(), v.description("Order's group ID.")),
    orderId: v.pipe(
      v.string(),
      v.description('Order ID is a unique code that identifies an order.'),
    ),
    origin: v.pipe(v.string(), v.description('Order Origin, if `Marketplace` or `Fulfillment`.')),
    packageAttachment: PackageAttachmentSchema,
    paymentData: PaymentDataSchema,
    ratesAndBenefitsData: RatesAndBenefitsDataSchema,
    roundingError: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Rounding error total amount, if it applies. For example, in orders with a discount over non-integer multiplier items, the rounding price is performed per item, not after the sum of all items. That can cause a difference in the total discount amount, which is informed in this field.',
      ),
    ),
    salesChannel: v.pipe(
      v.string(),
      v.description(
        'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
      ),
    ),
    sellerOrderId: v.pipe(
      v.string(),
      v.description(
        'ID of the seller related to the order. It can be a VTEX seller or an external seller.',
      ),
    ),
    sellers: v.pipe(
      v.array(SellerSchema),
      v.description('List of all sellers associated with the order.'),
    ),
    sequence: v.pipe(
      v.string(),
      v.description(
        'Sequence is a six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
      ),
    ),
    shippingData: ShippingDataSchema,
    status: v.pipe(
      v.string(),
      v.description(
        'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
      ),
    ),
    statusDescription: v.pipe(
      v.string(),
      v.description(
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
      ),
      v.metadata({ deprecated: true }),
    ),
    storePreferencesData: StorePreferencesDataSchema,
    subscriptionData: v.pipe(
      v.nullable(
        v.object({
          SubscriptionGroupId: v.pipe(
            v.string(),
            v.description(
              "ID of the subscription's group. If this field returns `null` and the `executionCount` is `0`, the order is the first one with subscriptions.",
            ),
          ),
          Subscriptions: v.pipe(
            v.nullable(
              v.array(
                v.object({
                  ExecutionCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Position of the order in the subscription cycle. The first order will have the value `0`, the second will have the value `1`, and so on.',
                    ),
                  ),
                  ItemIndex: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "Each item in the subscriptions' order is identified by an index. The position starts in`0`, followed by `1`, `2`, and so on.",
                    ),
                  ),
                  Plan: v.pipe(
                    v.object({
                      frequency: v.pipe(
                        v.object({
                          interval: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "Number of the time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the field's value will correspond to days, for `MONTHLY` to months, and so on.",
                            ),
                          ),
                          periodicity: v.pipe(
                            v.string(),
                            v.description(
                              'Defines the subscriptions recurrence period. The possible values are `DAILY`,`WEEKLY`, `MONTHLY` and `YEARLY`.',
                            ),
                          ),
                        }),
                        v.description("Information about subscriptions' recurrence."),
                      ),
                      type: v.pipe(v.string(), v.description('Type of plan.')),
                      validity: v.pipe(
                        v.object({
                          begin: v.pipe(
                            v.string(),
                            v.description(
                              "Subscriptions' beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
                            ),
                          ),
                          end: v.pipe(
                            v.string(),
                            v.description(
                              "Subscriptions' ending date with the format `yyyy-mm-ddThh:mm:ss`.",
                            ),
                          ),
                        }),
                        v.description(
                          'Information about the period during which the subscription will be valid.',
                        ),
                      ),
                    }),
                    v.description("Information about the subscription's validility and frequency."),
                  ),
                  PriceAtSubscriptionDate: v.pipe(
                    v.number(),
                    v.description(
                      'Price of the order when the customer signed up for subscriptions. Subscriptions created from Admin UI or APIs do not have an original order, so the field returns `0.0`. This field was valid only for Subscriptions v2 and is deprecated in Subscriptions v3.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
            ),
            v.description('List with subscriptions and their details.'),
          ),
        }),
      ),
      v.description(
        'Information about [subscriptions](https://help.vtex.com/tutorial/how-subscriptions-work--frequentlyAskedQuestions_4453).',
      ),
    ),
    taxData: v.pipe(
      v.object({
        areTaxesDesignatedByMarketplace: v.pipe(
          v.boolean(),
          v.description(
            'If the taxes were designated by the marketplace (`true`), or not (`false`).',
          ),
        ),
        taxInfoCollection: v.pipe(
          v.array(
            v.object({
              itemIndex: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item's indexing number."),
              ),
              priceTags: v.pipe(
                v.array(
                  v.object({
                    isPercentual: v.pipe(
                      v.boolean(),
                      v.description('If the tax is a percentage (`true`) or note (`false`).'),
                    ),
                    name: v.pipe(v.string(), v.description('Name that identifies the tax.')),
                    rawValue: v.pipe(
                      v.string(),
                      v.description('The amount that corresponds to the tax.'),
                    ),
                  }),
                ),
                v.description('Price tag information.'),
              ),
              sku: v.pipe(
                v.string(),
                v.description('Alphanumeric sequence that identifies an SKU.'),
              ),
            }),
          ),
          v.description("Array with taxes' details."),
        ),
      }),
      v.description("Order's tax information."),
    ),
    totals: v.pipe(v.array(TotalSchema), v.description("List with details about orders' totals.")),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Order's total amount."),
    ),
  }),
  v.metadata({
    examples: [
      {
        affiliateId: '',
        allowCancellation: true,
        allowEdition: false,
        authorizedDate: '2019-01-28T20:33:04+00:00',
        callCenterOperatorData: null,
        cancelReason: 'The size was too big.',
        cancellationData: {
          CancellationDate: '2022-10--05T15:40:33',
          Reason: 'Item was too big in the client.',
          RequestedByPaymentNotification: false,
          RequestedBySellerNotification: false,
          RequestedBySystem: false,
          RequestedByUser: true,
        },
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
                orderId: 'v502556llux-01',
                receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
              },
            },
          ],
          id: 'changeAttachment',
        },
        checkedInPickupPointId: 'storeNameExample_901',
        clientPreferencesData: { locale: 'en-US', optinNewsLetter: false },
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
          lastName: 'Cunha',
          phone: '+5521972321094',
          stateInscription: null,
          tradeName: null,
          userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
        },
        commercialConditionData: null,
        creationDate: '2019-01-28T20:09:43.899958+00:00',
        customData: null,
        followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
        giftRegistryData: null,
        hostname: 'luxstore',
        invoiceData: null,
        invoicedDate: null,
        isCheckedIn: false,
        isCompleted: true,
        itemMetadata: {
          Items: [
            {
              AssemblyOptions: [
                {
                  Composition: {},
                  Id: 'vtex.subscription.plan-ana',
                  InputValues: {
                    'vtex.subscription.key.frequency': {
                      Domain: ['4 month', '1 month'],
                      MaximumNumberOfCharacters: 8,
                    },
                  },
                  Name: 'vtex.subscription.plan-ana',
                  Required: false,
                },
              ],
              DetailUrl: '/catfood/p',
              Ean: '43673557',
              Id: '18',
              ImageUrl:
                'http://store.vteximg.com.br/ids/155392-55-55/AlconKOI.jpg?v=635918402228600000',
              Name: 'Cat food',
              ProductId: '6',
              RefId: '105',
              Seller: '1',
              SkuName: 'Cat food',
            },
          ],
        },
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
            assemblies: [],
            attachmentOfferings: [
              {
                name: 'vtex.subscription.weekly',
                required: false,
                schema: {
                  'vtex.subscription.key.frequency': {
                    Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                    MaximumNumberOfCharacters: 7,
                  },
                },
              },
            ],
            attachments: [],
            bundleItems: [],
            callCenterOperator: 'callCenterOp5473869',
            commission: 0,
            components: [],
            costPrice: 52,
            detailUrl: '/bay-max-9429485/p',
            ean: null,
            freightCommission: 0,
            id: '1234568358',
            imageUrl:
              'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
            isGift: false,
            itemAttachment: { content: {}, name: null },
            listPrice: 3290,
            lockId: '00-v502556llux-01',
            manualPrice: null,
            measurementUnit: 'un',
            name: 'Bay Max L',
            offerings: [],
            params: [],
            parentAssemblyBinding: null,
            parentItemIndex: null,
            preSaleDate: null,
            price: 3290,
            priceDefinitions: {
              calculatedSellingPrice: 99,
              sellingPrices: [{ quantity: 1, value: 99 }],
              total: 99,
            },
            priceTags: [],
            priceValidUntil: null,
            productId: '9429485',
            quantity: 1,
            refId: 'BIGHEROBML',
            rewardValue: 0,
            seller: '1',
            sellerSku: '1234568358',
            sellingPrice: 3290,
            serialNumbers: '3',
            shippingPrice: null,
            tax: 0,
            taxCode: null,
            uniqueId: '87F0945396994B349158C7D9C9941442',
            unitMultiplier: 1,
          },
        ],
        lastChange: '2019-02-06T20:46:11.7010747+00:00',
        lastMessage: null,
        marketingData: {
          coupon: 'sale',
          id: 'marketingData',
          marketingTags: ['vtex-subscription'],
          utmCampaign: 'christmas',
          utmMedium: 'utm medium',
          utmPartner: 'utm partner',
          utmSource: 'fb',
          utmiCampaign: ' ',
          utmiPart: ' ',
          utmipage: ' ',
        },
        marketplace: {
          baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
          isCertified: null,
          name: 'luxstore',
        },
        marketplaceItems: [],
        marketplaceOrderId: '',
        marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        merchantName: 'luxstore',
        openTextField: null,
        orderFormId: 'caae7471333e403f959fa5fd66951340',
        orderGroup: 'v502556lspt',
        orderId: 'v502556llux-01',
        origin: 'Marketplace',
        packageAttachment: { packages: [] },
        paymentData: {
          transactions: [
            {
              isActive: true,
              merchantName: 'luxstore',
              payments: [
                {
                  accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                  bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
                  bankIssuedInvoiceBarCodeType: 'i25',
                  bankIssuedInvoiceIdentificationNumber:
                    '23797770100000019003099260100022107500729050',
                  bankIssuedInvoiceIdentificationNumberFormatted:
                    '32534.95739 75945.24534 54395.734214 5',
                  billingAddress: {},
                  cardHolder: null,
                  cardNumber: null,
                  connectorResponses: {
                    Message: 'logMessage',
                    ReturnCode: '200',
                    Tid: '94857956',
                    authId: '857956',
                  },
                  cvv2: null,
                  dueDate: '2019-02-02',
                  expireMonth: null,
                  expireYear: null,
                  firstDigits: null,
                  giftCardAsDiscount: false,
                  giftCardCaption: null,
                  giftCardId: null,
                  giftCardName: null,
                  giftCardProvider: 'presentCard',
                  group: 'bankInvoice',
                  id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                  installments: 1,
                  koinUrl: 'koinURL',
                  lastDigits: null,
                  parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
        sellerOrderId: '00-v502556llux-01',
        sellers: [
          {
            fulfillmentEndpoint:
              'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
            id: '1',
            logo: 'https://sellersLogo/images.png',
            name: 'Lux Store',
          },
        ],
        sequence: '502556',
        shippingData: {
          address: {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '10',
            country: 'BRA',
            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '518',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
          },
          id: 'shippingData',
          logisticsInfo: [
            {
              addressId: '-1425945657910',
              deliveryChannel: 'delivery',
              deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
              deliveryCompany: 'Todos os CEPS',
              deliveryIds: [
                {
                  accountCarrierName: 'recorrenciaqa',
                  courierId: '197a56f',
                  courierName: 'Todos os CEPS',
                  dockId: '1',
                  kitItemDetails: [],
                  quantity: 1,
                  warehouseId: '1_1',
                },
              ],
              deliveryWindow: null,
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              itemIndex: 0,
              listPrice: 1160,
              lockTTL: '10d',
              pickupPointId: '1_VTEX-RJ',
              pickupStoreInfo: {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
              },
              polygonName: 'region56',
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
                  lockTTL: '12d',
                  name: 'Normal',
                  pickupDistance: 29.861602783203125,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region13',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '0d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Expressa',
                  lockTTL: '12d',
                  name: 'Expressa',
                  pickupDistance: 29.861602783203125,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region13',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '0d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Quebra Kit',
                  lockTTL: '12d',
                  name: 'Quebra Kit',
                  pickupDistance: 29.861602783203125,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region13',
                  price: 1392,
                  shippingEstimate: '2bd',
                  transitTime: '0d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Sob Encomenda',
                  lockTTL: '12d',
                  name: 'Sob Encomenda',
                  pickupDistance: 29.861602783203125,
                  pickupPointId: '1_VTEX-RJ',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region13',
                  price: 1392,
                  shippingEstimate: '32bd',
                  transitTime: '0d',
                },
              ],
              transitTime: '3d',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
            },
          ],
          selectedAddresses: [
            {
              addressId: '-1425945657910',
              addressType: 'residential',
              city: 'Rio de Janeiro',
              complement: '10',
              country: 'BRA',
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              geoCoordinates: [],
              neighborhood: 'Botafogo',
              number: '518',
              postalCode: '22250-040',
              receiverName: 'Rodrigo Cunha',
              reference: null,
              state: 'RJ',
              street: 'Praia de Botafogo',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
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
        subscriptionData: {
          SubscriptionGroupId: 'A64AC73C0FB8693A7ADB4AC69CA4FD5F',
          Subscriptions: [
            {
              ExecutionCount: 724,
              ItemIndex: 0,
              Plan: {
                frequency: { interval: 1, periodicity: 'DAILY' },
                type: 'RECURRING_PAYMENT',
                validity: {
                  begin: '2022-01-10T00:00:00.0000000+00:00',
                  end: '2024-02-03T00:00:00.0000000+00:00',
                },
              },
              PriceAtSubscriptionDate: 100,
            },
          ],
        },
        taxData: {
          areTaxesDesignatedByMarketplace: true,
          taxInfoCollection: [
            {
              itemIndex: 0,
              priceTags: [
                {
                  isPercentual: false,
                  name: 'Taxes (Magazine Luisa)',
                  rawValue: 'COLOCAR_O_VALOR_SEM_DECIMAL',
                },
              ],
              sku: 'COLOCAR_O_SKUID',
            },
          ],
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
)

export type Userorderdetails = v.InferOutput<typeof UserorderdetailsSchema>

export const UserorderslistSchema = v.pipe(
  v.object({
    facets: v.pipe(v.array(v.string()), v.description('')),
    list: v.pipe(v.array(List1Schema), v.description("List with user's orders details.")),
    paging: PagingSchema,
    stats: Stats2Schema,
  }),
  v.description('Order list object.'),
  v.metadata({
    examples: [
      {
        facets: [],
        list: [
          {
            ShippingEstimatedDate: '2019-02-04T20:33:46+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: '2019-01-28T20:33:04+00:00',
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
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
            ShippingEstimatedDate: null,
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2018-08-28T17:42:40+00:00',
            currencyCode: 'BRL',
            items: null,
            lastMessageUnread:
              ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502449llux-02 Resumo Itens R$ 1.178,98 Entrega R$ 6,90 Total R$ 1.185,88',
            listId: null,
            listType: null,
            marketPlaceOrderId: null,
            orderId: 'v502449llux-02',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: 'Promissory',
            salesChannel: '1',
            sequence: '502452',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 12,
            totalValue: 118588,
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
            clientName: 'Cunha VTEX',
            creationDate: '2018-08-28T17:42:28.9171556+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Mangueira Reservatório Ao Cavalete',
                ean: null,
                id: '195',
                price: 7390,
                productId: '134',
                quantity: 1,
                refId: 'TE3121110',
                seller: '1',
                sellingPrice: 7390,
              },
              {
                description: 'Mangueira Filtro',
                ean: null,
                id: '238',
                price: 5190,
                productId: '162',
                quantity: 1,
                refId: 'XC459N610CA',
                seller: '1',
                sellingPrice: 5190,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v502449llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '502449',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 0,
            totalValue: 21526180,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2017-07-29T19:24:20.7444363+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2017-07-25T23:17:36.7963248+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Aquecedor Britania 1500 Branco',
                ean: '1235567890143',
                id: '1234568212',
                price: 35599,
                productId: '1000200',
                quantity: 1,
                refId: 'branquinho',
                seller: '1',
                sellingPrice: 35599,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v502058llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '502058',
            status: 'invoiced',
            statusDescription: 'Faturado',
            totalItems: 0,
            totalValue: 35599,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2017-06-27T13:59:49.7705236+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2017-06-26T16:57:58.9986524+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Boneco do Mário',
                ean: 'bonecomario',
                id: '1234568183',
                price: 150363,
                productId: '1000257',
                quantity: 1,
                refId: 'bonecomario',
                seller: '1',
                sellingPrice: 150363,
              },
              {
                description: 'Camiseta GG',
                ean: null,
                id: '1234567894',
                price: 899,
                productId: '1000187',
                quantity: 1,
                refId: 'abc1234',
                seller: '1',
                sellingPrice: 899,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v501538llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '501538',
            status: 'invoiced',
            statusDescription: 'Faturado',
            totalItems: 0,
            totalValue: 151262,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2016-12-02T08:00:00+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2016-11-21T19:57:54.0415289+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Camiseta GG',
                ean: null,
                id: '1234567894',
                price: 899,
                productId: '1000187',
                quantity: 2,
                refId: 'abc1234',
                seller: '1',
                sellingPrice: 899,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v501020llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '501020',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 0,
            totalValue: 3190,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2016-10-10T14:23:17.1897068+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2016-10-10T17:19:30.8562035+00:00',
            currencyCode: null,
            items: [
              {
                description:
                  'SMARTPHONE SAMSUNG GALAXY S7 FLAT SM-G930FZDLZTO 32GB DOURADO TELA 5.1" 4G CÂMERA 12 MP',
                ean: null,
                id: '1234568028',
                price: 299000,
                productId: '1000203',
                quantity: 1,
                refId: 'testefnac',
                seller: '1',
                sellingPrice: 299000,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v500973llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '500973',
            status: 'handling',
            statusDescription: 'Preparando Entrega',
            totalItems: 0,
            totalValue: 299900,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
          {
            ShippingEstimatedDate: '2016-10-10T14:13:34.4927265+00:00',
            ShippingEstimatedDateMax: null,
            ShippingEstimatedDateMin: null,
            affiliateId: '',
            authorizedDate: null,
            callCenterOperatorName: null,
            clientName: 'Cunha VTEX',
            creationDate: '2016-10-10T17:07:59.0889392+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Camiseta GG',
                ean: null,
                id: '1234567894',
                price: 899,
                productId: '1000187',
                quantity: 1,
                refId: 'abc1234',
                seller: '1',
                sellingPrice: 899,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v500970llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '500970',
            status: 'invoiced',
            statusDescription: 'Faturado',
            totalItems: 0,
            totalValue: 1799,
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
            clientName: 'Cunha VTEX',
            creationDate: '2016-08-17T18:35:04.8659804+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Botin Futbol Adidas 11Questra Fg Cesped Hombre Absolut - M',
                ean: 'absolutm',
                id: '549',
                price: 1000,
                productId: '9',
                quantity: 1,
                refId: null,
                seller: '1',
                sellingPrice: 1000,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v500890llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '500890',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 0,
            totalValue: 1000,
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
            clientName: 'Cunha VTEX',
            creationDate: '2016-07-29T00:20:47.7736718+00:00',
            currencyCode: null,
            items: [
              {
                description: 'Rooibos Lavanda - Pouch - 50gr',
                ean: '198',
                id: '98',
                price: 5200,
                productId: '1000025',
                quantity: 1,
                refId: '10098',
                seller: '1',
                sellingPrice: 5200,
              },
            ],
            lastMessageUnread: null,
            listId: null,
            listType: null,
            marketPlaceOrderId: '',
            orderId: 'v500838llux-01',
            orderIsComplete: true,
            origin: 'Marketplace',
            paymentNames: null,
            salesChannel: '1',
            sequence: '500838',
            status: 'canceled',
            statusDescription: 'Cancelado',
            totalItems: 0,
            totalValue: 6200,
            workflowInErrorState: false,
            workflowInRetry: false,
          },
        ],
        paging: { currentPage: 1, pages: 10, perPage: 2, total: 19 },
        stats: {
          stats: {
            totalItems: {
              Count: 19,
              Facets: {},
              Max: 0,
              Mean: 0,
              Min: 0,
              Missing: 0,
              StdDev: 0,
              Sum: 0,
              SumOfSquares: 0,
            },
            totalValue: {
              Count: 19,
              Facets: {},
              Max: 0,
              Mean: 0,
              Min: 0,
              Missing: 0,
              StdDev: 0,
              Sum: 0,
              SumOfSquares: 0,
            },
          },
        },
      },
    ],
  }),
)

export type Userorderslist = v.InferOutput<typeof UserorderslistSchema>

export const ReasonParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    waitingTime: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      ),
    ),
  }),
})

export const getApiOmsPvtAdminReportsCompletedHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOmsPvtAdminReportsInprogressHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOmsPvtFeedOrdersStatusHandler = defineHandler({
  query: v.object({ maxLot: v.optional(v.string(), '{{maxLot}}') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOmsPvtOrdersHandler = defineHandler({
  query: v.object({
    orderBy: v.optional(v.string(), 'v502556llux-01,asc'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    f_creationDate: v.optional(
      v.string(),
      'creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]',
    ),
    f_hasInputInvoice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    q: v.optional(
      v.string(),
      '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
    ),
    utc: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-2000',
      ),
      v.metadata({ default: -2000 }),
    ),
    f_shippingEstimate: v.optional(v.string(), '0.days'),
    f_invoicedDate: v.optional(
      v.string(),
      'invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
    ),
    f_authorizedDate: v.optional(
      v.string(),
      'creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
    ),
    f_UtmSource: v.optional(v.string(), 'christmas_campaign'),
    f_sellerNames: v.optional(v.string(), 'SellerName'),
    f_callCenterOperatorName: v.optional(v.string(), 'Operator%20Name'),
    f_salesChannel: v.optional(v.string(), 'Main'),
    salesChannelId: v.optional(v.string(), '1'),
    f_affiliateId: v.optional(v.string(), 'WLM'),
    f_status: v.optional(v.string(), 'ready-for-handling'),
    incompleteOrders: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    f_paymentNames: v.optional(v.string(), 'Visa'),
    f_RnB: v.optional(v.string(), 'Free+Shipping'),
    searchField: v.optional(
      v.string(),
      "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
    ),
    f_isInstore: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOmsPvtOrdersOrderIdHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01 or seq501456'] })),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        affiliateId: v.pipe(
          v.string(),
          v.description(
            'Three letter code identifying the marketplace where the order was placed.',
          ),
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
          v.nullable(v.string()),
          v.description('User that approved the order, in case of manual approval.'),
        ),
        authorizedDate: v.pipe(
          v.string(),
          v.description('Date in which the order was authorized in UTC.'),
        ),
        callCenterOperatorData: v.nullable(v.string()),
        cancelReason: v.pipe(v.nullable(v.string()), v.description('Reason for cancelation.')),
        cancelledBy: v.pipe(v.nullable(v.string()), v.description('User that canceled the order.')),
        changesAttachment: ChangesAttachmentSchema,
        clientProfileData: ClientProfileDataSchema,
        commercialConditionData: v.nullable(v.string()),
        creationDate: v.pipe(v.nullable(v.string()), v.description('Creation date.')),
        customData: v.nullable(v.string()),
        emailTracked: v.pipe(v.string(), v.description('Email tracked.')),
        followUpEmail: v.string(),
        giftRegistryData: v.nullable(v.string()),
        hostname: v.string(),
        invoiceData: v.pipe(
          v.nullable(v.object({})),
          v.description("Information pertinent to the order's invoice."),
        ),
        invoicedDate: v.pipe(
          v.nullable(v.string()),
          v.description('Date in which the order was invoiced in UTC.'),
        ),
        isCheckedIn: v.pipe(v.boolean(), v.description('Indicates whether client is checked in.')),
        isCompleted: v.boolean(),
        items: v.pipe(
          v.array(
            v.partial(
              v.object({
                additionalInfo: v.pipe(
                  v.partial(
                    v.object({
                      brandId: v.pipe(v.string(), v.description('Brand ID.')),
                      brandName: v.pipe(v.string(), v.description('Brand name.')),
                      dimension: v.pipe(
                        v.partial(
                          v.object({
                            cubicweight: v.pipe(
                              v.number(),
                              v.description("The item's cubic weight."),
                            ),
                            height: v.pipe(v.number(), v.description("The item's height.")),
                            length: v.pipe(v.number(), v.description("The item's length.")),
                            weight: v.pipe(v.number(), v.description("The item's weight.")),
                            width: v.pipe(v.number(), v.description("The item's width.")),
                          }),
                        ),
                        v.description('Dimension of the item.'),
                      ),
                      offeringInfo: v.pipe(
                        v.nullable(v.string()),
                        v.description('Offering information.'),
                      ),
                      offeringType: v.pipe(v.nullable(v.string()), v.description('Offering type.')),
                      offeringTypeId: v.pipe(
                        v.nullable(v.string()),
                        v.description('Offering type ID.'),
                      ),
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
                ean: v.pipe(v.nullable(v.string()), v.description('European Article Number.')),
                id: v.pipe(v.string(), v.description('ID.')),
                imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                isGift: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates whether item is a gift.'),
                ),
                listPrice: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('List price in cents.'),
                ),
                manualPrice: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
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
                  v.nullable(v.string()),
                  v.description('Parent assembly binding.'),
                ),
                parentItemIndex: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Parent item index.'),
                ),
                preSaleDate: v.pipe(v.nullable(v.string()), v.description('Presale date.')),
                price: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Price in cents.'),
                ),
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
                  v.nullable(v.string()),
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
                  v.nullable(v.pipe(v.number(), v.integer())),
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
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  ),
                ),
                skuName: v.pipe(v.string(), v.description('SKU name.')),
                tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Tax value in cents.'),
                ),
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
        lastChange: v.pipe(v.nullable(v.string()), v.description('Date of last change.')),
        lastMessage: v.nullable(v.string()),
        marketingData: v.nullable(v.string()),
        marketplace: MarketplaceSchema,
        marketplaceItems: v.pipe(v.array(v.string()), v.description('Marketplace items.')),
        marketplaceOrderId: v.pipe(
          v.nullable(v.string()),
          v.description('ID of the order in the marketplace.'),
        ),
        marketplaceServicesEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description('Marketplace endpoint for post purchase communication.'),
        ),
        merchantName: v.pipe(v.nullable(v.string()), v.description('Merchant name.')),
        openTextField: v.nullable(v.string()),
        orderFormId: v.string(),
        orderGroup: v.pipe(v.nullable(v.string()), v.description('Order group.')),
        orderId: v.pipe(v.string(), v.description('Order ID.')),
        origin: v.pipe(v.nullable(v.string()), v.description('Origin.')),
        packageAttachment: v.pipe(
          v.partial(
            v.object({
              packages: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      cfop: v.pipe(v.string(), v.description('Fiscal operation code.')),
                      courier: v.pipe(
                        v.string(),
                        v.description(
                          'The name of the carrier responsible for delivering the order.',
                        ),
                      ),
                      courierStatus: v.pipe(v.string(), v.description('Courier status.')),
                      embeddedInvoice: v.pipe(v.string(), v.description('Embedded voice in XML.')),
                      invoiceKey: v.pipe(v.string(), v.description('Invoice key.')),
                      invoiceNumber: v.pipe(
                        v.string(),
                        v.description('Number that identifies the invoice.'),
                      ),
                      invoiceUrl: v.pipe(v.nullable(v.string()), v.description('Invoice URL.')),
                      invoiceValue: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Invoice value in cents.'),
                      ),
                      issuanceDate: v.pipe(v.string(), v.description('Issuance date.')),
                      items: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              description: v.pipe(v.string(), v.description('Description.')),
                              itemIndex: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Item index in reference to the position of the item in the `items` array.',
                                ),
                              ),
                              price: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Price in cents.'),
                              ),
                              quantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Quantity.'),
                              ),
                              unitMultiplier: v.pipe(v.number(), v.description('Unit multiplier.')),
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
                      trackingNumber: v.pipe(
                        v.string(),
                        v.description(
                          'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                        ),
                      ),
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
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        salesChannel: v.pipe(v.nullable(v.string()), v.description('Sales channel.')),
        sellerOrderId: v.pipe(v.nullable(v.string()), v.description('Seller order ID.')),
        sellers: v.pipe(v.array(SellerSchema), v.description('')),
        sequence: v.pipe(v.nullable(v.string()), v.description('Sequence number.')),
        shippingData: ShippingDataSchema,
        status: v.pipe(v.string(), v.description('Status in the order workflow.')),
        statusDescription: v.pipe(
          v.string(),
          v.description('`Deprecated`. Status description which is displayed on the Admin panel.'),
        ),
        storePreferencesData: StorePreferencesDataSchema,
        totals: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description("Order's total ID.")),
                name: v.pipe(v.string(), v.description("Order's total name.")),
                value: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description("Order's total value."),
                ),
              }),
            ),
          ),
          v.description("Information on each of the order's totals."),
        ),
        value: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Value in cents.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          affiliateId: '',
          allowCancellation: false,
          allowEdition: false,
          approvedBy: "Person's name",
          authorizedDate: '2019-01-28T20:33:04+00:00',
          callCenterOperatorData: null,
          cancelReason: 'Explanation for cancellation',
          cancelledBy: "Person's name",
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
              assemblies: [],
              attachmentOfferings: [
                {
                  name: 'vtex.subscription.weekly',
                  required: false,
                  schema: {
                    'vtex.subscription.key.frequency': {
                      Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                      MaximumNumberOfCharacters: 7,
                    },
                  },
                },
              ],
              attachments: [],
              bundleItems: [],
              callCenterOperator: 'callCenterOp5473869',
              commission: 0,
              components: [],
              costPrice: 52,
              detailUrl: '/bay-max-9429485/p',
              ean: '21394871239',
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
              priceDefinitions: {
                calculatedSellingPrice: 99,
                sellingPrices: [{ quantity: 1, value: 99 }],
                total: 99,
              },
              priceTags: [],
              priceValidUntil: null,
              productId: '9429485',
              quantity: 1,
              refId: 'BIGHEROBML',
              rewardValue: 0,
              seller: '1',
              sellerSku: '1234568358',
              sellingPrice: 3290,
              serialNumbers: '3',
              shippingPrice: null,
              tax: 0,
              taxCode: null,
              uniqueId: '87F0945396994B349158C7D9C9941442',
              unitMultiplier: 1,
            },
          ],
          lastChange: '2019-02-06T20:46:11.7010747+00:00',
          lastMessage: null,
          marketingData: 'marketing data',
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
                    accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                    bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
                    bankIssuedInvoiceBarCodeType: 'i25',
                    bankIssuedInvoiceIdentificationNumber:
                      '23797770100000019003099260100022107500729050',
                    bankIssuedInvoiceIdentificationNumberFormatted:
                      '32534.95739 75945.24534 54395.734214 5',
                    billingAddress: {},
                    cardHolder: null,
                    cardNumber: null,
                    connectorResponses: {
                      Message: 'logMessage',
                      ReturnCode: '200',
                      Tid: '94857956',
                      authId: '857956',
                    },
                    cvv2: null,
                    dueDate: '2019-02-02',
                    expireMonth: null,
                    expireYear: null,
                    firstDigits: null,
                    giftCardAsDiscount: false,
                    giftCardCaption: null,
                    giftCardId: null,
                    giftCardName: null,
                    giftCardProvider: 'presentCard',
                    group: 'bankInvoice',
                    id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                    installments: 1,
                    koinUrl: 'koinURL',
                    lastDigits: null,
                    parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
          sellers: [
            {
              fulfillmentEndpoint:
                'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
              id: '1',
              logo: 'https://sellersLogo/images.png',
              name: 'Loja do Suporte',
            },
          ],
          sequence: '502556',
          shippingData: {
            address: {
              addressId: '-1425945657910',
              addressType: 'residential',
              city: 'Rio de Janeiro',
              complement: '3',
              country: 'BRA',
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              geoCoordinates: [],
              neighborhood: 'Botafogo',
              number: '300',
              postalCode: '22250-040',
              receiverName: 'Rodrigo Cunha',
              reference: null,
              state: 'RJ',
              street: 'Praia de Botafogo',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
            },
            id: 'shippingData',
            logisticsInfo: [
              {
                addressId: '-1425945657910',
                deliveryChannel: 'delivery',
                deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
                deliveryCompany: 'Todos os CEPS',
                deliveryIds: [
                  {
                    accountCarrierName: 'recorrenciaqa',
                    courierId: '197a56f',
                    courierName: 'Todos os CEPS',
                    dockId: '1',
                    kitItemDetails: [],
                    quantity: 1,
                    warehouseId: '1_1',
                  },
                ],
                deliveryWindow: null,
                entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                itemIndex: 0,
                listPrice: 1160,
                lockTTL: '10d',
                pickupPointId: '1_VTEX-RJ',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                },
                polygonName: 'region86',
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
                    lockTTL: '12d',
                    name: 'Normal',
                    pickupDistance: 0,
                    pickupPointId: 'store45',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: 'region45',
                    price: 1160,
                    shippingEstimate: '5bd',
                    transitTime: '3d',
                  },
                  {
                    deliveryChannel: 'delivery',
                    deliveryWindow: null,
                    id: 'Expressa',
                    lockTTL: '12d',
                    name: 'Expressa',
                    pickupDistance: 0,
                    pickupPointId: 'store45',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: 'region45',
                    price: 1160,
                    shippingEstimate: '5bd',
                    transitTime: '3d',
                  },
                  {
                    deliveryChannel: 'delivery',
                    deliveryWindow: null,
                    id: 'Quebra Kit',
                    lockTTL: '12d',
                    name: 'Quebra Kit',
                    pickupDistance: 0,
                    pickupPointId: 'store45',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: 'region45',
                    price: 1392,
                    shippingEstimate: '2bd',
                    transitTime: '3d',
                  },
                  {
                    deliveryChannel: 'delivery',
                    deliveryWindow: null,
                    id: 'Sob Encomenda',
                    lockTTL: '12d',
                    name: 'Sob Encomenda',
                    pickupDistance: 0,
                    pickupPointId: 'store45',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: 'region45',
                    price: 1392,
                    shippingEstimate: '32bd',
                    transitTime: '3d',
                  },
                ],
                transitTime: '3d',
                versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
              },
            ],
            selectedAddresses: [
              {
                addressId: '-1425945657910',
                addressType: 'residential',
                city: 'Rio de Janeiro',
                complement: '10',
                country: 'BRA',
                entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                geoCoordinates: [],
                neighborhood: 'Botafogo',
                number: '518',
                postalCode: '22250-040',
                receiverName: 'Rodrigo Cunha',
                reference: null,
                state: 'RJ',
                street: 'Praia de Botafogo',
                versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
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

export const postApiOmsPvtOrdersOrderIdCancelHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    reason: v.pipe(
      v.optional(v.string(), 'Unexpected stock shortage'),
      v.description('Reason for cancelling the order.'),
    ),
  }),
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

export const postApiOmsPvtOrdersOrderIdChangesHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: RegisterChangeRequestSchema,
  response: RegisterChangeSchema,
})

export const getApiOmsPvtOrdersOrderIdConversationMessageHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  query: v.partial(
    v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
  ),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const postApiOmsPvtOrdersOrderIdInteractionsHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: AddLogRequestSchema,
})

export const postApiOmsPvtOrdersOrderIdInvoiceHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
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

export const patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
    invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: UpdatepartialinvoiceSendTrackingNumberRequestSchema,
  response: UpdatepartialinvoiceSendTrackingNumberSchema,
})

export const putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
    invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: UpdateTrackingStatusRequestSchema,
})

export const getApiOmsPvtOrdersOrderIdPaymentTransactionHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: GetPaymenttransactionSchema,
})

export const postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
    paymentId: v.pipe(v.string(), v.metadata({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] })),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const postApiOmsPvtOrdersOrderIdStartHandlingHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOmsUserOrdersHandler = defineHandler({
  query: v.object({
    clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
    page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
    per_page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: UserorderslistSchema,
})

export const getApiOmsUserOrdersOrderIdHandler = defineHandler({
  param: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
  query: v.object({
    clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: UserorderdetailsSchema,
})

export const postApiOrdersExpressionsJsonataHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: TestJSONataExpressionSchema,
})

export const getApiOrdersFeedHandler = defineHandler({
  query: v.object({ maxlot: v.optional(v.string(), '{{maxLot}}') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: v.array(GetfeedorderstatusSchema),
})

export const postApiOrdersFeedHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: CommititemfeedorderstatusRequestSchema,
})

export const getApiOrdersFeedConfigHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        approximateAgeOfOldestMessageInSeconds: v.pipe(
          v.number(),
          v.description('Aproximate age of the oldest message in the feed, measured in seconds.'),
        ),
        filter: v.pipe(
          v.partial(
            v.object({
              disableSingleFire: v.pipe(
                v.boolean(),
                v.description(
                  'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
                ),
              ),
              expression: v.pipe(
                v.string(),
                v.description(
                  'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
                ),
              ),
              status: v.pipe(
                v.array(
                  v.pipe(v.string(), v.description('Order status to be filtered in the feed.')),
                ),
                v.description(
                  'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
                ),
              ),
            }),
          ),
          v.description('Information on how orders are filtered to show on the feed.'),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
          ),
        ),
        queue: v.pipe(
          v.partial(
            v.object({
              MessageRetentionPeriodInSeconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
                ),
              ),
              visibilityTimeoutInSeconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
                ),
              ),
            }),
          ),
          v.description('Information that define the functioning of the queue.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          filter: {
            disableSingleFire: false,
            expression: 'status = "payment-pending"',
            type: 'FromOrders',
          },
          queue: { messageRetentionPeriodInSeconds: 345600, visibilityTimeoutInSeconds: 240 },
        },
      ],
    }),
  ),
})

export const postApiOrdersFeedConfigHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: FeedConfigurationRequestSchema,
})

export const deleteApiOrdersFeedConfigHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getApiOrdersHookConfigHandler = defineHandler({
  query: v.partial(
    v.object({
      clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
      page: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      per_page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiOrdersHookConfigHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: HookConfigurationRequestSchema,
  response: HookConfigurationSchema,
})

export const deleteApiOrdersHookConfigHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})
