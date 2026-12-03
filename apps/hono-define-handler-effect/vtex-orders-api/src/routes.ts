import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddLogRequestSchema = Schema.Struct({
  message: Schema.String,
  source: Schema.String,
}).annotate({ jsonSchemaExamples: [{ message: 'Teste add interactions', source: 'Postman' }] })

export type AddLogRequest = Schema.Schema.Type<typeof AddLogRequestSchema>

export const DimensionSchema = Schema.Struct({
  cubicweight: Schema.Number.annotate({ description: "Item's cubic weight." }),
  height: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's height." }),
  length: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's length." }),
  weight: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's weight." }),
  width: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's width." }),
}).annotate({
  jsonSchemaExamples: [{ cubicweight: 0.7031, height: 15, length: 15, weight: 15, width: 15 }],
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const AdditionalInfoSchema = Schema.Struct({
  brandId: Schema.String.annotate({ description: "Item's brand ID." }),
  brandName: Schema.String.annotate({ description: "Item's brand name." }),
  categoriesIds: Schema.String.annotate({ description: "Item's category ID." }),
  commercialConditionId: Schema.String.annotate({ description: 'Commercial conditions ID.' }),
  dimension: DimensionSchema,
  offeringInfo: Schema.NullOr(Schema.String).annotate({
    description:
      'Information about services related to the item. For example: guarantee or installation.',
  }),
  offeringType: Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
  offeringTypeId: Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
  productClusterId: Schema.String.annotate({
    description: 'All product clusters related to the item.',
  }),
}).annotate({
  description: 'Additional information about the item.',
  jsonSchemaExamples: [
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
})

export type AdditionalInfo = Schema.Schema.Type<typeof AdditionalInfoSchema>

export const AddressSchema = Schema.Struct({
  addressId: Schema.String.annotate({ description: 'Shipping address ID.' }),
  addressType: Schema.String.annotate({
    description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
  }),
  city: Schema.String.annotate({ description: 'City of the shipping address.' }),
  complement: Schema.String.annotate({
    description: 'Complement to the shipping address when it applies.',
  }),
  country: Schema.String.annotate({
    description:
      'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
  }),
  entityId: Schema.NullOr(Schema.String).annotate({ description: 'Shipping address entity ID.' }),
  geoCoordinates: Schema.Array(Schema.String).annotate({
    description: 'Array with two numbers with geocoordinates, first longitude then latitude.',
  }),
  neighborhood: Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
  number: Schema.String.annotate({
    description: 'Number of the building, house or apartment in the shipping address.',
  }),
  postalCode: Schema.String.annotate({ description: 'Postal code of the shipping address.' }),
  receiverName: Schema.String.annotate({
    description: 'Name of the person who is going to receive the order.',
  }),
  reference: Schema.NullOr(Schema.String).annotate({
    description: 'Complement to help locate the shipping address, in case of delivery.',
  }),
  state: Schema.String.annotate({ description: 'State of the shipping address.' }),
  street: Schema.String.annotate({ description: 'Street of the shipping address.' }),
  versionId: Schema.NullOr(Schema.String).annotate({ description: 'Shipping address version ID.' }),
}).annotate({
  description: 'Shipping address details.',
  jsonSchemaExamples: [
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
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const BRLSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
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
    ),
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
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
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
  id: Schema.String.annotate({ description: 'SKU ID of the item removed from the order.' }),
  name: Schema.String.annotate({ description: 'Name of the item removed from the order.' }),
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total amount of items removed from the order.',
  }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Quantity of items removed from the order.',
  }),
  unitMultiplier: Schema.NullOr(Schema.String).annotate({
    description: 'Unit multiplier of the item removed from the order.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { id: '1234568358', name: 'Bay Max L', price: 3290, quantity: 1, unitMultiplier: null },
  ],
})

export type ItemsRemoved = Schema.Schema.Type<typeof ItemsRemovedSchema>

export const ReceiptSchema = Schema.Struct({
  date: Schema.String.annotate({ description: 'Date when the receipt was created.' }),
  orderId: Schema.String.annotate({ description: 'ID of the order.' }),
  receipt: Schema.String.annotate({ description: "Receipt's unique identifier code." }),
}).annotate({
  description: 'Information about the receipt for changed orders.',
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
    description: 'Order change discount value.',
  }),
  incrementValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order change increment value.',
  }),
  itemsAdded: Schema.Array(Schema.String).annotate({
    description: 'List of items added to the order.',
  }),
  itemsRemoved: Schema.Array(ItemsRemovedSchema).annotate({
    description: 'List of items removed from the order.',
  }),
  reason: Schema.String.annotate({
    description:
      'Text explaining why there was a change in the order. This information may be shown to the customer in the UI or transactional emails.',
  }),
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
  changesData: Schema.Array(ChangesDatumSchema).annotate({ description: 'Order change details.' }),
  id: Schema.String.annotate({ description: 'Object ID, the expect value is `changeAttachment`.' }),
}).annotate({
  description: 'Information about changes in the order.',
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
    description: 'If the customer is a legal entity, here goes the corporate document.',
  }),
  corporateName: Schema.NullOr(Schema.String).annotate({
    description: 'If the customer is a legal entity, here goes the corporate name.',
  }),
  corporatePhone: Schema.NullOr(Schema.String).annotate({
    description: "If the customer is a legal entity, here goes the corpany's phone number.",
  }),
  customerClass: Schema.NullOr(Schema.String).annotate({
    description: 'Identification of the class the customer belongs to.',
  }),
  document: Schema.String.annotate({
    description: 'Document identification code informed by the customer.',
  }),
  documentType: Schema.String.annotate({
    description: 'Type of the document informed by the customer.',
  }),
  email: Schema.String.annotate({ description: "Customer's email." }),
  firstName: Schema.String.annotate({ description: "Customer's first name." }),
  id: Schema.String.annotate({
    description: 'Object ID, the expected value is `clientProfileData`.',
  }),
  isCorporate: Schema.Boolean.annotate({
    description: 'The value is `true` when the customer is a legal entity and `false` when not.',
  }),
  lastName: Schema.String.annotate({ description: "Customer's last name." }),
  phone: Schema.String.annotate({ description: "Customers's phone number." }),
  stateInscription: Schema.NullOr(Schema.String).annotate({
    description: 'If the customer is a legal entity, here goes the state inscription.',
  }),
  tradeName: Schema.NullOr(Schema.String).annotate({
    description: 'If the customer is a legal entity, here goes the trade name.',
  }),
  userProfileId: Schema.String.annotate({ description: 'Customer user profile ID.' }),
}).annotate({
  description: "Object with information on the client's profile.",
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

export const CommititemfeedorderstatusRequestSchema = Schema.Struct({
  handles: Schema.Array(Schema.String).annotate({ description: 'List of item handles to commit' }),
}).annotate({
  jsonSchemaExamples: [
    {
      handles: [
        'AQEBSM/bSqonHYtx+UrHdbuJ0i7M9yMbI2jtYwMIPdEc4BenuneaCTC9VEJ3dgAy1XtfQvHBvgwZTO8LvGObIKNqiKXDZiMKY25vK+pblZEqf1pWdLMugu5XoHA5ZAd4IcBcXrBcrlr1GU8uvPEBoVLOsVBP9IAxIZkkeEedIDg3K6GPyEXVuPlTEYb/0OCunEGxWF+AZ1frFdXh7ulORTcuqO5oDlBGbpD+QYzCmF4mUZtQ0VVWh9icM1QBVh6PlJ0D/lfwnJKWpBn3jf8c+DTm7sD7wb1Lcz9uWMLhDtPwvH9vue4MvKU9sCahEQe7K5jWuwwb54szGbFKdfcACsTSQ9WlyBfMdbV83c27k68G3cnaBFExkC1MLHHE9UzpQ6l4s43BT4k95ocgMXffnj/HMUYXn+OCvlvjytY59x1OCRE=',
      ],
    },
  ],
})

export type CommititemfeedorderstatusRequest = Schema.Schema.Type<
  typeof CommititemfeedorderstatusRequestSchema
>

export const ConfirmitemfeedorderstatusRequestSchema = Schema.Struct({
  commitToken: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      commitToken:
        'Marketplace##{"Receipt":"+eXJYhj5rDqHa28+XUcfebDO4pve3TvMpPlW0ivc5STyE/40J6wxooXgBF8LZ9CdhZkFJnMYBVDwPwQtNEoZQrVtErDB2Yq2zs16QqsJuYxSrQtBfl9rMfmkO5orB9oDHSpvwL6DjDzcuJeQBBNxono/m4F6BloJEsk9BmuTmPaRI+7xsrN5Oeg8NPUoNSnsT983JPr1B+Y+TbbFjC1R8ZkvFHGVfti1QbhOwmYWTHPG08YMqla+Qwh7kUONLBXPqporF/CcqJo5YVTSu2uBcCuXkUo+OH9uUTn6hHkUROo=","PublisheId":"C0111A50CEB244E59C95422870127A4F","PublisheId_Item":"C0111A50CEB244E59C95422870127A4F","EventId":"0dc05b6b-48a5-4f03-975a-a69fb6550aaa","LastSendOverwrite":null}',
    },
  ],
})

export type ConfirmitemfeedorderstatusRequest = Schema.Schema.Type<
  typeof ConfirmitemfeedorderstatusRequestSchema
>

export const ConnectorResponsesSchema = Schema.Struct({
  Message: Schema.NullOr(Schema.String).annotate({
    description: "Information about the connector's responses.",
  }),
  ReturnCode: Schema.NullOr(Schema.String).annotate({ description: 'Connector return code.' }),
  Tid: Schema.String.annotate({ description: 'Connector transaction ID.' }),
  authId: Schema.String.annotate({ description: 'Connector authorization ID.' }),
}).annotate({
  jsonSchemaExamples: [{ Message: null, ReturnCode: null, Tid: '101770752', authId: '170852' }],
})

