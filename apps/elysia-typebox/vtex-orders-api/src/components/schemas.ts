import { t } from 'elysia'

export const AddLogRequestSchema = t.Object(
  { message: t.String(), source: t.String() },
  { example: { message: 'Teste add interactions', source: 'Postman' }, title: 'AddLogRequest' },
)

export const DimensionSchema = t.Object(
  {
    cubicweight: t.Number({ description: "Item's cubic weight." }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's height.",
    }),
    length: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's length.",
    }),
    weight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's weight.",
    }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's width.",
    }),
  },
  {
    example: { cubicweight: 0.7031, height: 15, length: 15, weight: 15, width: 15 },
    title: 'Dimension',
  },
)

export const AdditionalInfoSchema = t.Object(
  {
    brandId: t.String({ description: "Item's brand ID." }),
    brandName: t.String({ description: "Item's brand name." }),
    categoriesIds: t.String({ description: "Item's category ID." }),
    commercialConditionId: t.String({ description: 'Commercial conditions ID.' }),
    dimension: DimensionSchema,
    offeringInfo: t.Union([
      t.String({
        description:
          'Information about services related to the item. For example: guarantee or installation.',
      }),
      t.Null(),
    ]),
    offeringType: t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
    offeringTypeId: t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
    productClusterId: t.String({ description: 'All product clusters related to the item.' }),
  },
  {
    example: {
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
    title: 'AdditionalInfo',
    description: 'Additional information about the item.',
  },
)

export const AddressSchema = t.Object(
  {
    addressId: t.String({ description: 'Shipping address ID.' }),
    addressType: t.String({
      description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
    }),
    city: t.String({ description: 'City of the shipping address.' }),
    complement: t.String({ description: 'Complement to the shipping address when it applies.' }),
    country: t.String({
      description:
        'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
    }),
    entityId: t.Union([t.String({ description: 'Shipping address entity ID.' }), t.Null()]),
    geoCoordinates: t.Array(t.String(), {
      description: 'Array with two numbers with geocoordinates, first longitude then latitude.',
    }),
    neighborhood: t.String({ description: 'Neighborhood of the shipping address.' }),
    number: t.String({
      description: 'Number of the building, house or apartment in the shipping address.',
    }),
    postalCode: t.String({ description: 'Postal code of the shipping address.' }),
    receiverName: t.String({
      description: 'Name of the person who is going to receive the order.',
    }),
    reference: t.Union([
      t.String({
        description: 'Complement to help locate the shipping address, in case of delivery.',
      }),
      t.Null(),
    ]),
    state: t.String({ description: 'State of the shipping address.' }),
    street: t.String({ description: 'Street of the shipping address.' }),
    versionId: t.Union([t.String({ description: 'Shipping address version ID.' }), t.Null()]),
  },
  {
    example: {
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
    title: 'Address',
    description: 'Shipping address details.',
  },
)

export const BRLSchema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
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
    title: 'BRL',
  },
)

export const BRL1Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'BRL1',
  },
)

export const ItemsRemovedSchema = t.Object(
  {
    id: t.String({ description: 'SKU ID of the item removed from the order.' }),
    name: t.String({ description: 'Name of the item removed from the order.' }),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total amount of items removed from the order.',
    }),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of items removed from the order.',
    }),
    unitMultiplier: t.Union([
      t.String({ description: 'Unit multiplier of the item removed from the order.' }),
      t.Null(),
    ]),
  },
  {
    example: {
      id: '1234568358',
      name: 'Bay Max L',
      price: 3290,
      quantity: 1,
      unitMultiplier: null,
    },
    title: 'ItemsRemoved',
  },
)

export const ReceiptSchema = t.Object(
  {
    date: t.String({ description: 'Date when the receipt was created.' }),
    orderId: t.String({ description: 'ID of the order.' }),
    receipt: t.String({ description: "Receipt's unique identifier code." }),
  },
  {
    example: {
      date: '2019-02-06T20:46:04.4003606+00:00',
      orderId: 'v5195004lux-01',
      receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
    },
    title: 'Receipt',
    description: 'Information about the receipt for changed orders.',
  },
)

export const ChangesDatumSchema = t.Object(
  {
    discountValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order change discount value.',
    }),
    incrementValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order change increment value.',
    }),
    itemsAdded: t.Array(t.String(), { description: 'List of items added to the order.' }),
    itemsRemoved: t.Array(ItemsRemovedSchema, {
      description: 'List of items removed from the order.',
    }),
    reason: t.String({
      description:
        'Text explaining why there was a change in the order. This information may be shown to the customer in the UI or transactional emails.',
    }),
    receipt: ReceiptSchema,
  },
  {
    example: {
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
    title: 'ChangesDatum',
  },
)

export const ChangesAttachmentSchema = t.Object(
  {
    changesData: t.Array(ChangesDatumSchema, { description: 'Order change details.' }),
    id: t.String({ description: 'Object ID, the expect value is `changeAttachment`.' }),
  },
  {
    example: {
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
    title: 'ChangesAttachment',
    description: 'Information about changes in the order.',
  },
)

export const ClientProfileDataSchema = t.Object(
  {
    corporateDocument: t.Union([
      t.String({
        description: 'If the customer is a legal entity, here goes the corporate document.',
      }),
      t.Null(),
    ]),
    corporateName: t.Union([
      t.String({ description: 'If the customer is a legal entity, here goes the corporate name.' }),
      t.Null(),
    ]),
    corporatePhone: t.Union([
      t.String({
        description: "If the customer is a legal entity, here goes the corpany's phone number.",
      }),
      t.Null(),
    ]),
    customerClass: t.Union([
      t.String({ description: 'Identification of the class the customer belongs to.' }),
      t.Null(),
    ]),
    document: t.String({ description: 'Document identification code informed by the customer.' }),
    documentType: t.String({ description: 'Type of the document informed by the customer.' }),
    email: t.String({ description: "Customer's email." }),
    firstName: t.String({ description: "Customer's first name." }),
    id: t.String({ description: 'Object ID, the expected value is `clientProfileData`.' }),
    isCorporate: t.Boolean({
      description: 'The value is `true` when the customer is a legal entity and `false` when not.',
    }),
    lastName: t.String({ description: "Customer's last name." }),
    phone: t.String({ description: "Customers's phone number." }),
    stateInscription: t.Union([
      t.String({
        description: 'If the customer is a legal entity, here goes the state inscription.',
      }),
      t.Null(),
    ]),
    tradeName: t.Union([
      t.String({ description: 'If the customer is a legal entity, here goes the trade name.' }),
      t.Null(),
    ]),
    userProfileId: t.String({ description: 'Customer user profile ID.' }),
  },
  {
    example: {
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
    title: 'ClientProfileData',
    description: "Object with information on the client's profile.",
  },
)

export const CommititemfeedorderstatusRequestSchema = t.Object(
  { handles: t.Array(t.String(), { description: 'List of item handles to commit' }) },
  {
    example: {
      handles: [
        'AQEBSM/bSqonHYtx+UrHdbuJ0i7M9yMbI2jtYwMIPdEc4BenuneaCTC9VEJ3dgAy1XtfQvHBvgwZTO8LvGObIKNqiKXDZiMKY25vK+pblZEqf1pWdLMugu5XoHA5ZAd4IcBcXrBcrlr1GU8uvPEBoVLOsVBP9IAxIZkkeEedIDg3K6GPyEXVuPlTEYb/0OCunEGxWF+AZ1frFdXh7ulORTcuqO5oDlBGbpD+QYzCmF4mUZtQ0VVWh9icM1QBVh6PlJ0D/lfwnJKWpBn3jf8c+DTm7sD7wb1Lcz9uWMLhDtPwvH9vue4MvKU9sCahEQe7K5jWuwwb54szGbFKdfcACsTSQ9WlyBfMdbV83c27k68G3cnaBFExkC1MLHHE9UzpQ6l4s43BT4k95ocgMXffnj/HMUYXn+OCvlvjytY59x1OCRE=',
      ],
    },
    title: 'CommititemfeedorderstatusRequest',
  },
)

export const ConfirmitemfeedorderstatusRequestSchema = t.Object(
  { commitToken: t.String() },
  {
    example: {
      commitToken:
        'Marketplace##{"Receipt":"+eXJYhj5rDqHa28+XUcfebDO4pve3TvMpPlW0ivc5STyE/40J6wxooXgBF8LZ9CdhZkFJnMYBVDwPwQtNEoZQrVtErDB2Yq2zs16QqsJuYxSrQtBfl9rMfmkO5orB9oDHSpvwL6DjDzcuJeQBBNxono/m4F6BloJEsk9BmuTmPaRI+7xsrN5Oeg8NPUoNSnsT983JPr1B+Y+TbbFjC1R8ZkvFHGVfti1QbhOwmYWTHPG08YMqla+Qwh7kUONLBXPqporF/CcqJo5YVTSu2uBcCuXkUo+OH9uUTn6hHkUROo=","PublisheId":"C0111A50CEB244E59C95422870127A4F","PublisheId_Item":"C0111A50CEB244E59C95422870127A4F","EventId":"0dc05b6b-48a5-4f03-975a-a69fb6550aaa","LastSendOverwrite":null}',
    },
    title: 'ConfirmitemfeedorderstatusRequest',
  },
)

export const ConnectorResponsesSchema = t.Object(
  {
    Message: t.Union([
      t.String({ description: "Information about the connector's responses." }),
      t.Null(),
    ]),
    ReturnCode: t.Union([t.String({ description: 'Connector return code.' }), t.Null()]),
    Tid: t.String({ description: 'Connector transaction ID.' }),
    authId: t.String({ description: 'Connector authorization ID.' }),
  },
  {
    example: { Message: null, ReturnCode: null, Tid: '101770752', authId: '170852' },
    title: 'ConnectorResponses',
  },
)

export const CurrencyCodeSchema = t.Object(
  { BRL: BRLSchema },
  {
    example: {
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
    title: 'CurrencyCode',
  },
)

export const CurrencyCode1Schema = t.Object(
  { BRL: BRL1Schema },
  {
    example: {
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
    title: 'CurrencyCode1',
  },
)

export const CurrencyFormatInfoSchema = t.Object(
  {
    CurrencyDecimalDigits: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of currency decimal digits.',
    }),
    CurrencyDecimalSeparator: t.String({
      description: 'Defines what currency decimal separator will be applied.',
    }),
    CurrencyGroupSeparator: t.String({
      description: 'Defines what currency group separator will be applied.',
    }),
    CurrencyGroupSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Defines how many characters will be grouped.',
    }),
    StartsWithCurrencySymbol: t.Boolean({
      description:
        'Defines if all prices will be initiated with the currency symbol (`true`) or not (`false`).',
    }),
  },
  {
    example: {
      CurrencyDecimalDigits: 2,
      CurrencyDecimalSeparator: ',',
      CurrencyGroupSeparator: '.',
      CurrencyGroupSize: 3,
      StartsWithCurrencySymbol: true,
    },
    title: 'CurrencyFormatInfo',
    description: 'Object with currency format details.',
  },
)

export const DeliveryIdSchema = t.Object(
  {
    accountCarrierName: t.String({
      description:
        "Name of the account's [carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE).",
    }),
    courierId: t.String({
      description:
        "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE)'s ID.",
    }),
    courierName: t.String({ description: "Carrier's name." }),
    dockId: t.String({
      description:
        'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj).',
    }),
    kitItemDetails: t.Union([
      t.Array(t.Unknown(), {
        description:
          'Information about [kits](https://help.vtex.com/tutorial/what-is-a-kit--5ov5s3eHM4AqAAgqWwoc28), if there are any.',
      }),
      t.Null(),
    ]),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of items.',
    }),
    warehouseId: t.String({
      description:
        'ID of the [warehouse](https://help.vtex.com/tutorial/warehouse--6oIxvsVDTtGpO7y6zwhGpb).',
    }),
  },
  {
    example: {
      accountCarrierName: 'recorrenciaqa',
      courierId: '197a56f',
      courierName: 'Todos os CEPS',
      dockId: '1',
      kitItemDetails: [],
      quantity: 1,
      warehouseId: '1_1',
    },
    title: 'DeliveryId',
    description: 'Information about delivery IDs.',
  },
)

export const EventSchema = t.Object(
  { city: t.String(), date: t.String(), description: t.String(), state: t.String() },
  {
    example: {
      city: 'Rio de Janeiro',
      date: '2015-06-23',
      description: 'Coletado pela transportadora',
      state: 'RJ',
    },
    title: 'Event',
  },
)

export const ExportCompletedResponseSchema = t.Object(
  {
    cancelled: t.Boolean({
      description: 'If the export request was cancelled (`true`) or not (`false`).',
    }),
    completedDate: t.String({ description: 'Order export process completed date.' }),
    dateOfRequest: t.String({ description: 'Order export request date.' }),
    email: t.String({ description: 'Order export requester email.' }),
    filter: t.String({ description: 'Order export request filter.' }),
    hostUri: t.String({ description: 'Host URL.' }),
    id: t.String({ description: 'Order export request ID.' }),
    instanceId: t.String({ description: 'Instance ID.' }),
    lasUpdateTime: t.String({ description: 'Order export process update time.' }),
    linkToDownload: t.String({ description: 'Link to order export download.' }),
    publishId: t.String({ description: 'Order export publish ID.' }),
    query: t.String({ description: 'Order export request filter query.' }),
    rowNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order export total rows.',
    }),
    rowsProcessed: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order export total processed rows.',
    }),
    startDate: t.String({ description: 'Order export process start date.' }),
    utcTime: t.String({ description: 'UTC time.' }),
  },
  {
    example: {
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
    title: 'ExportCompletedResponse',
  },
)

export const ExportInProgressResponseSchema = t.Object(
  {
    cancelled: t.Boolean({
      description: 'If the export request was cancelled (`true`) or not (`false`).',
    }),
    completedDate: t.String({ description: 'Order export process completed date.' }),
    dateOfRequest: t.String({ description: 'Order export request date.' }),
    email: t.String({ description: 'Order export requester email.' }),
    filter: t.String({ description: 'Order export request filter.' }),
    hostUri: t.String({ description: 'Host URL.' }),
    id: t.String({ description: 'Order export request ID.' }),
    instanceId: t.String({ description: 'Instance ID.' }),
    lasUpdateTime: t.String({ description: 'Order export process update time.' }),
    linkToDownload: t.String({ description: 'Link to order export download.' }),
    publishId: t.String({ description: 'Order export publish ID.' }),
    query: t.String({ description: 'Order export request filter query.' }),
    rowNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order export total rows.',
    }),
    rowsProcessed: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order export total processed rows.',
    }),
    startDate: t.String({ description: 'Order export process start date.' }),
    utcTime: t.String({ description: 'UTC time.' }),
  },
  {
    example: {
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
    title: 'ExportInProgressResponse',
  },
)

export const FulfillmentSchema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Fulfillment',
  },
)

export const Marketplace1Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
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
    title: 'Marketplace1',
  },
)

export const OriginSchema = t.Object(
  { Fulfillment: FulfillmentSchema, Marketplace: Marketplace1Schema },
  {
    example: {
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
    title: 'Origin',
  },
)

export const FacetsSchema = t.Object(
  { currencyCode: CurrencyCodeSchema, origin: OriginSchema },
  {
    example: {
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
    title: 'Facets',
  },
)

export const Fulfillment1Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Fulfillment1',
  },
)

export const Marketplace2Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Union([t.String(), t.Null()]),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Marketplace2',
  },
)

export const Origin1Schema = t.Object(
  { Fulfillment: Fulfillment1Schema, Marketplace: Marketplace2Schema },
  {
    example: {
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
    title: 'Origin1',
  },
)

export const Facets1Schema = t.Object(
  { currencyCode: CurrencyCode1Schema, origin: Origin1Schema },
  {
    example: {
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
    title: 'Facets1',
  },
)

export const FeedFilterSchema = t.Object(
  {
    disableSingleFire: t.Optional(
      t.Boolean({
        description:
          'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
        default: false,
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is set to `FromOrders`.',
      }),
    ),
    status: t.Optional(
      t.Array(t.String(), {
        description:
          "List of order statuses that should be included in the feed. This should only be used in case `type` is set to `FromWorkflow`. The status event will be removed, if it can't deliver a message more than 100 times, 4 days progressively. \r\n\r\n**Status available to filter** \r\n\r\n- order-created \n\r\n- on-order-completed \n\r\n- on-order-completed-ffm \n\r\n- payment-pending \n\r\n- waiting-for-order-authorization \n\r\n- approve-payment \n\r\n- payment-approved \n\r\n- request-cancel \n\r\n- waiting-for-seller-decision \n\r\n- waiting-ffmt-authorization \n\r\n- waiting-for-authorization \n\r\n- waiting-for-manual-authorization \n\r\n- authorize-fulfillment \n\r\n- order-create-error \n\r\n- order-creation-error \n\r\n- window-to-cancel \n\r\n- window-to-change-seller \n\r\n- waiting-for-mkt-authorization \n\r\n- waiting-seller-handling \n\r\n- ready-for-handling \n\r\n- start-handling \n\r\n- handling \n\r\n- invoice-after-cancellation-deny \n\r\n- order-accepted \n\r\n- invoice \n\r\n- invoiced \n\r\n- replaced \n\r\n- cancellation-requested \n\r\n- cancel \n\r\n- canceled",
      }),
    ),
    type: t.String({
      description:
        'Determines what orders appear in the feed and how they are filtered. There are two possible values:\n\r\n\r-`FromWorkflow`: the feed will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field described below.\n\r\n\r-`FromOrders`: the feed gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field described below.',
      default: 'FromWorkflow',
    }),
  },
  { title: 'Filter', description: 'Object with type and status that will filter feed orders.' },
)

export const QueueSchema = t.Object(
  {
    MessageRetentionPeriodInSeconds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 3456000,
      description:
        'Maximum life span of an order update in the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
    }),
    visibilityTimeoutInSeconds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 250,
      description:
        'Period of time for which an item becomes invisible after it has been [retrieved](https://developers.vtex.com/vtex-rest-api/reference/feed-v3#getfeedorderstatus1). Measured in seconds.',
    }),
  },
  { title: 'Queue', description: 'Object with information about timeout and message retention.' },
)

export const FeedConfigurationRequestSchema = t.Object(
  { filter: FeedFilterSchema, queue: QueueSchema },
  { title: 'FeedConfigurationRequest' },
)