export type ConnectorResponses = Schema.Schema.Type<typeof ConnectorResponsesSchema>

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
    description: 'Quantity of currency decimal digits.',
  }),
  CurrencyDecimalSeparator: Schema.String.annotate({
    description: 'Defines what currency decimal separator will be applied.',
  }),
  CurrencyGroupSeparator: Schema.String.annotate({
    description: 'Defines what currency group separator will be applied.',
  }),
  CurrencyGroupSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Defines how many characters will be grouped.',
  }),
  StartsWithCurrencySymbol: Schema.Boolean.annotate({
    description:
      'Defines if all prices will be initiated with the currency symbol (`true`) or not (`false`).',
  }),
}).annotate({
  description: 'Object with currency format details.',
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
  accountCarrierName: Schema.String.annotate({
    description:
      "Name of the account's [carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE).",
  }),
  courierId: Schema.String.annotate({
    description:
      "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE)'s ID.",
  }),
  courierName: Schema.String.annotate({ description: "Carrier's name." }),
  dockId: Schema.String.annotate({
    description:
      'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj).',
  }),
  kitItemDetails: Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
    description:
      'Information about [kits](https://help.vtex.com/tutorial/what-is-a-kit--5ov5s3eHM4AqAAgqWwoc28), if there are any.',
  }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of items.' }),
  warehouseId: Schema.String.annotate({
    description:
      'ID of the [warehouse](https://help.vtex.com/tutorial/warehouse--6oIxvsVDTtGpO7y6zwhGpb).',
  }),
}).annotate({
  description: 'Information about delivery IDs.',
  jsonSchemaExamples: [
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
})

export type DeliveryId = Schema.Schema.Type<typeof DeliveryIdSchema>

export const EventSchema = Schema.Struct({
  city: Schema.String,
  date: Schema.String,
  description: Schema.String,
  state: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      city: 'Rio de Janeiro',
      date: '2015-06-23',
      description: 'Coletado pela transportadora',
      state: 'RJ',
    },
  ],
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ExportCompletedResponseSchema = Schema.Struct({
  cancelled: Schema.Boolean.annotate({
    description: 'If the export request was cancelled (`true`) or not (`false`).',
  }),
  completedDate: Schema.String.annotate({ description: 'Order export process completed date.' }),
  dateOfRequest: Schema.String.annotate({ description: 'Order export request date.' }),
  email: Schema.String.annotate({ description: 'Order export requester email.' }),
  filter: Schema.String.annotate({ description: 'Order export request filter.' }),
  hostUri: Schema.String.annotate({ description: 'Host URL.' }),
  id: Schema.String.annotate({ description: 'Order export request ID.' }),
  instanceId: Schema.String.annotate({ description: 'Instance ID.' }),
  lasUpdateTime: Schema.String.annotate({ description: 'Order export process update time.' }),
  linkToDownload: Schema.String.annotate({ description: 'Link to order export download.' }),
  publishId: Schema.String.annotate({ description: 'Order export publish ID.' }),
  query: Schema.String.annotate({ description: 'Order export request filter query.' }),
  rowNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order export total rows.',
  }),
  rowsProcessed: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order export total processed rows.',
  }),
  startDate: Schema.String.annotate({ description: 'Order export process start date.' }),
  utcTime: Schema.String.annotate({ description: 'UTC time.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type ExportCompletedResponse = Schema.Schema.Type<typeof ExportCompletedResponseSchema>

export const ExportInProgressResponseSchema = Schema.Struct({
  cancelled: Schema.Boolean.annotate({
    description: 'If the export request was cancelled (`true`) or not (`false`).',
  }),
  completedDate: Schema.String.annotate({ description: 'Order export process completed date.' }),
  dateOfRequest: Schema.String.annotate({ description: 'Order export request date.' }),
  email: Schema.String.annotate({ description: 'Order export requester email.' }),
  filter: Schema.String.annotate({ description: 'Order export request filter.' }),
  hostUri: Schema.String.annotate({ description: 'Host URL.' }),
  id: Schema.String.annotate({ description: 'Order export request ID.' }),
  instanceId: Schema.String.annotate({ description: 'Instance ID.' }),
  lasUpdateTime: Schema.String.annotate({ description: 'Order export process update time.' }),
  linkToDownload: Schema.String.annotate({ description: 'Link to order export download.' }),
  publishId: Schema.String.annotate({ description: 'Order export publish ID.' }),
  query: Schema.String.annotate({ description: 'Order export request filter query.' }),
  rowNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order export total rows.',
  }),
  rowsProcessed: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Order export total processed rows.',
  }),
  startDate: Schema.String.annotate({ description: 'Order export process start date.' }),
  utcTime: Schema.String.annotate({ description: 'UTC time.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type ExportInProgressResponse = Schema.Schema.Type<typeof ExportInProgressResponseSchema>

export const FulfillmentSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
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
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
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
    ),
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
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number.check(Schema.isInt32()),
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number.check(Schema.isInt32()),
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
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
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.NullOr(Schema.String),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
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

export const FeedFilterSchema = Schema.Struct({
  disableSingleFire: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
  }),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is set to `FromOrders`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of order statuses that should be included in the feed. This should only be used in case `type` is set to `FromWorkflow`. The status event will be removed, if it can't deliver a message more than 100 times, 4 days progressively. \r\n\r\n**Status available to filter** \r\n\r\n- order-created \n\r\n- on-order-completed \n\r\n- on-order-completed-ffm \n\r\n- payment-pending \n\r\n- waiting-for-order-authorization \n\r\n- approve-payment \n\r\n- payment-approved \n\r\n- request-cancel \n\r\n- waiting-for-seller-decision \n\r\n- waiting-ffmt-authorization \n\r\n- waiting-for-authorization \n\r\n- waiting-for-manual-authorization \n\r\n- authorize-fulfillment \n\r\n- order-create-error \n\r\n- order-creation-error \n\r\n- window-to-cancel \n\r\n- window-to-change-seller \n\r\n- waiting-for-mkt-authorization \n\r\n- waiting-seller-handling \n\r\n- ready-for-handling \n\r\n- start-handling \n\r\n- handling \n\r\n- invoice-after-cancellation-deny \n\r\n- order-accepted \n\r\n- invoice \n\r\n- invoiced \n\r\n- replaced \n\r\n- cancellation-requested \n\r\n- cancel \n\r\n- canceled",
    }),
  ),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FromWorkflow'))).annotate({
    description:
      'Determines what orders appear in the feed and how they are filtered. There are two possible values:\n\r\n\r-`FromWorkflow`: the feed will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field described below.\n\r\n\r-`FromOrders`: the feed gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field described below.',
  }),
}).annotate({ description: 'Object with type and status that will filter feed orders.' })

export type FeedFilter = Schema.Schema.Type<typeof FeedFilterSchema>

export const QueueSchema = Schema.Struct({
  MessageRetentionPeriodInSeconds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Maximum life span of an order update in the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
    jsonSchemaExamples: [3456000],
  }),
  visibilityTimeoutInSeconds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Period of time for which an item becomes invisible after it has been [retrieved](https://developers.vtex.com/vtex-rest-api/reference/feed-v3#getfeedorderstatus1). Measured in seconds.',
    jsonSchemaExamples: [250],
  }),
}).annotate({ description: 'Object with information about timeout and message retention.' })

export type Queue = Schema.Schema.Type<typeof QueueSchema>

export const FeedConfigurationRequestSchema = Schema.Struct({
  filter: FeedFilterSchema,
  queue: QueueSchema,
})

export type FeedConfigurationRequest = Schema.Schema.Type<typeof FeedConfigurationRequestSchema>