export const FromSchema = t.Object(
  {
    aliasMaskType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Conversation tracker mask type.',
    }),
    conversationRelatedTo: t.String({
      example: '1305371685465-01',
      description: 'Related order ID.',
    }),
    conversationSubject: t.String({ example: 'oms', description: 'Conversation subject.' }),
    email: t.String({ example: 'noreply@store.com.br', description: "Sender's email." }),
    emailAlias: t.String({
      example: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
      description: 'Sender transactional tracker email.',
    }),
    name: t.String({ example: 'no reply', description: "Sender's name." }),
    role: t.Union([
      t.String({
        example: 'null',
        description: 'If it is a client or null, for transactional emails.',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      aliasMaskType: 0,
      conversationRelatedTo: '1305371685465-01',
      conversationSubject: 'oms',
      email: 'noreply@store.com.br',
      emailAlias: 'noreply@vtexcommerce.com.br-9814872b.ct.store.com.br',
      name: 'no reply',
      role: 'null',
    },
    title: 'From',
    description: 'Conversation sender.',
  },
)

export const ToSchema = t.Object(
  {
    aliasMaskType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Conversation tracker mask type.',
    }),
    conversationRelatedTo: t.String({
      example: '1305371685465-01',
      description: 'Related order ID.',
    }),
    conversationSubject: t.String({ example: 'oms', description: 'Conversation subject.' }),
    email: t.String({ example: 'customer.name@email.com', description: "Receiver's email." }),
    emailAlias: t.String({
      example: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
      description: 'Sender transactional tracker email.',
    }),
    name: t.String({ example: 'Mary John', description: "Receiver's name." }),
    role: t.String({
      example: 'Customer',
      description: 'If it is a customer or null, for transactional emails.',
    }),
  },
  {
    example: {
      aliasMaskType: 0,
      conversationRelatedTo: '1305371685465-01',
      conversationSubject: 'oms',
      email: 'customer.name@email.com',
      emailAlias: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
      name: 'Mary John',
      role: 'Customer',
    },
    title: 'To',
    description: 'Conversation receiver.',
  },
)

export const GetConversationSchema = t.Object(
  {
    attachmentNames: t.Array(
      t.String({ example: 'attachments439505', description: 'Name of the attachment.' }),
      { description: "List with attachments' names, if there are any." },
    ),
    body: t.String({
      example:
        '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml" style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important;"> <head> <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <meta name="viewport" content="width=device-width, initial-scale=1.0"/> <title>recorrenciaqa</title> <!--[if gte mso 9]> <xml> <o:OfficeDocumentSettings> <o:AllowPNG/> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> <![endif]--> <style> a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; } </style> <style> @media (max-width: 600px) { img { max-width: 100% !important; height: auto !important; } } </style> <style> @media screen and (min-width: 30em) { .ph4-ns { padding-left: 2rem !important; padding-right: 2rem !important; } .mv4-ns { margin-top: 2rem !important; margin-bottom: 2rem !important; } } </style> </head> <body style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table width="100%" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; margin: 0; padding: 0; background: #f1f1f1; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; width: 100%; height: 100%; line-height: 100% !important;"> <tr style="box-sizing: border-box !important;"> <td align="left" valign="top" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table class="mv4-ns" width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; max-width: 40rem; width: 100%; background-color: #fff; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" bgcolor="#fff"> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; border-bottom-style: solid; border-bottom-width: 1px; border-color: #eee; width: 100%; padding-bottom: 2rem; text-align: center !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="center"> <div style="box-sizing: border-box; width: 8rem; margin-bottom: 1rem; margin-top: 2rem; margin-right: auto; margin-left: auto !important;"> <a href="http://.com.br" style="box-sizing: border-box !important;"> <img alt="" border="0" width="auto" src="http://licensemanager.vtex.com.br/api/site/pub/accounts/9ddcfba5-3855-49ec-b61e-b2847b9314cc/logos/show" style="vertical-align: top; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100%; border: none; max-height: 80px !important;"> </img></a> </div> <h1 style="margin: 0; font-size: 50px; line-height: 58px; box-sizing: border-box !important;">Seu pagamento foi aprovado.</h1> <div style="box-sizing: border-box; color: #777; margin-top: .5rem !important;"> Referente ao Pedido <span style="font-weight: 700 !important;">#1305371685465-01</span> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <div style="box-sizing: border-box; margin-top: 2rem !important;"> <p style="box-sizing: border-box !important;">    Olá, jose.     Estamos providenciando a emissão da Nota Fiscal do seu pedido e o envio do seu produto.  </p> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100%; padding-bottom: 2rem; padding-top: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <h3 style="font-size: 20px; line-height: 36px; text-transform: uppercase; letter-spacing: 1.2pt; font-weight: 300; margin-top: 16px; box-sizing: border-box; margin: 0 !important;">Pagamento</h3>    <div style="box-sizing: border-box; line-height: 1.5; font-size: 1.25rem !important;"> Visa  final 1111  <br/>R$ 3,99  à vista  </div>     </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; border-top-style: solid; border-top-width: 1px; border-color: #eee; padding-top: 1rem; padding-bottom: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <p style="box-sizing: border-box !important;"> Atenciosamente,<br/>Equipe recorrenciaqa </p> </td> </tr> </table> </td> </tr> </table> </body> </html>',
      description: 'Conversation content body.',
    }),
    date: t.String({
      example: '2023-01-23T09:23:31.0000000+00:00',
      description: 'Conversation date.',
    }),
    firstWords: t.String({
      example: 'Your payment has been aproved and we are waiting for...',
      description: 'First words of Conversation content.',
    }),
    from: FromSchema,
    hasAttachment: t.Boolean({
      example: false,
      description:
        'When set as `true`, it means there are attachments, when set as `false`, there are not.',
    }),
    id: t.String({
      example: '2023-01-23t09-23-08_619a80a05aa34efb982b309c7a1910e3',
      description: 'Conversation ID.',
    }),
    subject: t.String({
      example: 'Your payment has been aproved.',
      description: 'Conversation content subject.',
    }),
    to: t.Array(ToSchema, { description: 'Conversation receiver.' }),
  },
  {
    example: {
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
    title: 'GetConversation',
  },
)

export const ItemAttachmentSchema = t.Object(
  {
    content: t.Object({}, { description: "Attachment's custom field for content." }),
    name: t.Union([t.String({ description: "Attachment's name." }), t.Null()]),
  },
  {
    example: { content: {}, name: null },
    title: 'ItemAttachment',
    description: 'Information about attachments, if it applies.',
  },
)

export const ItemSchema = t.Object(
  {
    additionalInfo: AdditionalInfoSchema,
    assemblies: t.Union([
      t.Array(t.Unknown(), {
        description: "Retrieves information about orders item's customizations.",
      }),
      t.Null(),
    ]),
    attachmentOfferings: t.Union([
      t.Array(
        t.Object({
          name: t.Union([t.String({ description: 'Name of the attachment.' }), t.Null()]),
          required: t.Union([
            t.Boolean({ description: 'If the attachment is required (`true`) or not (`false`).' }),
            t.Null(),
          ]),
          schema: t.Union([
            t.Object(
              {},
              { description: 'Schema of the content declared in the field `attachmentOfferings`.' },
            ),
            t.Null(),
          ]),
        }),
        { description: 'List of attachments details.' },
      ),
      t.Null(),
    ]),
    attachments: t.Array(t.String(), {
      description: 'Array containing information on attachments.',
    }),
    bundleItems: t.Array(t.String(), {
      description:
        "Information on services sold along with the item's SKU. For example, a gift package.",
    }),
    callCenterOperator: t.Union([
      t.String({ description: 'Call center operator responsible for the order.' }),
      t.Null(),
    ]),
    commission: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Commission value registered for the seller.',
    }),
    components: t.Array(t.String(), { description: "Item's components." }),
    costPrice: t.Integer({ maximum: 9007199254740991, description: "Item's cost price." }),
    detailUrl: t.String({ description: 'URL slug of the item.' }),
    ean: t.Union([t.String({ description: 'EAN of the SKU.' }), t.Null()]),
    freightCommission: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Value of the freight commission.',
    }),
    id: t.String({ description: "Item's SKU ID, which is a unique numerical identifier." }),
    imageUrl: t.String({ description: "Item's SKU image URL." }),
    isGift: t.Boolean({
      description:
        'This field is `true` when the item is a gift in order context and `false` when it is not.',
    }),
    itemAttachment: ItemAttachmentSchema,
    listPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's list price.",
    }),
    lockId: t.String({ description: 'Reservation ID.' }),
    manualPrice: t.Union([t.String({ description: "Item's manual price." }), t.Null()]),
    measurementUnit: t.String({ description: "Item's measurement unit." }),
    name: t.String({ description: "Item's name." }),
    offerings: t.Array(
      t.String({
        description:
          'Name of the service related to the item. For example, guarantee or installation.',
      }),
      {
        description:
          "Item's offerings, which are services related to the item. For example, guarantee or installation.",
      },
    ),
    params: t.Array(t.String(), { description: 'Information about params.' }),
    parentAssemblyBinding: t.Union([
      t.String({ description: 'Parent assembly binding.' }),
      t.Null(),
    ]),
    parentItemIndex: t.Union([t.String({ description: 'Parent item index.' }), t.Null()]),
    preSaleDate: t.Union([t.String({ description: "Item's pre sale date." }), t.Null()]),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's price.",
    }),
    priceDefinitions: t.Object(
      {
        calculatedSellingPrice: t.Integer({
          maximum: 9007199254740991,
          description: "Item's calculated unitary selling price in cents.",
        }),
        sellingPrices: t.Array(
          t.Object({
            quantity: t.Integer({ maximum: 9007199254740991, description: 'Quantity of items.' }),
            value: t.Integer({
              maximum: 9007199254740991,
              description: 'Total value of items in cents.',
            }),
          }),
          { description: "Details on item's selling price." },
        ),
        total: t.Integer({
          maximum: 9007199254740991,
          description: "Total value of all item's units in cents.",
        }),
      },
      { description: "Item's price information." },
    ),
    priceTags: t.Array(t.String(), { description: "List of objects with item's price modifiers." }),
    priceValidUntil: t.Union([
      t.String({
        description: 'Date until when the price is going to be valid if there is a promotion.',
      }),
      t.Null(),
    ]),
    productId: t.String({ description: 'ID of the Product associated with the item.' }),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of items.',
    }),
    refId: t.String({ description: 'Product referencial code associated with the item.' }),
    rewardValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's reward value.",
    }),
    seller: t.String({ description: 'Seller related to the order.' }),
    sellerSku: t.String({ description: 'SKU ID from the seller perspective.' }),
    sellingPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's selling price.",
    }),
    serialNumbers: t.Union([
      t.String({
        description:
          'This field identifies the order in the `handling` status in the workflow, and it was used for VTEX internal control.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    shippingPrice: t.Union([t.String({ description: "Item's shipping price." }), t.Null()]),
    tax: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's tax.",
    }),
    taxCode: t.Union([t.String({ description: " Item's tax code." }), t.Null()]),
    uniqueId: t.String({
      description: 'Unique ID is an alphanumeric sequence that identifies an SKU in a given order.',
    }),
    unitMultiplier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's unit multiplier.",
    }),
  },
  {
    example: {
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
            'vtex.subscription.key.frequency': { Domain: ['1 day'], MaximumNumberOfCharacters: 5 },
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
    title: 'Item',
  },
)