export const FromSchema = Schema.Struct({
  aliasMaskType: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Conversation tracker mask type.',
    jsonSchemaExamples: [0],
  }),
  conversationRelatedTo: Schema.String.annotate({
    description: 'Related order ID.',
    jsonSchemaExamples: ['1305371685465-01'],
  }),
  conversationSubject: Schema.String.annotate({
    description: 'Conversation subject.',
    jsonSchemaExamples: ['oms'],
  }),
  email: Schema.String.annotate({
    description: "Sender's email.",
    jsonSchemaExamples: ['noreply@store.com.br'],
  }),
  emailAlias: Schema.String.annotate({
    description: 'Sender transactional tracker email.',
    jsonSchemaExamples: ['64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br'],
  }),
  name: Schema.String.annotate({ description: "Sender's name.", jsonSchemaExamples: ['no reply'] }),
  role: Schema.NullOr(Schema.String).annotate({
    description: 'If it is a client or null, for transactional emails.',
    jsonSchemaExamples: ['null'],
  }),
}).annotate({
  description: 'Conversation sender.',
  jsonSchemaExamples: [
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
})

export type From = Schema.Schema.Type<typeof FromSchema>

export const ToSchema = Schema.Struct({
  aliasMaskType: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Conversation tracker mask type.',
    jsonSchemaExamples: [0],
  }),
  conversationRelatedTo: Schema.String.annotate({
    description: 'Related order ID.',
    jsonSchemaExamples: ['1305371685465-01'],
  }),
  conversationSubject: Schema.String.annotate({
    description: 'Conversation subject.',
    jsonSchemaExamples: ['oms'],
  }),
  email: Schema.String.annotate({
    description: "Receiver's email.",
    jsonSchemaExamples: ['customer.name@email.com'],
  }),
  emailAlias: Schema.String.annotate({
    description: 'Sender transactional tracker email.',
    jsonSchemaExamples: ['64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br'],
  }),
  name: Schema.String.annotate({
    description: "Receiver's name.",
    jsonSchemaExamples: ['Mary John'],
  }),
  role: Schema.String.annotate({
    description: 'If it is a customer or null, for transactional emails.',
    jsonSchemaExamples: ['Customer'],
  }),
}).annotate({
  description: 'Conversation receiver.',
  jsonSchemaExamples: [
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
})

export type To = Schema.Schema.Type<typeof ToSchema>

export const GetConversationSchema = Schema.Struct({
  attachmentNames: Schema.Array(
    Schema.String.annotate({
      description: 'Name of the attachment.',
      jsonSchemaExamples: ['attachments439505'],
    }),
  ).annotate({ description: "List with attachments' names, if there are any." }),
  body: Schema.String.annotate({
    description: 'Conversation content body.',
    jsonSchemaExamples: [
      '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml" style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important;"> <head> <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <meta name="viewport" content="width=device-width, initial-scale=1.0"/> <title>recorrenciaqa</title> <!--[if gte mso 9]> <xml> <o:OfficeDocumentSettings> <o:AllowPNG/> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> <![endif]--> <style> a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; } </style> <style> @media (max-width: 600px) { img { max-width: 100% !important; height: auto !important; } } </style> <style> @media screen and (min-width: 30em) { .ph4-ns { padding-left: 2rem !important; padding-right: 2rem !important; } .mv4-ns { margin-top: 2rem !important; margin-bottom: 2rem !important; } } </style> </head> <body style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table width="100%" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; margin: 0; padding: 0; background: #f1f1f1; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; width: 100%; height: 100%; line-height: 100% !important;"> <tr style="box-sizing: border-box !important;"> <td align="left" valign="top" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table class="mv4-ns" width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; max-width: 40rem; width: 100%; background-color: #fff; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" bgcolor="#fff"> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; border-bottom-style: solid; border-bottom-width: 1px; border-color: #eee; width: 100%; padding-bottom: 2rem; text-align: center !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="center"> <div style="box-sizing: border-box; width: 8rem; margin-bottom: 1rem; margin-top: 2rem; margin-right: auto; margin-left: auto !important;"> <a href="http://.com.br" style="box-sizing: border-box !important;"> <img alt="" border="0" width="auto" src="http://licensemanager.vtex.com.br/api/site/pub/accounts/9ddcfba5-3855-49ec-b61e-b2847b9314cc/logos/show" style="vertical-align: top; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100%; border: none; max-height: 80px !important;"> </img></a> </div> <h1 style="margin: 0; font-size: 50px; line-height: 58px; box-sizing: border-box !important;">Seu pagamento foi aprovado.</h1> <div style="box-sizing: border-box; color: #777; margin-top: .5rem !important;"> Referente ao Pedido <span style="font-weight: 700 !important;">#1305371685465-01</span> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <div style="box-sizing: border-box; margin-top: 2rem !important;"> <p style="box-sizing: border-box !important;">    Olá, jose.     Estamos providenciando a emissão da Nota Fiscal do seu pedido e o envio do seu produto.  </p> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100%; padding-bottom: 2rem; padding-top: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <h3 style="font-size: 20px; line-height: 36px; text-transform: uppercase; letter-spacing: 1.2pt; font-weight: 300; margin-top: 16px; box-sizing: border-box; margin: 0 !important;">Pagamento</h3>    <div style="box-sizing: border-box; line-height: 1.5; font-size: 1.25rem !important;"> Visa  final 1111  <br/>R$ 3,99  à vista  </div>     </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; border-top-style: solid; border-top-width: 1px; border-color: #eee; padding-top: 1rem; padding-bottom: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <p style="box-sizing: border-box !important;"> Atenciosamente,<br/>Equipe recorrenciaqa </p> </td> </tr> </table> </td> </tr> </table> </body> </html>',
    ],
  }),
  date: Schema.String.annotate({
    description: 'Conversation date.',
    jsonSchemaExamples: ['2023-01-23T09:23:31.0000000+00:00'],
  }),
  firstWords: Schema.String.annotate({
    description: 'First words of Conversation content.',
    jsonSchemaExamples: ['Your payment has been aproved and we are waiting for...'],
  }),
  from: FromSchema,
  hasAttachment: Schema.Boolean.annotate({
    description:
      'When set as `true`, it means there are attachments, when set as `false`, there are not.',
    jsonSchemaExamples: [false],
  }),
  id: Schema.String.annotate({
    description: 'Conversation ID.',
    jsonSchemaExamples: ['2023-01-23t09-23-08_619a80a05aa34efb982b309c7a1910e3'],
  }),
  subject: Schema.String.annotate({
    description: 'Conversation content subject.',
    jsonSchemaExamples: ['Your payment has been aproved.'],
  }),
  to: Schema.Array(ToSchema).annotate({ description: 'Conversation receiver.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetConversation = Schema.Schema.Type<typeof GetConversationSchema>

export const ItemAttachmentSchema = Schema.Struct({
  content: Schema.Struct({}).annotate({ description: "Attachment's custom field for content." }),
  name: Schema.NullOr(Schema.String).annotate({ description: "Attachment's name." }),
}).annotate({
  description: 'Information about attachments, if it applies.',
  jsonSchemaExamples: [{ content: {}, name: null }],
})

export type ItemAttachment = Schema.Schema.Type<typeof ItemAttachmentSchema>

export const ItemSchema = Schema.Struct({
  additionalInfo: AdditionalInfoSchema,
  assemblies: Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
    description: "Retrieves information about orders item's customizations.",
  }),
  attachmentOfferings: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        name: Schema.NullOr(Schema.String).annotate({ description: 'Name of the attachment.' }),
        required: Schema.NullOr(Schema.Boolean).annotate({
          description: 'If the attachment is required (`true`) or not (`false`).',
        }),
        schema: Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Schema of the content declared in the field `attachmentOfferings`.',
        }),
      }),
    ),
  ).annotate({ description: 'List of attachments details.' }),
  attachments: Schema.Array(Schema.String).annotate({
    description: 'Array containing information on attachments.',
  }),
  bundleItems: Schema.Array(Schema.String).annotate({
    description:
      "Information on services sold along with the item's SKU. For example, a gift package.",
  }),
  callCenterOperator: Schema.NullOr(Schema.String).annotate({
    description: 'Call center operator responsible for the order.',
  }),
  commission: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Commission value registered for the seller.',
  }),
  components: Schema.Array(Schema.String).annotate({ description: "Item's components." }),
  costPrice: Schema.Number.check(Schema.isInt()).annotate({ description: "Item's cost price." }),
  detailUrl: Schema.String.annotate({ description: 'URL slug of the item.' }),
  ean: Schema.NullOr(Schema.String).annotate({ description: 'EAN of the SKU.' }),
  freightCommission: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Value of the freight commission.',
  }),
  id: Schema.String.annotate({
    description: "Item's SKU ID, which is a unique numerical identifier.",
  }),
  imageUrl: Schema.String.annotate({ description: "Item's SKU image URL." }),
  isGift: Schema.Boolean.annotate({
    description:
      'This field is `true` when the item is a gift in order context and `false` when it is not.',
  }),
  itemAttachment: ItemAttachmentSchema,
  listPrice: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's list price." }),
  lockId: Schema.String.annotate({ description: 'Reservation ID.' }),
  manualPrice: Schema.NullOr(Schema.String).annotate({ description: "Item's manual price." }),
  measurementUnit: Schema.String.annotate({ description: "Item's measurement unit." }),
  name: Schema.String.annotate({ description: "Item's name." }),
  offerings: Schema.Array(
    Schema.String.annotate({
      description:
        'Name of the service related to the item. For example, guarantee or installation.',
    }),
  ).annotate({
    description:
      "Item's offerings, which are services related to the item. For example, guarantee or installation.",
  }),
  params: Schema.Array(Schema.String).annotate({ description: 'Information about params.' }),
  parentAssemblyBinding: Schema.NullOr(Schema.String).annotate({
    description: 'Parent assembly binding.',
  }),
  parentItemIndex: Schema.NullOr(Schema.String).annotate({ description: 'Parent item index.' }),
  preSaleDate: Schema.NullOr(Schema.String).annotate({ description: "Item's pre sale date." }),
  price: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's price." }),
  priceDefinitions: Schema.Struct({
    calculatedSellingPrice: Schema.Number.check(Schema.isInt()).annotate({
      description: "Item's calculated unitary selling price in cents.",
    }),
    sellingPrices: Schema.Array(
      Schema.Struct({
        quantity: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Quantity of items.',
        }),
        value: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total value of items in cents.',
        }),
      }),
    ).annotate({ description: "Details on item's selling price." }),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: "Total value of all item's units in cents.",
    }),
  }).annotate({ description: "Item's price information." }),
  priceTags: Schema.Array(Schema.String).annotate({
    description: "List of objects with item's price modifiers.",
  }),
  priceValidUntil: Schema.NullOr(Schema.String).annotate({
    description: 'Date until when the price is going to be valid if there is a promotion.',
  }),
  productId: Schema.String.annotate({ description: 'ID of the Product associated with the item.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of items.' }),
  refId: Schema.String.annotate({
    description: 'Product referencial code associated with the item.',
  }),
  rewardValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Item's reward value.",
  }),
  seller: Schema.String.annotate({ description: 'Seller related to the order.' }),
  sellerSku: Schema.String.annotate({ description: 'SKU ID from the seller perspective.' }),
  sellingPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Item's selling price.",
  }),
  serialNumbers: Schema.NullOr(Schema.String).annotate({
    description:
      'This field identifies the order in the `handling` status in the workflow, and it was used for VTEX internal control.',
    jsonSchemaDeprecated: true,
  }),
  shippingPrice: Schema.NullOr(Schema.String).annotate({ description: "Item's shipping price." }),
  tax: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's tax." }),
  taxCode: Schema.NullOr(Schema.String).annotate({ description: " Item's tax code." }),
  uniqueId: Schema.String.annotate({
    description: 'Unique ID is an alphanumeric sequence that identifies an SKU in a given order.',
  }),
  unitMultiplier: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Item's unit multiplier.",
  }),
}).annotate({
  jsonSchemaExamples: [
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
  ],
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const MarketplaceSchema = Schema.Struct({
  baseURL: Schema.String.annotate({ description: 'Marketplace base URL.' }),
  isCertified: Schema.NullOr(Schema.String).annotate({
    description: 'If is a certified marketplace.',
  }),
  name: Schema.String.annotate({ description: 'Name of the marketplace.' }),
}).annotate({
  description: 'Details about the marketplace related to the order.',
  jsonSchemaExamples: [
    {
      baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
      isCertified: null,
      name: 'luxstore',
    },
  ],
})

export type Marketplace = Schema.Schema.Type<typeof MarketplaceSchema>

export const PackageAttachmentSchema = Schema.Struct({
  packages: Schema.Array(Schema.String).annotate({ description: 'Packages details.' }),
}).annotate({
  description: 'Package object populated after order invoiced.',
  jsonSchemaExamples: [{ packages: [] }],
})

export type PackageAttachment = Schema.Schema.Type<typeof PackageAttachmentSchema>

export const PaymentSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: "Payment's account ID." }),
  bankIssuedInvoiceBarCodeNumber: Schema.String.annotate({
    description: 'Number of the bank issued invoice bar code.',
  }),
  bankIssuedInvoiceBarCodeType: Schema.String.annotate({
    description: 'Type of the bank issued invoice bar code.',
  }),
  bankIssuedInvoiceIdentificationNumber: Schema.String.annotate({
    description: 'Numeric sequence that identifies the bank issued invoice.',
  }),
  bankIssuedInvoiceIdentificationNumberFormatted: Schema.String.annotate({
    description: 'Bank issued invoice ID formatted.',
  }),
  billingAddress: Schema.Struct({}).annotate({ description: 'Billing address information.' }),
  cardHolder: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the person who owns the card.',
  }),
  cardNumber: Schema.NullOr(Schema.String).annotate({
    description: 'Numeric sequence of the card used in the transaction.',
  }),
  connectorResponses: Schema.Struct({
    Message: Schema.String.annotate({
      description: "Provider's operation/error message to be logged.",
    }),
    ReturnCode: Schema.String.annotate({
      description: "Provider's operation/error code to be logged.",
    }),
    Tid: Schema.String.annotate({
      description: "Provider's unique identifier for the transaction.",
    }),
    authId: Schema.String.annotate({ description: "Connector's authorization ID." }),
  }).annotate({ description: 'Information about the connector responses.' }),
  cvv2: Schema.NullOr(Schema.String).annotate({
    description:
      'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
  }),
  dueDate: Schema.String.annotate({
    description: 'Payment due date, with the format `yyyy-mm-dd`.',
  }),
  expireMonth: Schema.NullOr(Schema.String).annotate({
    description: 'Expire month of the card used in the transaction (2-digits).',
  }),
  expireYear: Schema.NullOr(Schema.String).annotate({
    description: 'Expire year of the card used in the transaction (4-digits).',
  }),
  firstDigits: Schema.NullOr(Schema.String).annotate({
    description: 'Fist digits of the card used in the transaction.',
  }),
  giftCardAsDiscount: Schema.Boolean.annotate({
    description:
      'When this field is set as `true`, the Gift Card is a discount over the price, and when set as `false`, it is not a discount.',
  }),
  giftCardCaption: Schema.NullOr(Schema.String).annotate({ description: "Gift Card's caption." }),
  giftCardId: Schema.NullOr(Schema.String).annotate({ description: "Gift Card's ID." }),
  giftCardName: Schema.NullOr(Schema.String).annotate({ description: "Gift Card's name." }),
  giftCardProvider: Schema.String.annotate({ description: "Gift Card provider's ID." }),
  group: Schema.String.annotate({
    description: 'Name of the collection the Gift Card belongs to.',
  }),
  id: Schema.String.annotate({
    description: 'VTEX payment ID that can be used as unique identifier.',
  }),
  installments: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of payment installments.',
  }),
  koinUrl: Schema.String.annotate({ description: "Payment's account ID." }),
  lastDigits: Schema.NullOr(Schema.String).annotate({
    description: 'Last digits of the card used in the transaction.',
  }),
  parentAccountId: Schema.String.annotate({
    description: 'This field retrieves the main account if the payment was made in a subaccount.',
  }),
  paymentSystem: Schema.String.annotate({ description: "Payment system's ID." }),
  paymentSystemName: Schema.String.annotate({ description: "Payment system's name." }),
  redemptionCode: Schema.NullOr(Schema.String).annotate({
    description: 'Code for the customer to use the Gift Card.',
  }),
  referenceValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Payment's reference value in cents.",
  }),
  tid: Schema.NullOr(Schema.String).annotate({
    description: "Provider's unique identifier for the transaction.",
  }),
  url: Schema.String.annotate({ description: "Payment's URL." }),
  value: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Payment's final amount in cents.",
  }),
}).annotate({
  description: 'Payment details.',
  jsonSchemaExamples: [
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
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const TransactionSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({
    description:
      'When this field is set as `true`, the payment is active, and when it is `false`, the payment is inactive.',
  }),
  merchantName: Schema.String.annotate({
    description: 'Name of the merchant that will receive the payment.',
  }),
  payments: Schema.Array(PaymentSchema).annotate({
    description: 'Detailed information about payment.',
  }),
  transactionId: Schema.String.annotate({ description: 'ID of the transaction.' }),
}).annotate({
  description: 'Financial transaction details.',
  jsonSchemaExamples: [
    {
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
  ],
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const PaymentDataSchema = Schema.Struct({
  giftCards: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Array with information about Gift Cards.',
    }),
  ),
  transactions: Schema.Array(TransactionSchema).annotate({
    description: 'Information about financial transactions.',
  }),
}).annotate({
  description: 'Object with information about the payment.',
  jsonSchemaExamples: [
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
  ],
})

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const RatesAndBenefitsDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the rate or benefit.' }),
  rateAndBenefitsIdentifiers: Schema.Array(Schema.String).annotate({
    description: "Information about order's promotions and taxes identifiers.",
  }),
}).annotate({
  description: 'Information on promotions and taxes that apply to the order.',
  jsonSchemaExamples: [{ id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] }],
})