export const MarketplaceSchema = t.Object(
  {
    baseURL: t.String({ description: 'Marketplace base URL.' }),
    isCertified: t.Union([t.String({ description: 'If is a certified marketplace.' }), t.Null()]),
    name: t.String({ description: 'Name of the marketplace.' }),
  },
  {
    example: {
      baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
      isCertified: null,
      name: 'luxstore',
    },
    title: 'Marketplace',
    description: 'Details about the marketplace related to the order.',
  },
)

export const PackageAttachmentSchema = t.Object(
  { packages: t.Array(t.String(), { description: 'Packages details.' }) },
  {
    example: { packages: [] },
    title: 'PackageAttachment',
    description: 'Package object populated after order invoiced.',
  },
)

export const PaymentSchema = t.Object(
  {
    accountId: t.String({ description: "Payment's account ID." }),
    bankIssuedInvoiceBarCodeNumber: t.String({
      description: 'Number of the bank issued invoice bar code.',
    }),
    bankIssuedInvoiceBarCodeType: t.String({
      description: 'Type of the bank issued invoice bar code.',
    }),
    bankIssuedInvoiceIdentificationNumber: t.String({
      description: 'Numeric sequence that identifies the bank issued invoice.',
    }),
    bankIssuedInvoiceIdentificationNumberFormatted: t.String({
      description: 'Bank issued invoice ID formatted.',
    }),
    billingAddress: t.Object({}, { description: 'Billing address information.' }),
    cardHolder: t.Union([
      t.String({ description: 'Name of the person who owns the card.' }),
      t.Null(),
    ]),
    cardNumber: t.Union([
      t.String({ description: 'Numeric sequence of the card used in the transaction.' }),
      t.Null(),
    ]),
    connectorResponses: t.Object(
      {
        Message: t.String({ description: "Provider's operation/error message to be logged." }),
        ReturnCode: t.String({ description: "Provider's operation/error code to be logged." }),
        Tid: t.String({ description: "Provider's unique identifier for the transaction." }),
        authId: t.String({ description: "Connector's authorization ID." }),
      },
      { description: 'Information about the connector responses.' },
    ),
    cvv2: t.Union([
      t.String({
        description:
          'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
      }),
      t.Null(),
    ]),
    dueDate: t.String({ description: 'Payment due date, with the format `yyyy-mm-dd`.' }),
    expireMonth: t.Union([
      t.String({ description: 'Expire month of the card used in the transaction (2-digits).' }),
      t.Null(),
    ]),
    expireYear: t.Union([
      t.String({ description: 'Expire year of the card used in the transaction (4-digits).' }),
      t.Null(),
    ]),
    firstDigits: t.Union([
      t.String({ description: 'Fist digits of the card used in the transaction.' }),
      t.Null(),
    ]),
    giftCardAsDiscount: t.Boolean({
      description:
        'When this field is set as `true`, the Gift Card is a discount over the price, and when set as `false`, it is not a discount.',
    }),
    giftCardCaption: t.Union([t.String({ description: "Gift Card's caption." }), t.Null()]),
    giftCardId: t.Union([t.String({ description: "Gift Card's ID." }), t.Null()]),
    giftCardName: t.Union([t.String({ description: "Gift Card's name." }), t.Null()]),
    giftCardProvider: t.String({ description: "Gift Card provider's ID." }),
    group: t.String({ description: 'Name of the collection the Gift Card belongs to.' }),
    id: t.String({ description: 'VTEX payment ID that can be used as unique identifier.' }),
    installments: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of payment installments.',
    }),
    koinUrl: t.String({ description: "Payment's account ID." }),
    lastDigits: t.Union([
      t.String({ description: 'Last digits of the card used in the transaction.' }),
      t.Null(),
    ]),
    parentAccountId: t.String({
      description: 'This field retrieves the main account if the payment was made in a subaccount.',
    }),
    paymentSystem: t.String({ description: "Payment system's ID." }),
    paymentSystemName: t.String({ description: "Payment system's name." }),
    redemptionCode: t.Union([
      t.String({ description: 'Code for the customer to use the Gift Card.' }),
      t.Null(),
    ]),
    referenceValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Payment's reference value in cents.",
    }),
    tid: t.Union([
      t.String({ description: "Provider's unique identifier for the transaction." }),
      t.Null(),
    ]),
    url: t.String({ description: "Payment's URL." }),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Payment's final amount in cents.",
    }),
  },
  {
    example: {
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
    title: 'Payment',
    description: 'Payment details.',
  },
)

export const TransactionSchema = t.Object(
  {
    isActive: t.Boolean({
      description:
        'When this field is set as `true`, the payment is active, and when it is `false`, the payment is inactive.',
    }),
    merchantName: t.String({ description: 'Name of the merchant that will receive the payment.' }),
    payments: t.Array(PaymentSchema, { description: 'Detailed information about payment.' }),
    transactionId: t.String({ description: 'ID of the transaction.' }),
  },
  {
    example: {
      isActive: true,
      merchantName: 'luxstore',
      payments: [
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
      transactionId: '418213DE29634837A63DD693A937A696',
    },
    title: 'Transaction',
    description: 'Financial transaction details.',
  },
)

export const PaymentDataSchema = t.Object(
  {
    giftCards: t.Optional(
      t.Array(t.Unknown(), { description: 'Array with information about Gift Cards.' }),
    ),
    transactions: t.Array(TransactionSchema, {
      description: 'Information about financial transactions.',
    }),
  },
  {
    example: {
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
    },
    title: 'PaymentData',
    description: 'Object with information about the payment.',
  },
)

export const RatesAndBenefitsDataSchema = t.Object(
  {
    id: t.String({ description: 'ID of the rate or benefit.' }),
    rateAndBenefitsIdentifiers: t.Array(t.String(), {
      description: "Information about order's promotions and taxes identifiers.",
    }),
  },
  {
    example: { id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] },
    title: 'RatesAndBenefitsData',
    description: 'Information on promotions and taxes that apply to the order.',
  },
)

export const SellerSchema = t.Object(
  {
    fulfillmentEndpoint: t.String({
      description: "URL of the endpoint for fulfillment of seller's orders.",
    }),
    id: t.String({ description: 'Seller ID that identifies the seller.' }),
    logo: t.String({ description: "URL of the seller's logo." }),
    name: t.String({ description: "Seller's name." }),
  },
  {
    example: {
      fulfillmentEndpoint: 'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
      id: '1',
      logo: 'https://sellersLogo/images.png',
      name: 'Loja do Suporte',
    },
    title: 'Seller',
    description: 'Information about the seller associated with the order.',
  },
)

export const PickupStoreInfoSchema = t.Object(
  {
    additionalInfo: t.Union([
      t.String({ description: 'Additional information about the pickup point.' }),
      t.Null(),
    ]),
    address: t.Union([t.String({ description: "Pickup point's address." }), t.Null()]),
    dockId: t.Union([
      t.String({
        description:
          'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj) related to the delivery or the pickup point.',
      }),
      t.Null(),
    ]),
    friendlyName: t.Union([
      t.String({ description: 'Name of the pickup point displayed at checkout.' }),
      t.Null(),
    ]),
    isPickupStore: t.Boolean({
      description:
        'If this field is set `true`, it means the type of shipping is pickup, and if set as `false`, it is not.',
    }),
  },
  {
    example: {
      additionalInfo: null,
      address: null,
      dockId: null,
      friendlyName: null,
      isPickupStore: false,
    },
    title: 'PickupStoreInfo',
    description:
      'Detailed information about a [pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R).',
  },
)

export const SlaSchema = t.Object(
  {
    deliveryChannel: t.String({
      description: 'If the delivery channel is `delivery` or `pickup-in-point`.',
    }),
    deliveryWindow: t.Union([
      t.String({
        description:
          '[Scheduled delivery window](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) information, if it applies to the item.',
      }),
      t.Null(),
    ]),
    id: t.String({
      description:
        'ID of the shipping method used in the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140).',
    }),
    lockTTL: t.String({
      description:
        'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time of the SLA.',
    }),
    name: t.String({ description: 'Name of the shipping policy.' }),
    pickupDistance: t.Number({
      description:
        "Distance in kilometers between the pickup point and the customer's address. The distance is measured as a straight line.",
    }),
    pickupPointId: t.String({
      description:
        '[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) ID related to the SLA.',
    }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: t.Union([
      t.String({
        description:
          'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
      }),
      t.Null(),
    ]),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
    }),
    shippingEstimate: t.String({
      description:
        'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
    }),
    transitTime: t.String({
      description:
        'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
    }),
  },
  {
    example: {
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
    title: 'Sla',
  },
)

export const LogisticsInfoSchema = t.Object(
  {
    addressId: t.String({ description: 'Address ID.' }),
    deliveryChannel: t.String({
      description: 'If the delivery channel is `delivery` or `pickup-in-point`.',
    }),
    deliveryChannels: t.Array(
      t.Object({
        id: t.String({
          description:
            "Delivery channel's shipping type, which can be `delivery` or `pickup-in-point`.",
        }),
        stockBalance: t.Integer({
          maximum: 9007199254740991,
          description: 'Stock check for an SKU availability.',
        }),
      }),
      { description: 'List of delivery channels associated with the trade policy.' },
    ),
    deliveryCompany: t.String({
      description:
        "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE) company's name.",
    }),
    deliveryIds: t.Array(DeliveryIdSchema, { description: 'Information about delivery IDs.' }),
    deliveryWindow: t.Union([
      t.String({
        description:
          '[Scheduled delivery](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) window information, if it applies to the item.',
      }),
      t.Null(),
    ]),
    entityId: t.String({ description: 'Shipping address entity ID.' }),
    itemIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Index of the item starting from 0.',
    }),
    listPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's optional price for a specific trade policy.",
    }),
    lockTTL: t.String({
      description:
        'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time.',
    }),
    pickupPointId: t.String({
      description:
        "[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R)'s ID.",
    }),
    pickupStoreInfo: PickupStoreInfoSchema,
    polygonName: t.Union([
      t.String({
        description:
          'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
      }),
      t.Null(),
    ]),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
    }),
    selectedSla: t.String({ description: 'Selected shipping option.' }),
    sellingPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's selling price.",
    }),
    shippingEstimate: t.String({
      description:
        'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
    }),
    shippingEstimateDate: t.String({
      description:
        'Shipping estimate date. It is defined only after the confirmation of the order.',
    }),
    shipsTo: t.Array(t.String(), {
      description:
        'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
    }),
    slas: t.Array(SlaSchema, {
      description:
        'Information on Service Level Agreement (SLA), corresponding to [shipping policies](https://help.vtex.com/tutorial/shipping-policy--tutorials_140).',
    }),
    transitTime: t.String({
      description:
        'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
    }),
    versionId: t.Union([t.String({ description: 'Shipping address version ID.' }), t.Null()]),
  },
  {
    example: {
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
    title: 'LogisticsInfo',
  },
)

export const SelectedAddressSchema = t.Object(
  {
    addressId: t.String({ description: 'Selected address ID.' }),
    addressType: t.String({
      description:
        "Selected adress's shipping type, which can be `pickup`, `residential`, `invoice`, `search`, `inStore`, `commercial` or `giftRegistry`.",
    }),
    city: t.String({ description: 'City of the selected address.' }),
    complement: t.String({ description: 'Complement to the selected address if it applies.' }),
    country: t.String({
      description:
        'Three letters ISO code of the country of the selected address (ISO 3166 ALPHA-3).',
    }),
    entityId: t.Union([
      t.String({ description: 'Shipping address entity ID  of the selected address.' }),
      t.Null(),
    ]),
    geoCoordinates: t.Array(t.String(), {
      description:
        "Array with two numbers with the selected address's geocoordinates, first longitude then latitude.",
    }),
    neighborhood: t.String({ description: 'Neighborhood of the selected address.' }),
    number: t.String({
      description: 'Number of the building, house or apartment of the selected address.',
    }),
    postalCode: t.String({ description: 'Postal code of the selected address.' }),
    receiverName: t.String({
      description: 'Name of the person who is going to receive the order in the selected address.',
    }),
    reference: t.Union([
      t.String({ description: 'Complement to help locate the selected address.' }),
      t.Null(),
    ]),
    state: t.String({ description: 'State of the selected address.' }),
    street: t.String({ description: 'Street of the selected address.' }),
    versionId: t.Union([
      t.String({ description: 'Shipping address version ID of the selected address.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'SelectedAddress',
  },
)

export const ShippingDataSchema = t.Object(
  {
    address: AddressSchema,
    id: t.String({ description: 'Object ID, the expected value is `shippingData`.' }),
    logisticsInfo: t.Array(LogisticsInfoSchema, {
      description: "Array of objects containing item's logistics information.",
    }),
    selectedAddresses: t.Array(SelectedAddressSchema, {
      description: 'Information about selected adresses.',
    }),
    trackingHints: t.Union([t.String(), t.Null()]),
  },
  {
    example: {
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
    title: 'ShippingData',
    description: 'Object containing shipping data.',
  },
)

export const StorePreferencesDataSchema = t.Object(
  {
    countryCode: t.String({
      description: 'Three letters ISO code of the country (ISO 3166 ALPHA-3).',
    }),
    currencyCode: t.String({ description: 'Currency code in ISO 4217. For example, `BRL`.' }),
    currencyFormatInfo: CurrencyFormatInfoSchema,
    currencyLocale: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Currency Locale Code in LCID in decimal.',
    }),
    currencySymbol: t.String({ description: 'Currency symbol.' }),
    timeZone: t.String({ description: 'Time zone from where the order was made.' }),
  },
  {
    example: {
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
    title: 'StorePreferencesData',
    description:
      "Object with data from the store's configuration - stored in VTEX's License Manager.",
  },
)

export const TotalSchema = t.Object(
  {
    id: t.String({
      description:
        'Code that identifies if the information is about `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
    }),
    name: t.String({ description: 'Name of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.' }),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total amount of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
    }),
  },
  { example: { id: 'Items', name: 'Total dos Itens', value: 3290 }, title: 'Total' },
)

export const GetOrderSchema = t.Object(
  {
    affiliateId: t.String(),
    allowCancellation: t.Boolean(),
    allowEdition: t.Boolean(),
    approvedBy: t.Union([t.String(), t.Null()]),
    authorizedDate: t.String(),
    callCenterOperatorData: t.Union([t.String(), t.Null()]),
    cancelReason: t.Union([t.String({ description: 'Explanation for cancellation' }), t.Null()]),
    cancelledBy: t.Union([t.String({ description: 'User that canceled the order.' }), t.Null()]),
    changesAttachment: ChangesAttachmentSchema,
    clientProfileData: ClientProfileDataSchema,
    commercialConditionData: t.Union([t.String(), t.Null()]),
    creationDate: t.String(),
    customData: t.Union([t.String(), t.Null()]),
    emailTracked: t.String(),
    followUpEmail: t.String(),
    giftRegistryData: t.Union([t.String(), t.Null()]),
    hostname: t.String(),
    invoiceData: t.Union([
      t.Object({}, { description: "Information pertinent to the order's invoice." }),
      t.Null(),
    ]),
    invoicedDate: t.Union([t.String(), t.Null()]),
    isCheckedIn: t.Boolean(),
    isCompleted: t.Boolean(),
    items: t.Array(ItemSchema, { description: '' }),
    lastChange: t.String(),
    lastMessage: t.Union([t.String(), t.Null()]),
    marketingData: t.Union([t.String(), t.Null()]),
    marketplace: MarketplaceSchema,
    marketplaceItems: t.Array(t.String(), { description: '' }),
    marketplaceOrderId: t.String(),
    marketplaceServicesEndpoint: t.String(),
    merchantName: t.Union([t.String(), t.Null()]),
    openTextField: t.Union([
      t.String({
        description:
          'This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
      }),
      t.Null(),
    ]),
    orderFormId: t.String(),
    orderGroup: t.Union([t.String(), t.Null()]),
    orderId: t.String(),
    origin: t.String(),
    packageAttachment: PackageAttachmentSchema,
    paymentData: PaymentDataSchema,
    ratesAndBenefitsData: RatesAndBenefitsDataSchema,
    roundingError: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salesChannel: t.String(),
    sellerOrderId: t.String(),
    sellers: t.Array(SellerSchema, { description: '' }),
    sequence: t.String(),
    shippingData: ShippingDataSchema,
    status: t.String(),
    statusDescription: t.String({
      description:
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
      deprecated: true,
    }),
    storePreferencesData: StorePreferencesDataSchema,
    totals: t.Array(TotalSchema, { description: '' }),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'GetOrder',
  },
)

export const Payment1Schema = t.Object(
  {
    cardHolder: t.Union([t.String({ description: 'Payment card holder.' }), t.Null()]),
    cardNumber: t.Union([t.String({ description: 'Payment card number.' }), t.Null()]),
    connectorResponses: ConnectorResponsesSchema,
    cvv2: t.Union([
      t.String({
        description:
          'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
      }),
      t.Null(),
    ]),
    dueDate: t.Union([t.String({ description: 'Payment due date.' }), t.Null()]),
    expireMonth: t.Union([t.String({ description: 'Payment card expire month.' }), t.Null()]),
    expireYear: t.Union([t.String({ description: 'Payment card expire year.' }), t.Null()]),
    firstDigits: t.String({ description: 'Payment card first digits.' }),
    giftCardCaption: t.Union([t.String({ description: 'Gift Card caption.' }), t.Null()]),
    giftCardId: t.Union([t.String({ description: 'Gift Card ID.' }), t.Null()]),
    giftCardName: t.Union([t.String({ description: 'Gift Card name.' }), t.Null()]),
    group: t.String({
      description:
        'It represents the payment method. For each method, it can have the following values: \n\r\n- **Credit card:** `creditCard` \r\n\r\n- **Debid card:** `debitCard`\r\n\r\n- **Bank invoice:** `bankInvoice`\r\n\r\n- **Promissory:** `promissory` \r\n\r\n- **Gift card:** `giftCard` \n\r\n- **Pix:** `instantPayment`',
    }),
    id: t.String({ description: 'Payment ID.' }),
    installments: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Payment Installments quantity.',
    }),
    lastDigits: t.String({ description: 'Payment card last digits.' }),
    paymentSystem: t.String({ description: 'Payment system ID.' }),
    paymentSystemName: t.String({ description: 'Payment system name.' }),
    redemptionCode: t.Union([
      t.String({ description: 'Code for the customer to use the Gift Card.' }),
      t.Null(),
    ]),
    referenceValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Payment reference Value.',
    }),
    tid: t.String({ description: 'Payment transaction ID.' }),
    url: t.Union([t.String({ description: 'Payment URL.' }), t.Null()]),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Payment value.',
    }),
  },
  {
    example: {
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
    title: 'Payment1',
  },
)