export type RatesAndBenefitsData = Schema.Schema.Type<typeof RatesAndBenefitsDataSchema>

export const SellerSchema = Schema.Struct({
  fulfillmentEndpoint: Schema.String.annotate({
    description: "URL of the endpoint for fulfillment of seller's orders.",
  }),
  id: Schema.String.annotate({ description: 'Seller ID that identifies the seller.' }),
  logo: Schema.String.annotate({ description: "URL of the seller's logo." }),
  name: Schema.String.annotate({ description: "Seller's name." }),
}).annotate({
  description: 'Information about the seller associated with the order.',
  jsonSchemaExamples: [
    {
      fulfillmentEndpoint: 'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
      id: '1',
      logo: 'https://sellersLogo/images.png',
      name: 'Loja do Suporte',
    },
  ],
})

export type Seller = Schema.Schema.Type<typeof SellerSchema>

export const PickupStoreInfoSchema = Schema.Struct({
  additionalInfo: Schema.NullOr(Schema.String).annotate({
    description: 'Additional information about the pickup point.',
  }),
  address: Schema.NullOr(Schema.String).annotate({ description: "Pickup point's address." }),
  dockId: Schema.NullOr(Schema.String).annotate({
    description:
      'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj) related to the delivery or the pickup point.',
  }),
  friendlyName: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the pickup point displayed at checkout.',
  }),
  isPickupStore: Schema.Boolean.annotate({
    description:
      'If this field is set `true`, it means the type of shipping is pickup, and if set as `false`, it is not.',
  }),
}).annotate({
  description:
    'Detailed information about a [pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R).',
  jsonSchemaExamples: [
    { additionalInfo: null, address: null, dockId: null, friendlyName: null, isPickupStore: false },
  ],
})

export type PickupStoreInfo = Schema.Schema.Type<typeof PickupStoreInfoSchema>