export const GetPaymenttransactionSchema = t.Object(
  {
    isActive: t.Boolean({
      description: 'If it is an active transaction (`true`) or not (`false`).',
    }),
    merchantName: t.String({ description: "Transaction merchant's name." }),
    payments: t.Array(Payment1Schema, { description: "Payments' details object." }),
    status: t.String({ description: 'Transaction status.' }),
    transactionId: t.String({ description: 'Transaction ID.' }),
  },
  {
    example: {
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
    title: 'GetPaymenttransaction',
  },
)

export const GetfeedorderstatusSchema = t.Object(
  {
    currentChange: t.String(),
    domain: t.String(),
    eventId: t.String(),
    handle: t.String(),
    lastChange: t.String(),
    lastState: t.String(),
    orderId: t.String(),
    state: t.String(),
  },
  {
    example: {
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
    title: 'Getfeedorderstatus',
  },
)

export const HeadersSchema = t.Object(
  { key: t.String() },
  { example: { key: 'value' }, title: 'Headers' },
)

export const HookSchema = t.Object(
  { headers: HeadersSchema, url: t.String() },
  { example: { headers: { key: 'value' }, url: 'https://endpoint.example/path' }, title: 'Hook' },
)

export const Origin2Schema = t.Object(
  { Account: t.String(), Key: t.String() },
  { example: { Account: 'automacaoqa', Key: 'vtexappkey-appvtex' }, title: 'Origin2' },
)

export const HookConfigurationSchema = t.Object(
  {
    CurrentChange: t.String(),
    Domain: t.String(),
    LastChange: t.String(),
    LastState: t.String(),
    OrderId: t.String(),
    Origin: Origin2Schema,
    State: t.String(),
  },
  {
    example: {
      CurrentChange: '2019-08-14T17:12:48.0965893Z',
      Domain: 'Fulfillment',
      LastChange: '2019-08-14T17:11:39.2550122Z',
      LastState: 'window-to-cancel',
      OrderId: 'v52277740atmc-01',
      Origin: { Account: 'automacaoqa', Key: 'vtexappkey-appvtex' },
      State: 'ready-for-handling',
    },
    title: 'HookConfiguration',
  },
)

export const HookFilterSchema = t.Object(
  {
    disableSingleFire: t.Optional(
      t.Boolean({
        description:
          'Sets a limit to how many times a specific order shows on the hook, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the hook only once. Send this field if you want to filter `FromOrders`.',
        default: false,
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'JSONata query expression that defines what conditions must be met for an order to be included in the hook. This should only be used in case `type` is `FromOrders`.',
      }),
    ),
    status: t.Optional(
      t.Array(t.String(), {
        description:
          'List of order statuses that should be included in the hook. This should only be used in case `type` is `FromWorkflow`.',
      }),
    ),
    type: t.String({
      description:
        'Determines what orders appear in the hook and how they are filtered. As shown in the examples above, there are two ways:\r\n\r\n - `FromWorkflow`: the hook will receive order updates only when there is a change or update in the [order status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196). You must send at least one value for the `status` field to determine by which status the orders will be filtered.\r\n\r\n - `FromOrders`: the hook will receive order updates when there is a change in the order. In this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field. You must send the request with values for the `expression` and `disableSingleFire` fields.',
      default: 'FromWorkflow',
    }),
  },
  { title: 'Filter' },
)

export const HookConfigurationRequestSchema = t.Object(
  { filter: HookFilterSchema, hook: HookSchema },
  {
    example: {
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
    title: 'HookConfigurationRequest',
  },
)

export const Item1Schema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'You can use this field for additional information about the SKU being invoiced.',
        default: '335',
      }),
    ),
    id: t.String({ description: 'ID of the SKU being invoiced.' }),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      default: 2499,
    }),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity currently in inventory of the SKU being invoiced.',
      default: 2,
    }),
  },
  { example: { description: '335', id: '1234', price: 10000, quantity: 1 }, title: 'Item1' },
)

export const InvoiceNotificationRequestSchema = t.Object(
  {
    courier: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        }),
        t.Null(),
      ]),
    ),
    dispatchedDate: t.Optional(
      t.Union([
        t.String({
          description: 'Order dispatch date. May be `null`.',
          default: '2019-02-08T13:16:13.4617653+00:00',
        }),
        t.Null(),
      ]),
    ),
    embeddedInvoice: t.Optional(
      t.Union([
        t.String({
          description:
            'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
          default:
            '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
        }),
        t.Null(),
      ]),
    ),
    invoiceKey: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    invoiceNumber: t.Union([
      t.String({ description: 'Number that identifies the invoice.' }),
      t.Null(),
    ]),
    invoiceUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
        }),
        t.Null(),
      ]),
    ),
    invoiceValue: t.String({
      description:
        'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      default: '2499',
    }),
    issuanceDate: t.String({
      example: '2019-01-31T18:25:43-05:00',
      description: 'Issuance date of the invoice. You must add date and time in this field.',
    }),
    items: t.Array(Item1Schema, {
      description: 'Array containing the SKUs that are being invoiced.',
    }),
    trackingNumber: t.Optional(
      t.Union([
        t.String({
          description:
            'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        }),
        t.Null(),
      ]),
    ),
    trackingUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        }),
        t.Null(),
      ]),
    ),
    type: t.String({
      description:
        'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
    }),
  },
  {
    example: {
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
    title: 'InvoiceNotificationRequest',
  },
)

export const Item2Schema = t.Object(
  {
    description: t.String({ description: 'Description of items.' }),
    ean: t.Union([t.String({ description: 'EAN of the SKU.' }), t.Null()]),
    id: t.String({ description: "Item's SKU ID, which is a unique numerical identifier." }),
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Item's price.",
    }),
    productId: t.String({ description: 'ID of the Product associated with the item.' }),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Quantity of SKUs.',
    }),
    refId: t.Union([t.String({ description: "Item's reference ID." }), t.Null()]),
    seller: t.String({ description: 'Seller related to the order.' }),
    sellingPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Details on item's selling price.",
    }),
  },
  {
    example: {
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
    title: 'Item2',
  },
)

export const ListSchema = t.Object(
  {
    ShippingEstimatedDate: t.Union([t.String(), t.Null()]),
    ShippingEstimatedDateMax: t.Union([t.String(), t.Null()]),
    ShippingEstimatedDateMin: t.Union([t.String(), t.Null()]),
    affiliateId: t.String(),
    authorizedDate: t.Union([t.String(), t.Null()]),
    callCenterOperatorName: t.Union([t.String(), t.Null()]),
    clientName: t.String(),
    creationDate: t.String(),
    currencyCode: t.String(),
    items: t.Union([t.String(), t.Null()]),
    lastMessageUnread: t.Union([t.String(), t.Null()]),
    listId: t.Union([t.String(), t.Null()]),
    listType: t.Union([t.String(), t.Null()]),
    marketPlaceOrderId: t.Union([t.String(), t.Null()]),
    orderId: t.String(),
    orderIsComplete: t.Boolean(),
    origin: t.String(),
    paymentNames: t.String(),
    salesChannel: t.String(),
    sequence: t.String(),
    status: t.String(),
    statusDescription: t.String({
      description:
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
    }),
    totalItems: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    workflowInErrorState: t.Boolean(),
    workflowInRetry: t.Boolean(),
  },
  {
    example: {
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
    title: 'List',
  },
)

export const List1Schema = t.Object(
  {
    ShippingEstimatedDate: t.Union([
      t.String({ description: 'Estimate shipping date.' }),
      t.Null(),
    ]),
    ShippingEstimatedDateMax: t.Union([
      t.String({ description: 'The most extended shipping estimation possible.' }),
      t.Null(),
    ]),
    ShippingEstimatedDateMin: t.Union([
      t.String({ description: 'The least extended shipping estimation possible.' }),
      t.Null(),
    ]),
    affiliateId: t.String({
      description:
        'Corresponds to the three-digits [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
    }),
    authorizedDate: t.Union([t.String({ description: 'Authorized order date.' }), t.Null()]),
    callCenterOperatorName: t.Union([
      t.String({ description: 'Call center operator responsible for the order.' }),
      t.Null(),
    ]),
    clientName: t.String({ description: "Order's customer name." }),
    creationDate: t.String({ description: "Order's creation date." }),
    currencyCode: t.Union([
      t.String({ description: 'Currency code in ISO 4217. For example, `BRL`.' }),
      t.Null(),
    ]),
    items: t.Union([
      t.Array(Item2Schema, { description: "Information about order's items", deprecated: true }),
      t.Null(),
    ]),
    lastMessageUnread: t.Union([
      t.String({ description: 'Last sent transactional message.' }),
      t.Null(),
    ]),
    listId: t.Union([t.String({ description: 'Related Gift List ID.' }), t.Null()]),
    listType: t.Union([t.String({ description: 'Related Gift list type.' }), t.Null()]),
    marketPlaceOrderId: t.Union([t.String({ description: 'Marketplace order ID.' }), t.Null()]),
    orderId: t.String({ description: 'Order ID is a unique code that identifies an order.' }),
    orderIsComplete: t.Boolean({
      description:
        'If it is a completed order (`true`) or not (`false`). For more information, see [Order flow and status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
    }),
    origin: t.String({ description: 'Order Origin, if `Marketplace` or `Fulfillment`.' }),
    paymentNames: t.Union([t.String({ description: 'Payment system name.' }), t.Null()]),
    salesChannel: t.String({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
    }),
    sequence: t.String({
      description:
        'Six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
    }),
    status: t.String({
      description:
        'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
    }),
    statusDescription: t.String({
      description:
        'Status description which is displayed on the Admin panel. This field is deprecated and may not return any value.',
      deprecated: true,
    }),
    totalItems: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Order's total amount of items.",
    }),
    totalValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total value amount.',
    }),
    workflowInErrorState: t.Boolean({
      description: 'If there is a work flow error (`true`) or not (`false`).',
    }),
    workflowInRetry: t.Boolean({
      description: 'If the order is in a work flow retry (`true`) or not (`false`).',
    }),
  },
  {
    example: {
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
    title: 'List1',
  },
)

export const PagingSchema = t.Object(
  {
    currentPage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pages: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    perPage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { currentPage: 1, pages: 6, perPage: 15, total: 84 }, title: 'Paging' },
)

export const TotalItemsSchema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: Facets1Schema,
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'TotalItems',
  },
)

export const TotalValueSchema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: FacetsSchema,
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Number(),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Number(),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    example: {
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
    title: 'TotalValue',
  },
)

export const Stats1Schema = t.Object(
  { totalItems: TotalItemsSchema, totalValue: TotalValueSchema },
  {
    example: {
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
    title: 'Stats1',
  },
)

export const StatsSchema = t.Object(
  { stats: Stats1Schema },
  {
    example: {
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
    title: 'Stats',
  },
)

export const ListOrdersSchema = t.Object(
  {
    facets: t.Array(t.String(), { description: '' }),
    list: t.Array(ListSchema, { description: '' }),
    paging: PagingSchema,
    stats: StatsSchema,
  },
  {
    example: {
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
    title: 'ListOrders',
  },
)

export const RegisterChangeSchema = t.Object(
  {
    date: t.Optional(t.String({ description: 'Date of order change.' })),
    orderId: t.Optional(t.String({ description: 'ID of the order.' })),
    receipt: t.Optional(t.String({ description: 'Receipt' })),
  },
  {
    example: {
      date: '2019-02-08T13:54:33.6868469+00:00',
      orderId: 'v502538llux-01',
      receipt: '535d4581-a2a2-4fd2-a206-1c61eae91b1e',
    },
    title: 'RegisterChange',
  },
)

export const RegisterChangeRequestSchema = t.Object(
  {
    discountValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'This field can be used to apply a discount to the total value of the order. Value in cents.',
      default: 100,
    }),
    incrementValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'This field can be used to increment the total value of the order. Value in cents.',
      default: 100,
    }),
    itemsAdded: t.Optional(
      t.Array(
        t.Object({
          id: t.String({ description: 'Product ID of the item.', default: '0' }),
          price: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Price of the item in cents.',
            default: 2499,
          }),
          quantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Amount of items to be added.',
            default: 1,
          }),
        }),
        { description: 'List of items that should be added to the order.' },
      ),
    ),
    itemsRemoved: t.Optional(
      t.Array(
        t.Object({
          id: t.String({ description: 'Product ID of the item.', default: '0' }),
          price: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Price of the item in cents.',
            default: 2499,
          }),
          quantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Amount of items to be removed.',
            default: 1,
          }),
        }),
        { description: 'List of items that should be removed from the order.' },
      ),
    ),
    reason: t.String({
      description:
        'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
      default: 'Stock shortage',
    }),
    requestId: t.String({
      description:
        'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
      default: 'change-request-0123',
    }),
  },
  {
    example: {
      discountValue: 1000,
      incrementValue: 0,
      itemsAdded: [{ id: '234788', price: 200, quantity: 1 }],
      itemsRemoved: [{ id: '234794', price: 600, quantity: 2 }],
      reason: 'Promoção dada por telefone',
      requestId: 'change-request-0123',
    },
    title: 'RegisterChangeRequest',
  },
)

export const TotalItems1Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Object({}),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'TotalItems1',
  },
)

export const TotalValue1Schema = t.Object(
  {
    Count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Facets: t.Object({}),
    Max: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Mean: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Min: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Missing: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    StdDev: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Sum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    SumOfSquares: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'TotalValue1',
  },
)