export const SlaSchema = Schema.Struct({
  deliveryChannel: Schema.String.annotate({
    description: 'If the delivery channel is `delivery` or `pickup-in-point`.',
  }),
  deliveryWindow: Schema.NullOr(Schema.String).annotate({
    description:
      '[Scheduled delivery window](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) information, if it applies to the item.',
  }),
  id: Schema.String.annotate({
    description:
      'ID of the shipping method used in the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140).',
  }),
  lockTTL: Schema.String.annotate({
    description:
      'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time of the SLA.',
  }),
  name: Schema.String.annotate({ description: 'Name of the shipping policy.' }),
  pickupDistance: Schema.Number.annotate({
    description:
      "Distance in kilometers between the pickup point and the customer's address. The distance is measured as a straight line.",
  }),
  pickupPointId: Schema.String.annotate({
    description:
      '[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) ID related to the SLA.',
  }),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: Schema.NullOr(Schema.String).annotate({
    description:
      'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
  }),
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
  }),
  shippingEstimate: Schema.String.annotate({
    description:
      'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
  }),
  transitTime: Schema.String.annotate({
    description:
      'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Sla = Schema.Schema.Type<typeof SlaSchema>

export const LogisticsInfoSchema = Schema.Struct({
  addressId: Schema.String.annotate({ description: 'Address ID.' }),
  deliveryChannel: Schema.String.annotate({
    description: 'If the delivery channel is `delivery` or `pickup-in-point`.',
  }),
  deliveryChannels: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          "Delivery channel's shipping type, which can be `delivery` or `pickup-in-point`.",
      }),
      stockBalance: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Stock check for an SKU availability.',
      }),
    }),
  ).annotate({ description: 'List of delivery channels associated with the trade policy.' }),
  deliveryCompany: Schema.String.annotate({
    description:
      "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE) company's name.",
  }),
  deliveryIds: Schema.Array(DeliveryIdSchema).annotate({
    description: 'Information about delivery IDs.',
  }),
  deliveryWindow: Schema.NullOr(Schema.String).annotate({
    description:
      '[Scheduled delivery](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) window information, if it applies to the item.',
  }),
  entityId: Schema.String.annotate({ description: 'Shipping address entity ID.' }),
  itemIndex: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Index of the item starting from 0.',
  }),
  listPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: "SKU's optional price for a specific trade policy.",
  }),
  lockTTL: Schema.String.annotate({
    description:
      'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time.',
  }),
  pickupPointId: Schema.String.annotate({
    description:
      "[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R)'s ID.",
  }),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: Schema.NullOr(Schema.String).annotate({
    description:
      'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
  }),
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
  }),
  selectedSla: Schema.String.annotate({ description: 'Selected shipping option.' }),
  sellingPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Item's selling price.",
  }),
  shippingEstimate: Schema.String.annotate({
    description:
      'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
  }),
  shippingEstimateDate: Schema.String.annotate({
    description: 'Shipping estimate date. It is defined only after the confirmation of the order.',
  }),
  shipsTo: Schema.Array(Schema.String).annotate({
    description:
      'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
  }),
  slas: Schema.Array(SlaSchema).annotate({
    description:
      'Information on Service Level Agreement (SLA), corresponding to [shipping policies](https://help.vtex.com/tutorial/shipping-policy--tutorials_140).',
  }),
  transitTime: Schema.String.annotate({
    description:
      'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
  }),
  versionId: Schema.NullOr(Schema.String).annotate({ description: 'Shipping address version ID.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type LogisticsInfo = Schema.Schema.Type<typeof LogisticsInfoSchema>

export const SelectedAddressSchema = Schema.Struct({
  addressId: Schema.String.annotate({ description: 'Selected address ID.' }),
  addressType: Schema.String.annotate({
    description:
      "Selected adress's shipping type, which can be `pickup`, `residential`, `invoice`, `search`, `inStore`, `commercial` or `giftRegistry`.",
  }),
  city: Schema.String.annotate({ description: 'City of the selected address.' }),
  complement: Schema.String.annotate({
    description: 'Complement to the selected address if it applies.',
  }),
  country: Schema.String.annotate({
    description:
      'Three letters ISO code of the country of the selected address (ISO 3166 ALPHA-3).',
  }),
  entityId: Schema.NullOr(Schema.String).annotate({
    description: 'Shipping address entity ID  of the selected address.',
  }),
  geoCoordinates: Schema.Array(Schema.String).annotate({
    description:
      "Array with two numbers with the selected address's geocoordinates, first longitude then latitude.",
  }),
  neighborhood: Schema.String.annotate({ description: 'Neighborhood of the selected address.' }),
  number: Schema.String.annotate({
    description: 'Number of the building, house or apartment of the selected address.',
  }),
  postalCode: Schema.String.annotate({ description: 'Postal code of the selected address.' }),
  receiverName: Schema.String.annotate({
    description: 'Name of the person who is going to receive the order in the selected address.',
  }),
  reference: Schema.NullOr(Schema.String).annotate({
    description: 'Complement to help locate the selected address.',
  }),
  state: Schema.String.annotate({ description: 'State of the selected address.' }),
  street: Schema.String.annotate({ description: 'Street of the selected address.' }),
  versionId: Schema.NullOr(Schema.String).annotate({
    description: 'Shipping address version ID of the selected address.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SelectedAddress = Schema.Schema.Type<typeof SelectedAddressSchema>

export const ShippingDataSchema = Schema.Struct({
  address: AddressSchema,
  id: Schema.String.annotate({ description: 'Object ID, the expected value is `shippingData`.' }),
  logisticsInfo: Schema.Array(LogisticsInfoSchema).annotate({
    description: "Array of objects containing item's logistics information.",
  }),
  selectedAddresses: Schema.Array(SelectedAddressSchema).annotate({
    description: 'Information about selected adresses.',
  }),
  trackingHints: Schema.NullOr(Schema.String),
}).annotate({
  description: 'Object containing shipping data.',
  jsonSchemaExamples: [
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
})

export type ShippingData = Schema.Schema.Type<typeof ShippingDataSchema>

export const StorePreferencesDataSchema = Schema.Struct({
  countryCode: Schema.String.annotate({
    description: 'Three letters ISO code of the country (ISO 3166 ALPHA-3).',
  }),
  currencyCode: Schema.String.annotate({
    description: 'Currency code in ISO 4217. For example, `BRL`.',
  }),
  currencyFormatInfo: CurrencyFormatInfoSchema,
  currencyLocale: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Currency Locale Code in LCID in decimal.',
  }),
  currencySymbol: Schema.String.annotate({ description: 'Currency symbol.' }),
  timeZone: Schema.String.annotate({ description: 'Time zone from where the order was made.' }),
}).annotate({
  description:
    "Object with data from the store's configuration - stored in VTEX's License Manager.",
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

export const TotalSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'Code that identifies if the information is about `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
  }),
  name: Schema.String.annotate({
    description: 'Name of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
  }),
  value: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total amount of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
  }),
}).annotate({ jsonSchemaExamples: [{ id: 'Items', name: 'Total dos Itens', value: 3290 }] })

export type Total = Schema.Schema.Type<typeof TotalSchema>

export const GetOrderSchema = Schema.Struct({
  affiliateId: Schema.String,
  allowCancellation: Schema.Boolean,
  allowEdition: Schema.Boolean,
  approvedBy: Schema.NullOr(Schema.String),
  authorizedDate: Schema.String,
  callCenterOperatorData: Schema.NullOr(Schema.String),
  cancelReason: Schema.NullOr(Schema.String).annotate({
    description: 'Explanation for cancellation',
  }),
  cancelledBy: Schema.NullOr(Schema.String).annotate({
    description: 'User that canceled the order.',
  }),
  changesAttachment: ChangesAttachmentSchema,
  clientProfileData: ClientProfileDataSchema,
  commercialConditionData: Schema.NullOr(Schema.String),
  creationDate: Schema.String,
  customData: Schema.NullOr(Schema.String),
  emailTracked: Schema.String,
  followUpEmail: Schema.String,
  giftRegistryData: Schema.NullOr(Schema.String),
  hostname: Schema.String,
  invoiceData: Schema.NullOr(Schema.Struct({})).annotate({
    description: "Information pertinent to the order's invoice.",
  }),
  invoicedDate: Schema.NullOr(Schema.String),
  isCheckedIn: Schema.Boolean,
  isCompleted: Schema.Boolean,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  lastChange: Schema.String,
  lastMessage: Schema.NullOr(Schema.String),
  marketingData: Schema.NullOr(Schema.String),
  marketplace: MarketplaceSchema,
  marketplaceItems: Schema.Array(Schema.String).annotate({ description: '' }),
  marketplaceOrderId: Schema.String,
  marketplaceServicesEndpoint: Schema.String,
  merchantName: Schema.NullOr(Schema.String),
  openTextField: Schema.NullOr(Schema.String).annotate({
    description:
      'This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
  }),
  orderFormId: Schema.String,
  orderGroup: Schema.NullOr(Schema.String),
  orderId: Schema.String,
  origin: Schema.String,
  packageAttachment: PackageAttachmentSchema,
  paymentData: PaymentDataSchema,
  ratesAndBenefitsData: RatesAndBenefitsDataSchema,
  roundingError: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.String,
  sellerOrderId: Schema.String,
  sellers: Schema.Array(SellerSchema).annotate({ description: '' }),
  sequence: Schema.String,
  shippingData: ShippingDataSchema,
  status: Schema.String,
  statusDescription: Schema.String.annotate({
    description:
      '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
    jsonSchemaDeprecated: true,
  }),
  storePreferencesData: StorePreferencesDataSchema,
  totals: Schema.Array(TotalSchema).annotate({ description: '' }),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetOrder = Schema.Schema.Type<typeof GetOrderSchema>

export const Payment1Schema = Schema.Struct({
  cardHolder: Schema.NullOr(Schema.String).annotate({ description: 'Payment card holder.' }),
  cardNumber: Schema.NullOr(Schema.String).annotate({ description: 'Payment card number.' }),
  connectorResponses: ConnectorResponsesSchema,
  cvv2: Schema.NullOr(Schema.String).annotate({
    description:
      'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
  }),
  dueDate: Schema.NullOr(Schema.String).annotate({ description: 'Payment due date.' }),
  expireMonth: Schema.NullOr(Schema.String).annotate({ description: 'Payment card expire month.' }),
  expireYear: Schema.NullOr(Schema.String).annotate({ description: 'Payment card expire year.' }),
  firstDigits: Schema.String.annotate({ description: 'Payment card first digits.' }),
  giftCardCaption: Schema.NullOr(Schema.String).annotate({ description: 'Gift Card caption.' }),
  giftCardId: Schema.NullOr(Schema.String).annotate({ description: 'Gift Card ID.' }),
  giftCardName: Schema.NullOr(Schema.String).annotate({ description: 'Gift Card name.' }),
  group: Schema.String.annotate({
    description:
      'It represents the payment method. For each method, it can have the following values: \n\r\n- **Credit card:** `creditCard` \r\n\r\n- **Debid card:** `debitCard`\r\n\r\n- **Bank invoice:** `bankInvoice`\r\n\r\n- **Promissory:** `promissory` \r\n\r\n- **Gift card:** `giftCard` \n\r\n- **Pix:** `instantPayment`',
  }),
  id: Schema.String.annotate({ description: 'Payment ID.' }),
  installments: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Payment Installments quantity.',
  }),
  lastDigits: Schema.String.annotate({ description: 'Payment card last digits.' }),
  paymentSystem: Schema.String.annotate({ description: 'Payment system ID.' }),
  paymentSystemName: Schema.String.annotate({ description: 'Payment system name.' }),
  redemptionCode: Schema.NullOr(Schema.String).annotate({
    description: 'Code for the customer to use the Gift Card.',
  }),
  referenceValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Payment reference Value.',
  }),
  tid: Schema.String.annotate({ description: 'Payment transaction ID.' }),
  url: Schema.NullOr(Schema.String).annotate({ description: 'Payment URL.' }),
  value: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Payment value.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Payment1 = Schema.Schema.Type<typeof Payment1Schema>

export const GetPaymenttransactionSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({
    description: 'If it is an active transaction (`true`) or not (`false`).',
  }),
  merchantName: Schema.String.annotate({ description: "Transaction merchant's name." }),
  payments: Schema.Array(Payment1Schema).annotate({ description: "Payments' details object." }),
  status: Schema.String.annotate({ description: 'Transaction status.' }),
  transactionId: Schema.String.annotate({ description: 'Transaction ID.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetPaymenttransaction = Schema.Schema.Type<typeof GetPaymenttransactionSchema>

export const GetfeedorderstatusSchema = Schema.Struct({
  currentChange: Schema.String,
  domain: Schema.String,
  eventId: Schema.String,
  handle: Schema.String,
  lastChange: Schema.String,
  lastState: Schema.String,
  orderId: Schema.String,
  state: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type Getfeedorderstatus = Schema.Schema.Type<typeof GetfeedorderstatusSchema>

export const HeadersSchema = Schema.Struct({ key: Schema.String }).annotate({
  jsonSchemaExamples: [{ key: 'value' }],
})

export type Headers = Schema.Schema.Type<typeof HeadersSchema>

export const HookSchema = Schema.Struct({ headers: HeadersSchema, url: Schema.String }).annotate({
  jsonSchemaExamples: [{ headers: { key: 'value' }, url: 'https://endpoint.example/path' }],
})

export type Hook = Schema.Schema.Type<typeof HookSchema>

export const Origin2Schema = Schema.Struct({ Account: Schema.String, Key: Schema.String }).annotate(
  { jsonSchemaExamples: [{ Account: 'automacaoqa', Key: 'vtexappkey-appvtex' }] },
)

export type Origin2 = Schema.Schema.Type<typeof Origin2Schema>

export const HookConfigurationSchema = Schema.Struct({
  CurrentChange: Schema.String,
  Domain: Schema.String,
  LastChange: Schema.String,
  LastState: Schema.String,
  OrderId: Schema.String,
  Origin: Origin2Schema,
  State: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type HookConfiguration = Schema.Schema.Type<typeof HookConfigurationSchema>

export const HookFilterSchema = Schema.Struct({
  disableSingleFire: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sets a limit to how many times a specific order shows on the hook, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the hook only once. Send this field if you want to filter `FromOrders`.',
  }),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONata query expression that defines what conditions must be met for an order to be included in the hook. This should only be used in case `type` is `FromOrders`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of order statuses that should be included in the hook. This should only be used in case `type` is `FromWorkflow`.',
    }),
  ),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FromWorkflow'))).annotate({
    description:
      'Determines what orders appear in the hook and how they are filtered. As shown in the examples above, there are two ways:\r\n\r\n - `FromWorkflow`: the hook will receive order updates only when there is a change or update in the [order status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196). You must send at least one value for the `status` field to determine by which status the orders will be filtered.\r\n\r\n - `FromOrders`: the hook will receive order updates when there is a change in the order. In this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field. You must send the request with values for the `expression` and `disableSingleFire` fields.',
  }),
})

export type HookFilter = Schema.Schema.Type<typeof HookFilterSchema>

export const HookConfigurationRequestSchema = Schema.Struct({
  filter: HookFilterSchema,
  hook: HookSchema,
}).annotate({
  jsonSchemaExamples: [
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
})

export type HookConfigurationRequest = Schema.Schema.Type<typeof HookConfigurationRequestSchema>

export const Item1Schema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('335'))).annotate({
    description: 'You can use this field for additional information about the SKU being invoiced.',
  }),
  id: Schema.String.annotate({ description: 'ID of the SKU being invoiced.' }),
  price: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2499)))
    .annotate({
      description:
        'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
    }),
  quantity: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'Quantity currently in inventory of the SKU being invoiced.' }),
}).annotate({ jsonSchemaExamples: [{ description: '335', id: '1234', price: 10000, quantity: 1 }] })

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const InvoiceNotificationRequestSchema = Schema.Struct({
  courier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
    }),
  ),
  dispatchedDate: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('2019-02-08T13:16:13.4617653+00:00')))
    .annotate({ description: 'Order dispatch date. May be `null`.' }),
  embeddedInvoice: Schema.NullOr(Schema.String)
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
        ),
      ),
    )
    .annotate({
      description:
        'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
    }),
  invoiceKey: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
  invoiceNumber: Schema.NullOr(Schema.String).annotate({
    description: 'Number that identifies the invoice.',
  }),
  invoiceUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
    }),
  ),
  invoiceValue: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2499'))).annotate({
    description:
      'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  }),
  issuanceDate: Schema.String.annotate({
    description: 'Issuance date of the invoice. You must add date and time in this field.',
    jsonSchemaExamples: ['2019-01-31T18:25:43-05:00'],
  }),
  items: Schema.Array(Item1Schema).annotate({
    description: 'Array containing the SKUs that are being invoiced.',
  }),
  trackingNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
    }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type InvoiceNotificationRequest = Schema.Schema.Type<typeof InvoiceNotificationRequestSchema>

export const Item2Schema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Description of items.' }),
  ean: Schema.NullOr(Schema.String).annotate({ description: 'EAN of the SKU.' }),
  id: Schema.String.annotate({
    description: "Item's SKU ID, which is a unique numerical identifier.",
  }),
  price: Schema.Number.check(Schema.isInt32()).annotate({ description: "Item's price." }),
  productId: Schema.String.annotate({ description: 'ID of the Product associated with the item.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of SKUs.' }),
  refId: Schema.NullOr(Schema.String).annotate({ description: "Item's reference ID." }),
  seller: Schema.String.annotate({ description: 'Seller related to the order.' }),
  sellingPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Details on item's selling price.",
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Item2 = Schema.Schema.Type<typeof Item2Schema>

export const ListSchema = Schema.Struct({
  ShippingEstimatedDate: Schema.NullOr(Schema.String),
  ShippingEstimatedDateMax: Schema.NullOr(Schema.String),
  ShippingEstimatedDateMin: Schema.NullOr(Schema.String),
  affiliateId: Schema.String,
  authorizedDate: Schema.NullOr(Schema.String),
  callCenterOperatorName: Schema.NullOr(Schema.String),
  clientName: Schema.String,
  creationDate: Schema.String,
  currencyCode: Schema.String,
  items: Schema.NullOr(Schema.String),
  lastMessageUnread: Schema.NullOr(Schema.String),
  listId: Schema.NullOr(Schema.String),
  listType: Schema.NullOr(Schema.String),
  marketPlaceOrderId: Schema.NullOr(Schema.String),
  orderId: Schema.String,
  orderIsComplete: Schema.Boolean,
  origin: Schema.String,
  paymentNames: Schema.String,
  salesChannel: Schema.String,
  sequence: Schema.String,
  status: Schema.String,
  statusDescription: Schema.String.annotate({
    description:
      '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
  }),
  totalItems: Schema.Number.check(Schema.isInt32()),
  totalValue: Schema.Number.check(Schema.isInt32()),
  workflowInErrorState: Schema.Boolean,
  workflowInRetry: Schema.Boolean,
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

export const List1Schema = Schema.Struct({
  ShippingEstimatedDate: Schema.NullOr(Schema.String).annotate({
    description: 'Estimate shipping date.',
  }),
  ShippingEstimatedDateMax: Schema.NullOr(Schema.String).annotate({
    description: 'The most extended shipping estimation possible.',
  }),
  ShippingEstimatedDateMin: Schema.NullOr(Schema.String).annotate({
    description: 'The least extended shipping estimation possible.',
  }),
  affiliateId: Schema.String.annotate({
    description:
      'Corresponds to the three-digits [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
  }),
  authorizedDate: Schema.NullOr(Schema.String).annotate({ description: 'Authorized order date.' }),
  callCenterOperatorName: Schema.NullOr(Schema.String).annotate({
    description: 'Call center operator responsible for the order.',
  }),
  clientName: Schema.String.annotate({ description: "Order's customer name." }),
  creationDate: Schema.String.annotate({ description: "Order's creation date." }),
  currencyCode: Schema.NullOr(Schema.String).annotate({
    description: 'Currency code in ISO 4217. For example, `BRL`.',
  }),
  items: Schema.NullOr(Schema.Array(Item2Schema)).annotate({
    description: "Information about order's items",
    jsonSchemaDeprecated: true,
  }),
  lastMessageUnread: Schema.NullOr(Schema.String).annotate({
    description: 'Last sent transactional message.',
  }),
  listId: Schema.NullOr(Schema.String).annotate({ description: 'Related Gift List ID.' }),
  listType: Schema.NullOr(Schema.String).annotate({ description: 'Related Gift list type.' }),
  marketPlaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: 'Marketplace order ID.',
  }),
  orderId: Schema.String.annotate({
    description: 'Order ID is a unique code that identifies an order.',
  }),
  orderIsComplete: Schema.Boolean.annotate({
    description:
      'If it is a completed order (`true`) or not (`false`). For more information, see [Order flow and status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  }),
  origin: Schema.String.annotate({
    description: 'Order Origin, if `Marketplace` or `Fulfillment`.',
  }),
  paymentNames: Schema.NullOr(Schema.String).annotate({ description: 'Payment system name.' }),
  salesChannel: Schema.String.annotate({
    description:
      'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
  }),
  sequence: Schema.String.annotate({
    description:
      'Six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
  }),
  status: Schema.String.annotate({
    description:
      'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  }),
  statusDescription: Schema.String.annotate({
    description:
      'Status description which is displayed on the Admin panel. This field is deprecated and may not return any value.',
    jsonSchemaDeprecated: true,
  }),
  totalItems: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Order's total amount of items.",
  }),
  totalValue: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total value amount.',
  }),
  workflowInErrorState: Schema.Boolean.annotate({
    description: 'If there is a work flow error (`true`) or not (`false`).',
  }),
  workflowInRetry: Schema.Boolean.annotate({
    description: 'If the order is in a work flow retry (`true`) or not (`false`).',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type List1 = Schema.Schema.Type<typeof List1Schema>

export const PagingSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt32()),
  pages: Schema.Number.check(Schema.isInt32()),
  perPage: Schema.Number.check(Schema.isInt32()),
  total: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ currentPage: 1, pages: 6, perPage: 15, total: 84 }] })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const TotalItemsSchema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Facets1Schema,
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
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
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: FacetsSchema,
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number,
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number,
  Sum: Schema.Number.check(Schema.isInt32()),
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
    ),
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
  facets: Schema.Array(Schema.String).annotate({ description: '' }),
  list: Schema.Array(ListSchema).annotate({ description: '' }),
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

export const RegisterChangeSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of order change.' })),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the order.' })),
  receipt: Schema.optionalKey(Schema.String.annotate({ description: 'Receipt' })),
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2019-02-08T13:54:33.6868469+00:00',
      orderId: 'v502538llux-01',
      receipt: '535d4581-a2a2-4fd2-a206-1c61eae91b1e',
    },
  ],
})

export type RegisterChange = Schema.Schema.Type<typeof RegisterChangeSchema>

export const RegisterChangeRequestSchema = Schema.Struct({
  discountValue: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description:
        'This field can be used to apply a discount to the total value of the order. Value in cents.',
    }),
  incrementValue: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description:
        'This field can be used to increment the total value of the order. Value in cents.',
    }),
  itemsAdded: Schema.Array(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
        description: 'Product ID of the item.',
      }),
      price: Schema.Number.check(Schema.isInt32())
        .pipe(Schema.withDecodingDefault(Effect.succeed(2499)))
        .annotate({ description: 'Price of the item in cents.' }),
      quantity: Schema.Number.check(Schema.isInt32())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({ description: 'Amount of items to be added.' }),
    }),
  ).annotate({ description: 'List of items that should be added to the order.' }),
  itemsRemoved: Schema.Array(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
        description: 'Product ID of the item.',
      }),
      price: Schema.Number.check(Schema.isInt32())
        .pipe(Schema.withDecodingDefault(Effect.succeed(2499)))
        .annotate({ description: 'Price of the item in cents.' }),
      quantity: Schema.Number.check(Schema.isInt32())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({ description: 'Amount of items to be removed.' }),
    }),
  ).annotate({ description: 'List of items that should be removed from the order.' }),
  reason: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Stock shortage'))).annotate(
    {
      description:
        'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
    },
  ),
  requestId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('change-request-0123')),
  ).annotate({
    description:
      'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      discountValue: 1000,
      incrementValue: 0,
      itemsAdded: [{ id: '234788', price: 200, quantity: 1 }],
      itemsRemoved: [{ id: '234794', price: 600, quantity: 2 }],
      reason: 'Promoção dada por telefone',
      requestId: 'change-request-0123',
    },
  ],
})

export type RegisterChangeRequest = Schema.Schema.Type<typeof RegisterChangeRequestSchema>

export const TotalItems1Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.Struct({}),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number.check(Schema.isInt32()),
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number.check(Schema.isInt32()),
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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
})

export type TotalItems1 = Schema.Schema.Type<typeof TotalItems1Schema>

export const TotalValue1Schema = Schema.Struct({
  Count: Schema.Number.check(Schema.isInt32()),
  Facets: Schema.Struct({}),
  Max: Schema.Number.check(Schema.isInt32()),
  Mean: Schema.Number.check(Schema.isInt32()),
  Min: Schema.Number.check(Schema.isInt32()),
  Missing: Schema.Number.check(Schema.isInt32()),
  StdDev: Schema.Number.check(Schema.isInt32()),
  Sum: Schema.Number.check(Schema.isInt32()),
  SumOfSquares: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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
})

export type TotalValue1 = Schema.Schema.Type<typeof TotalValue1Schema>

export const Stats3Schema = Schema.Struct({
  totalItems: TotalItems1Schema,
  totalValue: TotalValue1Schema,
}).annotate({
  jsonSchemaExamples: [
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
})

export type Stats3 = Schema.Schema.Type<typeof Stats3Schema>

export const Stats2Schema = Schema.Struct({ stats: Stats3Schema }).annotate({
  jsonSchemaExamples: [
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
})

export type Stats2 = Schema.Schema.Type<typeof Stats2Schema>

export const TestJSONataExpressionSchema = Schema.Struct({
  Document: Schema.String.annotate({
    description: 'JSON document to be evaluated by the expression.',
  }),
  Expression: Schema.String.annotate({ description: 'JSONata expression to be tested.' }),
})

export type TestJSONataExpression = Schema.Schema.Type<typeof TestJSONataExpressionSchema>

export const UpdateTrackingStatusSchema = Schema.Struct({
  date: Schema.String,
  orderId: Schema.String,
  receipt: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2017-03-29T18:04:31.0521233+00:00',
      orderId: 'v501245lspt-01',
      receipt: 'f67d33a8029c42ce9a8f07fc17f54449',
    },
  ],
})

export type UpdateTrackingStatus = Schema.Schema.Type<typeof UpdateTrackingStatusSchema>

export const UpdateTrackingStatusRequestSchema = Schema.Struct({
  deliveredDate: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('2022-10-01 21:15')))
    .annotate({
      description:
        'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
    }),
  events: Schema.Array(EventSchema).annotate({ description: '' }),
  isDelivered: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpdateTrackingStatusRequest = Schema.Schema.Type<
  typeof UpdateTrackingStatusRequestSchema
>

export const UpdatepartialinvoiceSendTrackingNumberSchema = Schema.Struct({
  date: Schema.String,
  orderId: Schema.String,
  receipt: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2019-02-08T13:16:13.4617653+00:00',
      orderId: '00-v5195004lux-01',
      receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
    },
  ],
})

export type UpdatepartialinvoiceSendTrackingNumber = Schema.Schema.Type<
  typeof UpdatepartialinvoiceSendTrackingNumberSchema
>

export const UpdatepartialinvoiceSendTrackingNumberRequestSchema = Schema.Struct({
  courier: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the carrier responsible for delivering the order.',
  }),
  dispatchedDate: Schema.NullOr(Schema.String).annotate({
    description:
      'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
  }),
  trackingNumber: Schema.String.annotate({
    description: 'The number code that identifies the order tracking.',
  }),
  trackingUrl: Schema.NullOr(Schema.String).annotate({ description: 'Package tracking URL.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      courier: 'carrierOne',
      dispatchedDate: '2022-02-08T13:16:13.4617653+00:00',
      trackingNumber: '87658',
      trackingUrl: 'https://www.tracking.com/url',
    },
  ],
})