export const Stats3Schema = t.Object(
  { totalItems: TotalItems1Schema, totalValue: TotalValue1Schema },
  {
    example: {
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
    title: 'Stats3',
  },
)

export const Stats2Schema = t.Object(
  { stats: Stats3Schema },
  {
    example: {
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
    title: 'Stats2',
  },
)

export const TestJSONataExpressionSchema = t.Object({
  Document: t.String({ description: 'JSON document to be evaluated by the expression.' }),
  Expression: t.String({ description: 'JSONata expression to be tested.' }),
})

export const UpdateTrackingStatusSchema = t.Object(
  { date: t.String(), orderId: t.String(), receipt: t.String() },
  {
    example: {
      date: '2017-03-29T18:04:31.0521233+00:00',
      orderId: 'v501245lspt-01',
      receipt: 'f67d33a8029c42ce9a8f07fc17f54449',
    },
    title: 'UpdateTrackingStatus',
  },
)

export const UpdateTrackingStatusRequestSchema = t.Object(
  {
    deliveredDate: t.Union([
      t.String({
        description:
          'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
        default: '2022-10-01 21:15',
      }),
      t.Null(),
    ]),
    events: t.Array(EventSchema, { description: '' }),
    isDelivered: t.Boolean(),
  },
  {
    example: {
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
    title: 'UpdateTrackingStatusRequest',
  },
)

export const UpdatepartialinvoiceSendTrackingNumberSchema = t.Object(
  { date: t.String(), orderId: t.String(), receipt: t.String() },
  {
    example: {
      date: '2019-02-08T13:16:13.4617653+00:00',
      orderId: '00-v5195004lux-01',
      receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
    },
    title: 'Updatepartialinvoice.SendTrackingNumber',
  },
)

export const UpdatepartialinvoiceSendTrackingNumberRequestSchema = t.Object(
  {
    courier: t.Union([
      t.String({ description: 'The name of the carrier responsible for delivering the order.' }),
      t.Null(),
    ]),
    dispatchedDate: t.Union([
      t.String({
        description:
          'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
      }),
      t.Null(),
    ]),
    trackingNumber: t.String({
      description: 'The number code that identifies the order tracking.',
    }),
    trackingUrl: t.Union([t.String({ description: 'Package tracking URL.' }), t.Null()]),
  },
  {
    example: {
      courier: 'carrierOne',
      dispatchedDate: '2022-02-08T13:16:13.4617653+00:00',
      trackingNumber: '87658',
      trackingUrl: 'https://www.tracking.com/url',
    },
    title: 'Updatepartialinvoice.SendTrackingNumber.Request',
  },
)

export const UserorderdetailsSchema = t.Object(
  {
    affiliateId: t.String({
      description:
        'Corresponds to the three-digit [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
    }),
    allowCancellation: t.Boolean({
      description:
        'When set as `true`, the order can be canceled, and when set as `false`, it is no longer possible to cancel the order.',
    }),
    allowEdition: t.Boolean({
      description:
        'When set as `true`, the order can be edited, and when set as `false`, it is no longer possible to edit the order.',
    }),
    authorizedDate: t.String({ description: 'Authorized order date.' }),
    callCenterOperatorData: t.Union([
      t.String({ description: 'Call center operator responsible for the order.' }),
      t.Null(),
    ]),
    cancelReason: t.Union([t.String({ description: 'Reason for order cancellation.' }), t.Null()]),
    cancellationData: t.Object(
      {
        CancellationDate: t.String({ description: 'The date when the order was cancelled.' }),
        Reason: t.String({ description: 'The reason why the order was cancelled.' }),
        RequestedByPaymentNotification: t.Boolean({
          description:
            'If the order cancellation was requested by the payment gateway (`true`) or not (`false`).',
        }),
        RequestedBySellerNotification: t.Boolean({
          description:
            'If the order cancellation was requested by the seller (`true`) or not (`false`).',
        }),
        RequestedBySystem: t.Boolean({
          description:
            'If the order cancellation was made by the system (`true`) or not (`false`). This type of order cancellation happens in [incomplete orders](https://help.vtex.com/en/tutorial/how-incomplete-orders-work--tutorials_294), for example.',
        }),
        RequestedByUser: t.Boolean({
          description:
            'If the order cancellation was requested by the costumer (`true`) or not (`false`).',
        }),
      },
      { description: 'Information about order cancellation, when it applies.' },
    ),
    changesAttachment: ChangesAttachmentSchema,
    checkedInPickupPointId: t.String({
      description:
        'If the field `isCheckedIn` is set as `true`, the `checkedInPickupPointId` will retrieve the ID of the physical store where the order was made.',
    }),
    clientPreferencesData: t.Object(
      {
        locale: t.String({
          description: "Customer's prefered language while accessing the store.",
        }),
        optinNewsLetter: t.Boolean({
          description:
            'When set as `true`, this field indicates customers opted to receive the newsletters, and when set as `false`, it means they did not.',
        }),
      },
      { description: "Information about customer's preferences." },
    ),
    clientProfileData: ClientProfileDataSchema,
    commercialConditionData: t.Union([
      t.String({ description: 'Information about commercial conditions.' }),
      t.Null(),
    ]),
    creationDate: t.String({ description: "Order's creation date." }),
    customData: t.Union([
      t.String({
        description:
          'Custom information in the order. This field is useful for storing data not included in other fields, for example, a message for a gift or a name to be printed in a shirt.',
      }),
      t.Null(),
    ]),
    followUpEmail: t.String({
      description: "Email of the store's employee responsible for managing the order.",
    }),
    giftRegistryData: t.Union([
      t.String({ description: 'Information about gift list, when it applies.' }),
      t.Null(),
    ]),
    hostname: t.String({ description: 'Account Hostname registered in License Manager.' }),
    invoiceData: t.Union([
      t.Object({}, { description: "Information pertinent to the order's invoice." }),
      t.Null(),
    ]),
    invoicedDate: t.Union([t.String({ description: "Order's invoice date." }), t.Null()]),
    isCheckedIn: t.Boolean({
      description:
        'This field is set `true` when the order was made via inStore and `false` when it was not.',
    }),
    isCompleted: t.Boolean({
      description:
        "When set as `true`, the order's payment has been settled, and when set as `false`, it has not been settled yet.",
    }),
    itemMetadata: t.Object(
      {
        Items: t.Array(
          t.Object({
            AssemblyOptions: t.Array(
              t.Object({
                Composition: t.Union([
                  t.Object({}, { description: "Displays the attachment's composition." }),
                  t.Null(),
                ]),
                Id: t.String({ description: 'ID of the attachment related to the order.' }),
                InputValues: t.Union([
                  t.Object({}, { description: "Displays the attachment's content." }),
                  t.Null(),
                ]),
                Name: t.String({ description: 'Name of the attachment related to the order.' }),
                Required: t.Boolean({
                  description:
                    'If this field is set as `true`, when the customer purchases the item sending the attachment is required, and when set as `false`, sending the attachment is optional.',
                }),
              }),
              {
                description:
                  'Displays information about [assembly options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH) related to the item, if there are any.',
              },
            ),
            DetailUrl: t.String({ description: 'URL slug of the item.' }),
            Ean: t.String({ description: 'EAN of the item.' }),
            Id: t.String({ description: "Item's SKU ID, which is a unique numerical identifier." }),
            ImageUrl: t.String({ description: "Item's SKU image URL." }),
            Name: t.String({
              description: 'Name of the item as displayed to customers in the storefront.',
            }),
            ProductId: t.String({ description: 'ID of the Product associated with the item.' }),
            RefId: t.String({ description: "Item's reference ID." }),
            Seller: t.String({
              description: 'Seller ID that identifies the seller the item belongs to.',
            }),
            SkuName: t.String({ description: 'Name of the SKU corresponding to the item.' }),
          }),
          { description: 'Metadata items.' },
        ),
      },
      { description: "Metadata information about the order's items." },
    ),
    items: t.Array(ItemSchema, { description: "Information about order's items." }),
    lastChange: t.String({ description: "Order's last change date." }),
    lastMessage: t.Union([t.String({ description: 'Last sent transactional message.' }), t.Null()]),
    marketingData: t.Object(
      {
        coupon: t.String({ description: "Coupon's code information." }),
        id: t.String({ description: 'Object ID which expected value is `marketingData`.' }),
        marketingTags: t.Array(t.String(), {
          description:
            'Marketing tags information. This field can be used to register campaign data or informative tags regarding promotions.',
        }),
        utmCampaign: t.String({
          description: 'Value of the `utm_campaign` parameter of the URL that led to the request.',
        }),
        utmMedium: t.String({
          description: 'Value of the `utm_medium` parameter of the URL that led to the request.',
        }),
        utmPartner: t.String({ description: 'UTM Source Parameters.' }),
        utmSource: t.String({
          description: 'Value of the `utm_source` parameter of the URL that led to the request.',
        }),
        utmiCampaign: t.String({ description: 'Internal UTM value `utmi_cp`.' }),
        utmiPart: t.String({ description: 'Internal UTM value `utmi_pc`.' }),
        utmipage: t.String({ description: 'Internal UTM value `utmi_p`.' }),
      },
      {
        description:
          'Information about promotions and marketing. For example, coupon tracking information and internal or external UTMs.',
      },
    ),
    marketplace: MarketplaceSchema,
    marketplaceItems: t.Array(t.String(), { description: 'Marketplace details object.' }),
    marketplaceOrderId: t.String({ description: 'Marketplace order ID.' }),
    marketplaceServicesEndpoint: t.String({ description: 'Marketplace services endpoint.' }),
    merchantName: t.String({ description: 'Name of the merchant.' }),
    openTextField: t.Union([
      t.String({
        description:
          'Optional field with order\'s additional information. This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
      }),
      t.Null(),
    ]),
    orderFormId: t.String({
      description: '[Order form](https://developers.vtex.com/docs/guides/orderform-fields) ID. ',
    }),
    orderGroup: t.String({ description: "Order's group ID." }),
    orderId: t.String({ description: 'Order ID is a unique code that identifies an order.' }),
    origin: t.String({ description: 'Order Origin, if `Marketplace` or `Fulfillment`.' }),
    packageAttachment: PackageAttachmentSchema,
    paymentData: PaymentDataSchema,
    ratesAndBenefitsData: RatesAndBenefitsDataSchema,
    roundingError: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Rounding error total amount, if it applies. For example, in orders with a discount over non-integer multiplier items, the rounding price is performed per item, not after the sum of all items. That can cause a difference in the total discount amount, which is informed in this field.',
    }),
    salesChannel: t.String({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
    }),
    sellerOrderId: t.String({
      description:
        'ID of the seller related to the order. It can be a VTEX seller or an external seller.',
    }),
    sellers: t.Array(SellerSchema, {
      description: 'List of all sellers associated with the order.',
    }),
    sequence: t.String({
      description:
        'Sequence is a six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
    }),
    shippingData: ShippingDataSchema,
    status: t.String({
      description:
        'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
    }),
    statusDescription: t.String({
      description:
        '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
      deprecated: true,
    }),
    storePreferencesData: StorePreferencesDataSchema,
    subscriptionData: t.Union([
      t.Object(
        {
          SubscriptionGroupId: t.String({
            description:
              "ID of the subscription's group. If this field returns `null` and the `executionCount` is `0`, the order is the first one with subscriptions.",
          }),
          Subscriptions: t.Union([
            t.Array(
              t.Object({
                ExecutionCount: t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Position of the order in the subscription cycle. The first order will have the value `0`, the second will have the value `1`, and so on.',
                }),
                ItemIndex: t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Each item in the subscriptions' order is identified by an index. The position starts in`0`, followed by `1`, `2`, and so on.",
                }),
                Plan: t.Object(
                  {
                    frequency: t.Object(
                      {
                        interval: t.Integer({
                          maximum: 9007199254740991,
                          description:
                            "Number of the time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the field's value will correspond to days, for `MONTHLY` to months, and so on.",
                        }),
                        periodicity: t.String({
                          description:
                            'Defines the subscriptions recurrence period. The possible values are `DAILY`,`WEEKLY`, `MONTHLY` and `YEARLY`.',
                        }),
                      },
                      { description: "Information about subscriptions' recurrence." },
                    ),
                    type: t.String({ description: 'Type of plan.' }),
                    validity: t.Object(
                      {
                        begin: t.String({
                          description:
                            "Subscriptions' beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
                        }),
                        end: t.String({
                          description:
                            "Subscriptions' ending date with the format `yyyy-mm-ddThh:mm:ss`.",
                        }),
                      },
                      {
                        description:
                          'Information about the period during which the subscription will be valid.',
                      },
                    ),
                  },
                  { description: "Information about the subscription's validility and frequency." },
                ),
                PriceAtSubscriptionDate: t.Number({
                  description:
                    'Price of the order when the customer signed up for subscriptions. Subscriptions created from Admin UI or APIs do not have an original order, so the field returns `0.0`. This field was valid only for Subscriptions v2 and is deprecated in Subscriptions v3.',
                  deprecated: true,
                }),
              }),
              { description: 'List with subscriptions and their details.' },
            ),
            t.Null(),
          ]),
        },
        {
          description:
            'Information about [subscriptions](https://help.vtex.com/tutorial/how-subscriptions-work--frequentlyAskedQuestions_4453).',
        },
      ),
      t.Null(),
    ]),
    taxData: t.Object(
      {
        areTaxesDesignatedByMarketplace: t.Boolean({
          description:
            'If the taxes were designated by the marketplace (`true`), or not (`false`).',
        }),
        taxInfoCollection: t.Array(
          t.Object({
            itemIndex: t.Integer({
              maximum: 9007199254740991,
              description: "Item's indexing number.",
            }),
            priceTags: t.Array(
              t.Object({
                isPercentual: t.Boolean({
                  description: 'If the tax is a percentage (`true`) or note (`false`).',
                }),
                name: t.String({ description: 'Name that identifies the tax.' }),
                rawValue: t.String({ description: 'The amount that corresponds to the tax.' }),
              }),
              { description: 'Price tag information.' },
            ),
            sku: t.String({ description: 'Alphanumeric sequence that identifies an SKU.' }),
          }),
          { description: "Array with taxes' details." },
        ),
      },
      { description: "Order's tax information." },
    ),
    totals: t.Array(TotalSchema, { description: "List with details about orders' totals." }),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Order's total amount.",
    }),
  },
  {
    example: {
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
    title: 'Userorderdetails',
  },
)

export const UserorderslistSchema = t.Object(
  {
    facets: t.Array(t.String(), { description: '' }),
    list: t.Array(List1Schema, { description: "List with user's orders details." }),
    paging: PagingSchema,
    stats: Stats2Schema,
  },
  {
    example: {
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
    title: 'Userorderslist',
    description: 'Order list object.',
  },
)