export type UpdatepartialinvoiceSendTrackingNumberRequest = Schema.Schema.Type<
  typeof UpdatepartialinvoiceSendTrackingNumberRequestSchema
>

export const UserorderdetailsSchema = Schema.Struct({
  affiliateId: Schema.String.annotate({
    description:
      'Corresponds to the three-digit [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
  }),
  allowCancellation: Schema.Boolean.annotate({
    description:
      'When set as `true`, the order can be canceled, and when set as `false`, it is no longer possible to cancel the order.',
  }),
  allowEdition: Schema.Boolean.annotate({
    description:
      'When set as `true`, the order can be edited, and when set as `false`, it is no longer possible to edit the order.',
  }),
  authorizedDate: Schema.String.annotate({ description: 'Authorized order date.' }),
  callCenterOperatorData: Schema.NullOr(Schema.String).annotate({
    description: 'Call center operator responsible for the order.',
  }),
  cancelReason: Schema.NullOr(Schema.String).annotate({
    description: 'Reason for order cancellation.',
  }),
  cancellationData: Schema.Struct({
    CancellationDate: Schema.String.annotate({
      description: 'The date when the order was cancelled.',
    }),
    Reason: Schema.String.annotate({ description: 'The reason why the order was cancelled.' }),
    RequestedByPaymentNotification: Schema.Boolean.annotate({
      description:
        'If the order cancellation was requested by the payment gateway (`true`) or not (`false`).',
    }),
    RequestedBySellerNotification: Schema.Boolean.annotate({
      description:
        'If the order cancellation was requested by the seller (`true`) or not (`false`).',
    }),
    RequestedBySystem: Schema.Boolean.annotate({
      description:
        'If the order cancellation was made by the system (`true`) or not (`false`). This type of order cancellation happens in [incomplete orders](https://help.vtex.com/en/tutorial/how-incomplete-orders-work--tutorials_294), for example.',
    }),
    RequestedByUser: Schema.Boolean.annotate({
      description:
        'If the order cancellation was requested by the costumer (`true`) or not (`false`).',
    }),
  }).annotate({ description: 'Information about order cancellation, when it applies.' }),
  changesAttachment: ChangesAttachmentSchema,
  checkedInPickupPointId: Schema.String.annotate({
    description:
      'If the field `isCheckedIn` is set as `true`, the `checkedInPickupPointId` will retrieve the ID of the physical store where the order was made.',
  }),
  clientPreferencesData: Schema.Struct({
    locale: Schema.String.annotate({
      description: "Customer's prefered language while accessing the store.",
    }),
    optinNewsLetter: Schema.Boolean.annotate({
      description:
        'When set as `true`, this field indicates customers opted to receive the newsletters, and when set as `false`, it means they did not.',
    }),
  }).annotate({ description: "Information about customer's preferences." }),
  clientProfileData: ClientProfileDataSchema,
  commercialConditionData: Schema.NullOr(Schema.String).annotate({
    description: 'Information about commercial conditions.',
  }),
  creationDate: Schema.String.annotate({ description: "Order's creation date." }),
  customData: Schema.NullOr(Schema.String).annotate({
    description:
      'Custom information in the order. This field is useful for storing data not included in other fields, for example, a message for a gift or a name to be printed in a shirt.',
  }),
  followUpEmail: Schema.String.annotate({
    description: "Email of the store's employee responsible for managing the order.",
  }),
  giftRegistryData: Schema.NullOr(Schema.String).annotate({
    description: 'Information about gift list, when it applies.',
  }),
  hostname: Schema.String.annotate({
    description: 'Account Hostname registered in License Manager.',
  }),
  invoiceData: Schema.NullOr(Schema.Struct({})).annotate({
    description: "Information pertinent to the order's invoice.",
  }),
  invoicedDate: Schema.NullOr(Schema.String).annotate({ description: "Order's invoice date." }),
  isCheckedIn: Schema.Boolean.annotate({
    description:
      'This field is set `true` when the order was made via inStore and `false` when it was not.',
  }),
  isCompleted: Schema.Boolean.annotate({
    description:
      "When set as `true`, the order's payment has been settled, and when set as `false`, it has not been settled yet.",
  }),
  itemMetadata: Schema.Struct({
    Items: Schema.Array(
      Schema.Struct({
        AssemblyOptions: Schema.Array(
          Schema.Struct({
            Composition: Schema.NullOr(Schema.Struct({})).annotate({
              description: "Displays the attachment's composition.",
            }),
            Id: Schema.String.annotate({
              description: 'ID of the attachment related to the order.',
            }),
            InputValues: Schema.NullOr(Schema.Struct({})).annotate({
              description: "Displays the attachment's content.",
            }),
            Name: Schema.String.annotate({
              description: 'Name of the attachment related to the order.',
            }),
            Required: Schema.Boolean.annotate({
              description:
                'If this field is set as `true`, when the customer purchases the item sending the attachment is required, and when set as `false`, sending the attachment is optional.',
            }),
          }),
        ).annotate({
          description:
            'Displays information about [assembly options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH) related to the item, if there are any.',
        }),
        DetailUrl: Schema.String.annotate({ description: 'URL slug of the item.' }),
        Ean: Schema.String.annotate({ description: 'EAN of the item.' }),
        Id: Schema.String.annotate({
          description: "Item's SKU ID, which is a unique numerical identifier.",
        }),
        ImageUrl: Schema.String.annotate({ description: "Item's SKU image URL." }),
        Name: Schema.String.annotate({
          description: 'Name of the item as displayed to customers in the storefront.',
        }),
        ProductId: Schema.String.annotate({
          description: 'ID of the Product associated with the item.',
        }),
        RefId: Schema.String.annotate({ description: "Item's reference ID." }),
        Seller: Schema.String.annotate({
          description: 'Seller ID that identifies the seller the item belongs to.',
        }),
        SkuName: Schema.String.annotate({
          description: 'Name of the SKU corresponding to the item.',
        }),
      }),
    ).annotate({ description: 'Metadata items.' }),
  }).annotate({ description: "Metadata information about the order's items." }),
  items: Schema.Array(ItemSchema).annotate({ description: "Information about order's items." }),
  lastChange: Schema.String.annotate({ description: "Order's last change date." }),
  lastMessage: Schema.NullOr(Schema.String).annotate({
    description: 'Last sent transactional message.',
  }),
  marketingData: Schema.Struct({
    coupon: Schema.String.annotate({ description: "Coupon's code information." }),
    id: Schema.String.annotate({
      description: 'Object ID which expected value is `marketingData`.',
    }),
    marketingTags: Schema.Array(Schema.String).annotate({
      description:
        'Marketing tags information. This field can be used to register campaign data or informative tags regarding promotions.',
    }),
    utmCampaign: Schema.String.annotate({
      description: 'Value of the `utm_campaign` parameter of the URL that led to the request.',
    }),
    utmMedium: Schema.String.annotate({
      description: 'Value of the `utm_medium` parameter of the URL that led to the request.',
    }),
    utmPartner: Schema.String.annotate({ description: 'UTM Source Parameters.' }),
    utmSource: Schema.String.annotate({
      description: 'Value of the `utm_source` parameter of the URL that led to the request.',
    }),
    utmiCampaign: Schema.String.annotate({ description: 'Internal UTM value `utmi_cp`.' }),
    utmiPart: Schema.String.annotate({ description: 'Internal UTM value `utmi_pc`.' }),
    utmipage: Schema.String.annotate({ description: 'Internal UTM value `utmi_p`.' }),
  }).annotate({
    description:
      'Information about promotions and marketing. For example, coupon tracking information and internal or external UTMs.',
  }),
  marketplace: MarketplaceSchema,
  marketplaceItems: Schema.Array(Schema.String).annotate({
    description: 'Marketplace details object.',
  }),
  marketplaceOrderId: Schema.String.annotate({ description: 'Marketplace order ID.' }),
  marketplaceServicesEndpoint: Schema.String.annotate({
    description: 'Marketplace services endpoint.',
  }),
  merchantName: Schema.String.annotate({ description: 'Name of the merchant.' }),
  openTextField: Schema.NullOr(Schema.String).annotate({
    description:
      'Optional field with order\'s additional information. This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
  }),
  orderFormId: Schema.String.annotate({
    description: '[Order form](https://developers.vtex.com/docs/guides/orderform-fields) ID. ',
  }),
  orderGroup: Schema.String.annotate({ description: "Order's group ID." }),
  orderId: Schema.String.annotate({
    description: 'Order ID is a unique code that identifies an order.',
  }),
  origin: Schema.String.annotate({
    description: 'Order Origin, if `Marketplace` or `Fulfillment`.',
  }),
  packageAttachment: PackageAttachmentSchema,
  paymentData: PaymentDataSchema,
  ratesAndBenefitsData: RatesAndBenefitsDataSchema,
  roundingError: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Rounding error total amount, if it applies. For example, in orders with a discount over non-integer multiplier items, the rounding price is performed per item, not after the sum of all items. That can cause a difference in the total discount amount, which is informed in this field.',
  }),
  salesChannel: Schema.String.annotate({
    description:
      'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
  }),
  sellerOrderId: Schema.String.annotate({
    description:
      'ID of the seller related to the order. It can be a VTEX seller or an external seller.',
  }),
  sellers: Schema.Array(SellerSchema).annotate({
    description: 'List of all sellers associated with the order.',
  }),
  sequence: Schema.String.annotate({
    description:
      'Sequence is a six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
  }),
  shippingData: ShippingDataSchema,
  status: Schema.String.annotate({
    description:
      'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  }),
  statusDescription: Schema.String.annotate({
    description:
      '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
    jsonSchemaDeprecated: true,
  }),
  storePreferencesData: StorePreferencesDataSchema,
  subscriptionData: Schema.NullOr(
    Schema.Struct({
      SubscriptionGroupId: Schema.String.annotate({
        description:
          "ID of the subscription's group. If this field returns `null` and the `executionCount` is `0`, the order is the first one with subscriptions.",
      }),
      Subscriptions: Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            ExecutionCount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Position of the order in the subscription cycle. The first order will have the value `0`, the second will have the value `1`, and so on.',
            }),
            ItemIndex: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Each item in the subscriptions' order is identified by an index. The position starts in`0`, followed by `1`, `2`, and so on.",
            }),
            Plan: Schema.Struct({
              frequency: Schema.Struct({
                interval: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Number of the time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the field's value will correspond to days, for `MONTHLY` to months, and so on.",
                }),
                periodicity: Schema.String.annotate({
                  description:
                    'Defines the subscriptions recurrence period. The possible values are `DAILY`,`WEEKLY`, `MONTHLY` and `YEARLY`.',
                }),
              }).annotate({ description: "Information about subscriptions' recurrence." }),
              type: Schema.String.annotate({ description: 'Type of plan.' }),
              validity: Schema.Struct({
                begin: Schema.String.annotate({
                  description:
                    "Subscriptions' beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
                }),
                end: Schema.String.annotate({
                  description: "Subscriptions' ending date with the format `yyyy-mm-ddThh:mm:ss`.",
                }),
              }).annotate({
                description:
                  'Information about the period during which the subscription will be valid.',
              }),
            }).annotate({
              description: "Information about the subscription's validility and frequency.",
            }),
            PriceAtSubscriptionDate: Schema.Number.annotate({
              description:
                'Price of the order when the customer signed up for subscriptions. Subscriptions created from Admin UI or APIs do not have an original order, so the field returns `0.0`. This field was valid only for Subscriptions v2 and is deprecated in Subscriptions v3.',
              jsonSchemaDeprecated: true,
            }),
          }),
        ),
      ).annotate({ description: 'List with subscriptions and their details.' }),
    }),
  ).annotate({
    description:
      'Information about [subscriptions](https://help.vtex.com/tutorial/how-subscriptions-work--frequentlyAskedQuestions_4453).',
  }),
  taxData: Schema.Struct({
    areTaxesDesignatedByMarketplace: Schema.Boolean.annotate({
      description: 'If the taxes were designated by the marketplace (`true`), or not (`false`).',
    }),
    taxInfoCollection: Schema.Array(
      Schema.Struct({
        itemIndex: Schema.Number.check(Schema.isInt()).annotate({
          description: "Item's indexing number.",
        }),
        priceTags: Schema.Array(
          Schema.Struct({
            isPercentual: Schema.Boolean.annotate({
              description: 'If the tax is a percentage (`true`) or note (`false`).',
            }),
            name: Schema.String.annotate({ description: 'Name that identifies the tax.' }),
            rawValue: Schema.String.annotate({
              description: 'The amount that corresponds to the tax.',
            }),
          }),
        ).annotate({ description: 'Price tag information.' }),
        sku: Schema.String.annotate({
          description: 'Alphanumeric sequence that identifies an SKU.',
        }),
      }),
    ).annotate({ description: "Array with taxes' details." }),
  }).annotate({ description: "Order's tax information." }),
  totals: Schema.Array(TotalSchema).annotate({
    description: "List with details about orders' totals.",
  }),
  value: Schema.Number.check(Schema.isInt32()).annotate({ description: "Order's total amount." }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Userorderdetails = Schema.Schema.Type<typeof UserorderdetailsSchema>

export const UserorderslistSchema = Schema.Struct({
  facets: Schema.Array(Schema.String).annotate({ description: '' }),
  list: Schema.Array(List1Schema).annotate({ description: "List with user's orders details." }),
  paging: PagingSchema,
  stats: Stats2Schema,
}).annotate({
  description: 'Order list object.',
  jsonSchemaExamples: [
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
})

export type Userorderslist = Schema.Schema.Type<typeof UserorderslistSchema>

export const ReasonParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['data-validation'],
})

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      waitingTime: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      }),
    }),
  ),
})

export const getApiOmsPvtAdminReportsCompletedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOmsPvtAdminReportsInprogressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOmsPvtFeedOrdersStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxLot: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{maxLot}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOmsPvtOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderBy: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('v502556llux-01,asc')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      f_creationDate: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
        ),
      ),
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
      q: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
          ),
        ),
      ),
      utc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-2000))),
      f_shippingEstimate: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('0.days')),
      ),
      f_invoicedDate: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
        ),
      ),
      f_authorizedDate: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
        ),
      ),
      f_UtmSource: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('christmas_campaign')),
      ),
      f_sellerNames: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('SellerName')),
      ),
      f_callCenterOperatorName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Operator%20Name')),
      ),
      f_salesChannel: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Main'))),
      salesChannelId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
      f_affiliateId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('WLM'))),
      f_status: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ready-for-handling')),
      ),
      incompleteOrders: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      f_paymentNames: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Visa'))),
      f_RnB: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Free+Shipping'))),
      searchField: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
          ),
        ),
      ),
      f_isInstore: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOmsPvtOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01 or seq501456'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      affiliateId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Three letter code identifying the marketplace where the order was placed.',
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
        Schema.NullOr(Schema.String).annotate({
          description: 'User that approved the order, in case of manual approval.',
        }),
      ),
      authorizedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date in which the order was authorized in UTC.' }),
      ),
      callCenterOperatorData: Schema.optionalKey(Schema.NullOr(Schema.String)),
      cancelReason: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Reason for cancelation.' }),
      ),
      cancelledBy: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'User that canceled the order.' }),
      ),
      changesAttachment: Schema.optionalKey(ChangesAttachmentSchema),
      clientProfileData: Schema.optionalKey(ClientProfileDataSchema),
      commercialConditionData: Schema.optionalKey(Schema.NullOr(Schema.String)),
      creationDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Creation date.' }),
      ),
      customData: Schema.optionalKey(Schema.NullOr(Schema.String)),
      emailTracked: Schema.optionalKey(Schema.String.annotate({ description: 'Email tracked.' })),
      followUpEmail: Schema.optionalKey(Schema.String),
      giftRegistryData: Schema.optionalKey(Schema.NullOr(Schema.String)),
      hostname: Schema.optionalKey(Schema.String),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Information pertinent to the order's invoice.",
        }),
      ),
      invoicedDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Date in which the order was invoiced in UTC.',
        }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether client is checked in.' }),
      ),
      isCompleted: Schema.optionalKey(Schema.Boolean),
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
                  Schema.Struct({
                    cubicweight: Schema.optionalKey(
                      Schema.Number.annotate({ description: "The item's cubic weight." }),
                    ),
                    height: Schema.optionalKey(
                      Schema.Number.annotate({ description: "The item's height." }),
                    ),
                    length: Schema.optionalKey(
                      Schema.Number.annotate({ description: "The item's length." }),
                    ),
                    weight: Schema.optionalKey(
                      Schema.Number.annotate({ description: "The item's weight." }),
                    ),
                    width: Schema.optionalKey(
                      Schema.Number.annotate({ description: "The item's width." }),
                    ),
                  }).annotate({ description: 'Dimension of the item.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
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
              Schema.NullOr(Schema.String).annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Indicates whether item is a gift.',
              }),
            ),
            listPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'List price in cents.',
              }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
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
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Price in cents.',
              }),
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
              Schema.NullOr(Schema.String).annotate({
                description: 'Price expiration date and time.',
              }),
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
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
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
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Tax value in cents.',
              }),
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
        Schema.NullOr(Schema.String).annotate({ description: 'Date of last change.' }),
      ),
      lastMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
      marketingData: Schema.optionalKey(Schema.NullOr(Schema.String)),
      marketplace: Schema.optionalKey(MarketplaceSchema),
      marketplaceItems: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Marketplace items.' }),
      ),
      marketplaceOrderId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'ID of the order in the marketplace.',
        }),
      ),
      marketplaceServicesEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Marketplace endpoint for post purchase communication.',
        }),
      ),
      merchantName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Merchant name.' }),
      ),
      openTextField: Schema.optionalKey(Schema.NullOr(Schema.String)),
      orderFormId: Schema.optionalKey(Schema.String),
      orderGroup: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Order group.' }),
      ),
      orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Order ID.' })),
      origin: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Origin.' })),
      packageAttachment: Schema.optionalKey(
        Schema.Struct({
          packages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cfop: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Fiscal operation code.' }),
                ),
                courier: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the carrier responsible for delivering the order.',
                  }),
                ),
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
                  Schema.String.annotate({ description: 'Number that identifies the invoice.' }),
                ),
                invoiceUrl: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Invoice URL.' }),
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
                        Schema.String.annotate({ description: 'Description.' }),
                      ),
                      itemIndex: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Item index in reference to the position of the item in the `items` array.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
                      ),
                      unitMultiplier: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Unit multiplier.' }),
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
                  Schema.String.annotate({
                    description:
                      'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                  }),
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
      roundingError: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      salesChannel: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Sales channel.' }),
      ),
      sellerOrderId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller order ID.' }),
      ),
      sellers: Schema.optionalKey(Schema.Array(SellerSchema).annotate({ description: '' })),
      sequence: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Sequence number.' }),
      ),
      shippingData: Schema.optionalKey(ShippingDataSchema),
      status: Schema.optionalKey(
        Schema.String.annotate({ description: 'Status in the order workflow.' }),
      ),
      statusDescription: Schema.optionalKey(
        Schema.String.annotate({
          description: '`Deprecated`. Status description which is displayed on the Admin panel.',
        }),
      ),
      storePreferencesData: Schema.optionalKey(StorePreferencesDataSchema),
      totals: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: "Order's total ID." })),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "Order's total name." }),
            ),
            value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: "Order's total value.",
              }),
            ),
          }),
        ).annotate({ description: "Information on each of the order's totals." }),
      ),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Value in cents.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('Unexpected stock shortage')),
      ).annotate({ description: 'Reason for cancelling the order.' }),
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

export const postApiOmsPvtOrdersOrderIdChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegisterChangeRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterChangeSchema),
})

export const getApiOmsPvtOrdersOrderIdConversationMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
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
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiOmsPvtOrdersOrderIdInteractionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddLogRequestSchema),
})

export const postApiOmsPvtOrdersOrderIdInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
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

export const patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
      invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatepartialinvoiceSendTrackingNumberRequestSchema),
  response: Schema.toStandardSchemaV1(UpdatepartialinvoiceSendTrackingNumberSchema),
})

export const putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
      invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTrackingStatusRequestSchema),
})

export const getApiOmsPvtOrdersOrderIdPaymentTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPaymenttransactionSchema),
})

export const postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
      paymentId: Schema.String.annotate({
        jsonSchemaExamples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiOmsPvtOrdersOrderIdStartHandlingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOmsUserOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
      page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
      per_page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserorderslistSchema),
})

export const getApiOmsUserOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserorderdetailsSchema),
})

export const postApiOrdersExpressionsJsonataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestJSONataExpressionSchema),
})

export const getApiOrdersFeedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxlot: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{maxLot}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GetfeedorderstatusSchema)),
})

export const postApiOrdersFeedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommititemfeedorderstatusRequestSchema),
})

export const getApiOrdersFeedConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      approximateAgeOfOldestMessageInSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Aproximate age of the oldest message in the feed, measured in seconds.',
        }),
      ),
      filter: Schema.optionalKey(
        Schema.Struct({
          disableSingleFire: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
            }),
          ),
          expression: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'Order status to be filtered in the feed.' }),
            ).annotate({
              description:
                'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
            }),
          ),
        }).annotate({ description: 'Information on how orders are filtered to show on the feed.' }),
      ),
      quantity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
        }),
      ),
      queue: Schema.optionalKey(
        Schema.Struct({
          MessageRetentionPeriodInSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
            }),
          ),
          visibilityTimeoutInSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
            }),
          ),
        }).annotate({ description: 'Information that define the functioning of the queue.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FeedConfigurationRequestSchema),
})

export const deleteApiOrdersFeedConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiOrdersHookConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientEmail: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
      ),
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
      per_page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['15'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiOrdersHookConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HookConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(HookConfigurationSchema),
})

export const deleteApiOrdersHookConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})
