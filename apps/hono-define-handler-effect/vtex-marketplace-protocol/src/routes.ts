import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApproveorderSchema = Schema.Struct({
  accountName: Schema.NullOr(Schema.String).annotate({
    description: 'String that indicates which account made the request.',
    jsonSchemaExamples: ['accountName'],
  }),
  code: Schema.String.annotate({
    description:
      'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
    jsonSchemaExamples: ['SOI001'],
  }),
  errors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.annotate({
          description:
            'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
          jsonSchemaExamples: ['FMT005'],
        }),
        description: Schema.String.annotate({
          description: 'String containing the error message/description returned by the source.',
          jsonSchemaExamples: ['Message describing the error.'],
        }),
        source: Schema.String.annotate({
          description:
            'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
          jsonSchemaExamples: ['Fulfillment'],
        }),
      }).annotate({
        jsonSchemaExamples: [
          { code: 'FMT005', description: 'Message describing the error.', source: 'Fulfillment' },
        ],
      }),
    ),
  ).annotate({ description: 'List with errors related to the response, if there is any.' }),
  fields: Schema.NullOr(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          franchiseOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
              jsonSchemaExamples: ['432874921387409182347'],
            }),
          ),
          mainOrderId: Schema.String.annotate({
            description: 'String with the order’s ID inside the main seller account in VTEX.',
            jsonSchemaExamples: ['MKP-123456789'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
          ],
        }),
      ),
    }),
  ).annotate({
    description:
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    jsonSchemaExamples: [{ franchiseOrderId: '38475934875' }],
  }),
  flow: Schema.String.annotate({
    description:
      'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
    jsonSchemaExamples: ['ApproveOrder'],
  }),
  marketplaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  message: Schema.String.annotate({
    description: 'String with a message explaining the code returned in the response.',
    jsonSchemaExamples: ['The order was integrated into VTEX successfully'],
  }),
  operationId: Schema.NullOr(Schema.String).annotate({
    description:
      'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
    jsonSchemaExamples: ['1234567'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Boolean that indicates if the response is successful or not.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      accountName: null,
      code: 'SOI003',
      errors: null,
      fields: null,
      flow: 'ApproveOrder',
      marketplaceOrderId: '7e62fcd3-827b-400d-be8a-f050a79c4976',
      message: 'Order successfully enqueued',
      operationId: null,
      success: true,
    },
  ],
})

export type Approveorder = Schema.Schema.Type<typeof ApproveorderSchema>

export const ClientProfileDataSchema = Schema.Struct({
  corporateDocument: Schema.NullOr(Schema.String).annotate({
    description: 'String with the company’s document number, in case of corporate orders.',
    jsonSchemaExamples: ['99999999999'],
  }),
  corporateName: Schema.NullOr(Schema.String).annotate({
    description: 'String with the company’s name, in case of corporate orders.',
    jsonSchemaExamples: ['The Witcher Inc.'],
  }),
  corporatePhone: Schema.NullOr(Schema.String).annotate({
    description: 'String with the company’s phone number, in case of corporate orders.',
    jsonSchemaExamples: ['99999999999'],
  }),
  document: Schema.String.annotate({
    description: 'String with the customer’s document number.',
    jsonSchemaExamples: ['99999999999'],
  }),
  email: Schema.String.annotate({
    description: "String with the customer's email.",
    jsonSchemaExamples: ['cirilla@cintra.com'],
  }),
  firstName: Schema.String.annotate({
    description: "String with the customer's first name.",
    jsonSchemaExamples: ['Cirilla'],
  }),
  lastName: Schema.String.annotate({
    description: 'String with the customer’s surname.',
    jsonSchemaExamples: ['Cintra'],
  }),
  phone: Schema.String.annotate({
    description: 'String with the customer’s phone number.',
    jsonSchemaExamples: ['99999999999'],
  }),
  stateInscription: Schema.NullOr(Schema.String).annotate({
    description: 'String with the company’s state registration, in case of corporate orders.',
    jsonSchemaExamples: ['99999999999'],
  }),
  tradeName: Schema.NullOr(Schema.String).annotate({
    description: 'String with the company’s fantasy name, in case of corporate orders.',
    jsonSchemaExamples: ['The Witcher'],
  }),
}).annotate({
  description:
    "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
})

export type ClientProfileData = Schema.Schema.Type<typeof ClientProfileDataSchema>

export const FieldsSchema = Schema.Struct({
  marketplacePaymentMethod: Schema.String.annotate({
    description: "String with field's key and value.",
    jsonSchemaExamples: ['credit card'],
  }),
}).annotate({
  description:
    'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
  jsonSchemaExamples: [{ marketplacePaymentMethod: 'credit card' }],
})

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const CustomAppSchema = Schema.Struct({
  fields: FieldsSchema,
  id: Schema.String.annotate({ description: "App's ID.", jsonSchemaExamples: ['ID'] }),
  major: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer with the major version of the app. Optional, defaulting to one.',
    jsonSchemaExamples: [1],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      fields: { marketplacePaymentMethod: 'credit card' },
      id: 'marketplace-integration',
      major: 1,
    },
  ],
})

export type CustomApp = Schema.Schema.Type<typeof CustomAppSchema>

export const CustomDataSchema = Schema.Struct({
  customApps: Schema.Array(CustomAppSchema).annotate({ description: '' }),
}).annotate({
  description:
    "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
  jsonSchemaExamples: [
    {
      customApps: [
        {
          fields: { marketplacePaymentMethod: 'credit card' },
          id: 'marketplace-integration',
          major: 1,
        },
      ],
    },
  ],
})

export type CustomData = Schema.Schema.Type<typeof CustomDataSchema>

export const DeliveryIdsSchema = Schema.Struct({
  warehouseId: Schema.String.annotate({
    description:
      'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
    jsonSchemaExamples: ['AR1'],
  }),
}).annotate({
  description:
    'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
  jsonSchemaExamples: [{ warehouseId: 'AR1' }],
})

export type DeliveryIds = Schema.Schema.Type<typeof DeliveryIdsSchema>

export const DeliverybyfranchisesellerSchema = Schema.Struct({
  accountName: Schema.String.annotate({
    description: 'String that indicates which account made the request.',
    jsonSchemaExamples: ['accountName'],
  }),
  code: Schema.String.annotate({
    description:
      'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    jsonSchemaExamples: ['SOI001'],
  }),
  errors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.annotate({
          description:
            'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
          jsonSchemaExamples: ['FMT005'],
        }),
        description: Schema.String.annotate({
          description: 'String containing the error message/description returned by the source.',
          jsonSchemaExamples: ['Message describing the error.'],
        }),
        source: Schema.String.annotate({
          description:
            'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
          jsonSchemaExamples: ['Fulfillment'],
        }),
      }).annotate({
        jsonSchemaExamples: [
          { code: 'FMT005', description: 'Message describing the error.', source: 'Fulfillment' },
        ],
      }),
    ),
  ).annotate({ description: "List with errors related to the response, if there's any." }),
  fields: Schema.NullOr(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          franchiseOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
              jsonSchemaExamples: ['432874921387409182347'],
            }),
          ),
          mainOrderId: Schema.String.annotate({
            description: 'String with the order’s ID inside the main seller account in VTEX.',
            jsonSchemaExamples: ['MKP-123456789'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
          ],
        }),
      ),
    }),
  ).annotate({
    description:
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    jsonSchemaExamples: [{ franchiseOrderId: '38475934875' }],
  }),
  flow: Schema.String.annotate({
    description:
      'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    jsonSchemaExamples: ['ApproveOrder'],
  }),
  marketplaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  message: Schema.NullOr(Schema.String).annotate({
    description: 'String with a message explaining the code returned in the response. ',
    jsonSchemaExamples: ['The order was integrated into VTEX successfully'],
  }),
  operationId: Schema.NullOr(Schema.String).annotate({
    description:
      'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
    jsonSchemaExamples: ['1234567'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Boolean that indicates if the response is successful or not.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      accountName: 'grocery1',
      code: 'SOI003',
      errors: null,
      fields: null,
      flow: 'PlaceOrder',
      marketplaceOrderId: null,
      message: 'Order successfully enqueued',
      operationId: null,
      success: true,
    },
  ],
})

export type Deliverybyfranchiseseller = Schema.Schema.Type<typeof DeliverybyfranchisesellerSchema>

export const DeliverybysellerSchema = Schema.Struct({
  accountName: Schema.String.annotate({
    description: 'String that indicates which account made the request.',
    jsonSchemaExamples: ['accountName'],
  }),
  code: Schema.String.annotate({
    description:
      'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    jsonSchemaExamples: ['SOI001'],
  }),
  errors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.annotate({
          description:
            'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
          jsonSchemaExamples: ['FMT005'],
        }),
        description: Schema.String.annotate({
          description: 'String containing the error message/description returned by the source.',
          jsonSchemaExamples: ['Message describing the error.'],
        }),
        source: Schema.String.annotate({
          description:
            'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
          jsonSchemaExamples: ['Fulfillment'],
        }),
      }).annotate({
        jsonSchemaExamples: [
          { code: 'FMT005', description: 'Message describing the error.', source: 'Fulfillment' },
        ],
      }),
    ),
  ).annotate({ description: "List with errors related to the response, if there's any." }),
  fields: Schema.NullOr(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          franchiseOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
              jsonSchemaExamples: ['432874921387409182347'],
            }),
          ),
          mainOrderId: Schema.String.annotate({
            description: 'String with the order’s ID inside the main seller account in VTEX.',
            jsonSchemaExamples: ['MKP-123456789'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
          ],
        }),
      ),
    }),
  ).annotate({
    description:
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    jsonSchemaExamples: [{ franchiseOrderId: '38475934875' }],
  }),
  flow: Schema.String.annotate({
    description:
      'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    jsonSchemaExamples: ['ApproveOrder'],
  }),
  marketplaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  message: Schema.String.annotate({
    description: 'String with a message explaining the code returned in the response. ',
    jsonSchemaExamples: ['The order was integrated into VTEX successfully'],
  }),
  operationId: Schema.NullOr(Schema.String).annotate({
    description:
      'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
    jsonSchemaExamples: ['1234567'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Boolean that indicates if the response is successful or not.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      accountName: 'grocery1',
      code: 'SOI003',
      errors: null,
      fields: null,
      flow: 'PlaceOrder',
      marketplaceOrderId: null,
      message: 'Order successfully enqueued',
      operationId: null,
      success: true,
    },
  ],
})

export type Deliverybyseller = Schema.Schema.Type<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = Schema.Struct({
  paymentMethods: Schema.Array(Schema.String).annotate({
    description:
      'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
    jsonSchemaExamples: [['creditCardPaymentGroup']],
  }),
}).annotate({
  description:
    'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
  jsonSchemaExamples: [{ paymentMethods: ['creditCardPaymentGroup'] }],
})

export type UserPaymentInfo = Schema.Schema.Type<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = Schema.Struct({ userPaymentInfo: UserPaymentInfoSchema }).annotate(
  {
    description: "Object with the order's billing data.",
    jsonSchemaExamples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }],
  },
)

export type InvoiceData = Schema.Schema.Type<typeof InvoiceDataSchema>

export const ItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'String with the SKU ID in VTEX’s catalog.',
    jsonSchemaExamples: ['1'],
  }),
  price: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
    jsonSchemaExamples: [11050],
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
    jsonSchemaExamples: [10],
  }),
}).annotate({ jsonSchemaExamples: [{ id: '1', price: 975, quantity: 1 }] })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const LogisticsInfoSchema = Schema.Struct({
  deliveryIds: DeliveryIdsSchema,
  lockTTL: Schema.String.annotate({
    description:
      "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
    jsonSchemaExamples: ['5d'],
  }),
  price: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
    jsonSchemaExamples: [2050],
  }),
  selectedDeliveryChannel: Schema.String.annotate({
    description:
      'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
    jsonSchemaExamples: ['delivery'],
  }),
  selectedSla: Schema.String.annotate({
    description: 'String with the selected delivery SLA.',
    jsonSchemaExamples: ['T-G1-2-Express'],
  }),
  shippingEstimate: Schema.String.annotate({
    description:
      "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
    jsonSchemaExamples: ['7d'],
  }),
}).annotate({
  description:
    'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
  jsonSchemaExamples: [
    {
      deliveryIds: { warehouseId: 'AR1' },
      lockTTL: '1d',
      price: 2050,
      selectedDeliveryChannel: 'delivery',
      selectedSla: 'Express',
      shippingEstimate: '2d',
    },
  ],
})

export type LogisticsInfo = Schema.Schema.Type<typeof LogisticsInfoSchema>

export const GeoCoordinatesSchema = Schema.Struct({
  latitude: Schema.String.annotate({
    description:
      'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
    jsonSchemaExamples: ['-25.4158764'],
  }),
  longitude: Schema.String.annotate({
    description:
      'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
    jsonSchemaExamples: ['-49.342759'],
  }),
}).annotate({
  description:
    'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
})

export type GeoCoordinates = Schema.Schema.Type<typeof GeoCoordinatesSchema>

export const SelectedAddressSchema = Schema.Struct({
  addressId: Schema.String.annotate({
    description:
      'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
    jsonSchemaExamples: ['1'],
  }),
  addressType: Schema.String.annotate({
    description:
      'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
    jsonSchemaExamples: ['commercial'],
  }),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String with the city’s name.',
      jsonSchemaExamples: ['City'],
    }),
  ),
  complement: Schema.optionalKey(
    Schema.String.annotate({
      description: "String with the address' complement, like building name, or extra number.",
      jsonSchemaExamples: ['Complement to address'],
    }),
  ),
  country: Schema.String.annotate({
    description: "String with the state's name, filled in with three letter code.",
    jsonSchemaExamples: ['BRA'],
  }),
  geoCoordinates: Schema.optionalKey(GeoCoordinatesSchema),
  neighborhood: Schema.optionalKey(
    Schema.String.annotate({
      description: "String with the neighborhood's name.",
      jsonSchemaExamples: ["Neighborhood's name"],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: "String with the street's number.",
      jsonSchemaExamples: ['1986'],
    }),
  ),
  postalCode: Schema.String.annotate({
    description: "String with the address' postal code.",
    jsonSchemaExamples: ['81020-235'],
  }),
  receiverName: Schema.String.annotate({
    description: 'String with the name of the person responsible for receiving the order.',
    jsonSchemaExamples: ['Yennefer of Vengerberg'],
  }),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: "String with the state's name, filled in with two letter code.",
      jsonSchemaExamples: ['RJ'],
    }),
  ),
  street: Schema.optionalKey(
    Schema.String.annotate({
      description: "String with the street's name.",
      jsonSchemaExamples: ['The Witcher Avenue'],
    }),
  ),
}).annotate({
  description:
    'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
})

export type SelectedAddress = Schema.Schema.Type<typeof SelectedAddressSchema>

export const ShippingDataSchema = Schema.Struct({
  isFob: Schema.Boolean.annotate({
    description:
      "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
    jsonSchemaExamples: [false],
  }),
  isMarketplaceFulfillment: Schema.Boolean.annotate({
    description:
      "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
    jsonSchemaExamples: [false],
  }),
  logisticsInfo: Schema.Array(LogisticsInfoSchema).annotate({
    description:
      'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
  }),
  selectedAddresses: Schema.Array(SelectedAddressSchema).annotate({ description: '' }),
})

export type ShippingData = Schema.Schema.Type<typeof ShippingDataSchema>

export const EnqueueNewOrderRequestSchema = Schema.Struct({
  allowFranchises: Schema.Boolean.annotate({
    description:
      'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
    jsonSchemaExamples: [false],
  }),
  clientProfileData: ClientProfileDataSchema,
  connectorEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      jsonSchemaExamples: ['https://{{externalconnector.com}}/api/vtex'],
    }),
  ),
  connectorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      jsonSchemaExamples: ['connectorName'],
    }),
  ),
  customData: Schema.optionalKey(CustomDataSchema),
  invoiceData: InvoiceDataSchema,
  items: Schema.Array(ItemSchema),
  marketplaceOrderId: Schema.String.annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  marketplaceOrderStatus: Schema.String.annotate({
    description:
      'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
    jsonSchemaExamples: ['new'],
  }),
  marketplacePaymentValue: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
    jsonSchemaExamples: [11050],
  }),
  pickupAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
      jsonSchemaExamples: ['accountName'],
    }),
  ),
  shippingData: ShippingDataSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      allowFranchises: false,
      clientProfileData: {
        corporateDocument: null,
        corporateName: null,
        corporatePhone: null,
        document: '99999999999',
        email: 'email@email.com.br',
        firstName: 'John',
        lastName: 'Doe',
        phone: '99999999999',
        stateInscription: null,
        tradeName: null,
      },
      connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
      connectorName: 'SkyHub',
      customData: {
        customApps: [
          {
            fields: { marketplacePaymentMethod: 'credit card' },
            id: 'marketplace-integration',
            major: 1,
          },
        ],
      },
      invoiceData: { userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } },
      items: [{ id: '1', price: 975, quantity: 1 }],
      marketplaceOrderId: '{{$guid}}',
      marketplaceOrderStatus: 'NEW',
      marketplacePaymentValue: 3025,
      pickupAccountName: '',
      shippingData: {
        isFob: true,
        isMarketplaceFulfillment: true,
        logisticsInfo: [
          {
            deliveryIds: { warehouseId: 'AR1' },
            lockTTL: '1d',
            price: 2050,
            selectedDeliveryChannel: 'delivery',
            selectedSla: 'Express',
            shippingEstimate: '2d',
          },
        ],
        selectedAddresses: [
          {
            addressId: '1',
            addressType: 'Residential',
            city: 'Curitiba',
            complement: '101',
            country: 'BRA',
            geoCoordinates: { latitude: '-29.5', longitude: '-45.8' },
            neighborhood: 'Portão',
            number: '4125',
            postalCode: '81020-235',
            receiverName: 'John Doe',
            state: 'PR',
            street: 'Rua Eduardo Carlos Pereira',
          },
        ],
      },
    },
  ],
})

export type EnqueueNewOrderRequest = Schema.Schema.Type<typeof EnqueueNewOrderRequestSchema>

export const PickupInPointSchema = Schema.Struct({
  accountName: Schema.String.annotate({
    description: 'String that indicates which account made the request.',
    jsonSchemaExamples: ['accountName'],
  }),
  code: Schema.String.annotate({
    description:
      'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    jsonSchemaExamples: ['SOI001'],
  }),
  errors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.annotate({
          description:
            'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
          jsonSchemaExamples: ['FMT005'],
        }),
        description: Schema.String.annotate({
          description: 'String containing the error message/description returned by the source.',
          jsonSchemaExamples: ['Message describing the error.'],
        }),
        source: Schema.String.annotate({
          description:
            'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
          jsonSchemaExamples: ['Fulfillment'],
        }),
      }).annotate({
        jsonSchemaExamples: [
          { code: 'FMT005', description: 'Message describing the error.', source: 'Fulfillment' },
        ],
      }),
    ),
  ).annotate({ description: "List with errors related to the response, if there's any." }),
  fields: Schema.NullOr(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          franchiseOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
              jsonSchemaExamples: ['432874921387409182347'],
            }),
          ),
          mainOrderId: Schema.String.annotate({
            description: "String with the order's ID inside the main seller account in VTEX.",
            jsonSchemaExamples: ['MKP-123456789'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
          ],
        }),
      ),
    }),
  ).annotate({
    description:
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    jsonSchemaExamples: [{ franchiseOrderId: '38475934875' }],
  }),
  flow: Schema.String.annotate({
    description:
      'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    jsonSchemaExamples: ['ApproveOrder'],
  }),
  marketplaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  message: Schema.String.annotate({
    description: 'String with a message explaining the code returned in the response. ',
    jsonSchemaExamples: ['The order was integrated into VTEX successfully'],
  }),
  operationId: Schema.NullOr(Schema.String).annotate({
    description:
      'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
    jsonSchemaExamples: ['1234567'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Boolean that indicates if the response is successful or not.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      accountName: 'grocery1',
      code: 'SOI003',
      errors: null,
      fields: null,
      flow: 'PlaceOrder',
      marketplaceOrderId: null,
      message: 'Order successfully enqueued',
      operationId: null,
      success: true,
    },
  ],
})

export type PickupInPoint = Schema.Schema.Type<typeof PickupInPointSchema>

export const PickupInPointfranchiseSchema = Schema.Struct({
  accountName: Schema.String.annotate({
    description: 'String that indicates which account made the request.',
    jsonSchemaExamples: ['accountName'],
  }),
  code: Schema.String.annotate({
    description:
      'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    jsonSchemaExamples: ['SOI001'],
  }),
  errors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.annotate({
          description:
            'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
          jsonSchemaExamples: ['FMT005'],
        }),
        description: Schema.String.annotate({
          description: 'String containing the error message/description returned by the source.',
          jsonSchemaExamples: ['Message describing the error.'],
        }),
        source: Schema.String.annotate({
          description:
            'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
          jsonSchemaExamples: ['Fulfillment'],
        }),
      }).annotate({
        jsonSchemaExamples: [
          { code: 'FMT005', description: 'Message describing the error.', source: 'Fulfillment' },
        ],
      }),
    ),
  ).annotate({ description: "List with errors related to the response, if there's any." }),
  fields: Schema.NullOr(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          franchiseOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
              jsonSchemaExamples: ['432874921387409182347'],
            }),
          ),
          mainOrderId: Schema.String.annotate({
            description: 'String with the order’s ID inside the main seller account in VTEX.',
            jsonSchemaExamples: ['MKP-123456789'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
          ],
        }),
      ),
    }),
  ).annotate({
    description:
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    jsonSchemaExamples: [{ franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' }],
  }),
  flow: Schema.String.annotate({
    description:
      'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    jsonSchemaExamples: ['ApproveOrder'],
  }),
  marketplaceOrderId: Schema.NullOr(Schema.String).annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  message: Schema.String.annotate({
    description: 'String with a message explaining the code returned in the response. ',
    jsonSchemaExamples: ['The order was integrated into VTEX successfully'],
  }),
  operationId: Schema.NullOr(Schema.String).annotate({
    description:
      'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
    jsonSchemaExamples: ['1234567'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Boolean that indicates if the response is successful or not.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      accountName: 'grocery1',
      code: 'SOI003',
      errors: null,
      fields: null,
      flow: 'PlaceOrder',
      marketplaceOrderId: null,
      message: 'Order successfully enqueued',
      operationId: null,
      success: true,
    },
  ],
})

export type PickupInPointfranchise = Schema.Schema.Type<typeof PickupInPointfranchiseSchema>

export const UpdateOrderStatusRequestSchema = Schema.Struct({
  connectorEndpoint: Schema.String.annotate({
    description:
      "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
    jsonSchemaExamples: ['https://{{externalconnector.com}}/api/vtex'],
  }),
  connectorName: Schema.String.annotate({
    description:
      'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
    jsonSchemaExamples: ['connectorName'],
  }),
  marketplaceOrderId: Schema.String.annotate({
    description: "String that indicates the order's ID in the marketplace.",
    jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
  }),
  marketplaceOrderStatus: Schema.String.annotate({
    description:
      'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
    jsonSchemaExamples: ['new'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
      connectorName: 'Skyhub',
      marketplaceOrderId: '{{$guid}}',
      marketplaceOrderStatus: 'APPROVED',
    },
  ],
})

export type UpdateOrderStatusRequest = Schema.Schema.Type<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = Schema.Struct({
  CategoryTreeProcessingNotificationEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
      jsonSchemaExamples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
    }),
  ),
  categoryTreeEndPoint: Schema.String.annotate({
    description:
      'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
    jsonSchemaExamples: [
      'http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories',
    ],
  }),
  displayName: Schema.String.annotate({
    description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
    jsonSchemaExamples: ['Marketplace A'],
  }),
  mappingEndPoint: Schema.String.annotate({
    description: 'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
    jsonSchemaExamples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
  }),
  properties: Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['allowsRemap'].every((key) => key in input)))
    .annotate({ description: 'Refers to the `allowsRemap` property.' }),
})

export type VtexMapperRegistration = Schema.Schema.Type<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Service identifier.',
      jsonSchemaExamples: [7436],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service name.', jsonSchemaExamples: ['name'] }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Service price. The last two digits are the cents.',
      jsonSchemaExamples: [10],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service type.', jsonSchemaExamples: ['type'] }),
  ),
})

export type BundleItemsItem = Schema.Schema.Type<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['6'] }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of items of the SKU in the cart.',
    jsonSchemaExamples: [1],
  }),
  seller: Schema.String.annotate({
    description: 'ID of the seller registered in VTEX.',
    jsonSchemaExamples: ['01'],
  }),
})

export type FulfillmentItem = Schema.Schema.Type<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content referring to the customization requested by the customer.',
      jsonSchemaExamples: ['content-example'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attachment name.',
      jsonSchemaExamples: ['name-example'],
    }),
  ),
})

export type ItemAttachment = Schema.Schema.Type<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = Schema.Struct({
  clientProfileData: Schema.Struct({
    corporateDocument: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Corporate document, if the customer is a legal entity.',
        jsonSchemaExamples: ['12345678000100'],
      }),
    ),
    corporateName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Company name, if the customer is a legal entity.',
        jsonSchemaExamples: ['company-name'],
      }),
    ),
    corporatePhone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Corporate phone number, if the customer is a legal entity.',
        jsonSchemaExamples: ['+551100988887777'],
      }),
    ),
    document: Schema.String.annotate({
      description: 'Document number informed by the customer.',
      jsonSchemaExamples: ['123456789'],
    }),
    documentType: Schema.String.annotate({
      description: 'Type of the document informed by the customer.',
      jsonSchemaExamples: ['cpf'],
    }),
    email: Schema.String.annotate({
      description: "Customer's email address.",
      jsonSchemaExamples: ['customer@examplemail.com'],
    }),
    firstName: Schema.String.annotate({
      description: "Customer's first name.",
      jsonSchemaExamples: ['first-name'],
    }),
    isCorporate: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ description: '`true` if the customer is a legal entity.' }),
    lastName: Schema.String.annotate({
      description: "Customer's last name.",
      jsonSchemaExamples: ['last-name'],
    }),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's phone number.",
        jsonSchemaExamples: ['+55110988887777'],
      }),
    ),
    stateInscription: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'State inscription, if the customer is a legal entity.',
        jsonSchemaExamples: ['12345678'],
      }),
    ),
    tradeName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Trade name, if the customer is a legal entity.',
        jsonSchemaExamples: ['trade-name'],
      }),
    ),
  }).annotate({ description: "Customer's profile information." }),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        attachments: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description: 'Array containing information on attachments.',
          }),
        ),
        bundleItems: Schema.optionalKey(
          Schema.Array(BundleItemsItemSchema).annotate({
            description:
              'Information on services sold along with the SKU. Example: a gift package.',
          }),
        ),
        commission: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Comission.',
            jsonSchemaExamples: [0],
          }),
        ),
        freightCommission: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Freight comission.',
            jsonSchemaExamples: [0],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['123456789abc'] }),
        ),
        isGift: Schema.optionalKey(
          Schema.Boolean.annotate({ description: '`true` if the item is a gift.' }),
        ),
        itemsAttachment: Schema.optionalKey(
          Schema.Array(ItemAttachmentSchema).annotate({
            description: 'Attachments sold with the SKU.',
          }),
        ),
        measurementUnit: Schema.optionalKey(
          Schema.String.annotate({
            description: 'SKU measurement unit.',
            jsonSchemaExamples: ['g'],
          }),
        ),
        price: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
            jsonSchemaExamples: [2499],
          }),
        ),
        priceTags: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Price tag identifier.',
                  jsonSchemaExamples: ['1234abc-5678b-1234c'],
                }),
              ),
              isPercentual: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: '`true` if price tag value is applied through a percentage.',
                  jsonSchemaExamples: [false],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Price tag name.',
                  jsonSchemaExamples: ['discount@name-1234abc-5678b-1234c'],
                }),
              ),
              rawValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Price tag value.',
                  jsonSchemaExamples: [-12],
                }),
              ),
              value: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Price tag raw value.',
                  jsonSchemaExamples: [-1200],
                }),
              ),
            }),
          ).annotate({
            description:
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
          }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of the item.',
            jsonSchemaExamples: [1],
          }),
        ),
        seller: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID of the seller registered in VTEX.',
            jsonSchemaExamples: ['seller-example'],
          }),
        ),
        unitMultiplier: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU unit multiplier.',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ).annotate({ description: 'Array of objects containing data about each SKU in the cart.' }),
  ),
  marketingData: Schema.optionalKey(
    Schema.Struct({
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({
          description: 'UTM campaign',
          jsonSchemaExamples: ['Black friday'],
        }),
      ),
      utmMedium: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM medium.', jsonSchemaExamples: ['CPC'] }),
      ),
      utmSource: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM source.', jsonSchemaExamples: ['Facebook'] }),
      ),
      utmiCampaign: Schema.optionalKey(
        Schema.String.annotate({
          description: 'utmi_campaign (internal utm)',
          jsonSchemaExamples: ['utmi_campaign-exmaple'],
        }),
      ),
      utmiPage: Schema.optionalKey(
        Schema.String.annotate({
          description: 'utmi_page (internal utm)',
          jsonSchemaExamples: ['utmi_page-example'],
        }),
      ),
      utmiPart: Schema.optionalKey(
        Schema.String.annotate({
          description: 'utmi_part (internal utm)',
          jsonSchemaExamples: ['utmi_part-exmaple'],
        }),
      ),
    }).annotate({
      description:
        'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
    }),
  ),
  marketplaceOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the order in the marketplace.',
      jsonSchemaExamples: ['1138342255777-01'],
    }),
  ),
  marketplacePaymentValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
      jsonSchemaExamples: [2499],
    }),
  ),
  marketplaceServicesEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
      jsonSchemaExamples: ['https://marketplaceservicesendpoint.myvtex.com/'],
    }),
  ),
  openTextField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      jsonSchemaExamples: ['open-text-example'],
    }),
  ),
  paymentData: Schema.NullOr(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
    }),
  shippingData: Schema.optionalKey(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.Struct({
          addressId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Address ID.', jsonSchemaExamples: ['Home'] }),
          ),
          addressType: Schema.String.annotate({
            description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
            jsonSchemaExamples: ['residential'],
          }),
          city: Schema.String.annotate({
            description: 'City of the shipping address.',
            jsonSchemaExamples: ['Rio de Janeiro'],
          }),
          complement: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Complement to the shipping address in case it applies.',
              jsonSchemaExamples: ['3rd floor'],
            }),
          ),
          country: Schema.String.annotate({
            description: 'Three letter ISO code of the country of the shipping address.',
            jsonSchemaExamples: ['BRA'],
          }),
          geoCoordinates: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000'] })).annotate({
              description:
                'Array with two strings with geocoordinates, first latitude, then longitude.',
            }),
          ),
          neighborhood: Schema.String.annotate({
            description: 'Neighborhood of the shipping address.',
            jsonSchemaExamples: ['Botafogo'],
          }),
          number: Schema.String.annotate({
            description: 'Number of the building, house or apartment in the shipping address.',
            jsonSchemaExamples: ['300'],
          }),
          postalCode: Schema.String.annotate({
            description: 'Postal Code.',
            jsonSchemaExamples: ['12345-000'],
          }),
          receiverName: Schema.String.annotate({
            description: 'Name of the person who is going to receive the order.',
            jsonSchemaExamples: ['receiver-name'],
          }),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              jsonSchemaExamples: ['Grey building'],
            }),
          ),
          state: Schema.String.annotate({
            description: 'State of the shipping address.',
            jsonSchemaExamples: ['Rio de Janeiro'],
          }),
          street: Schema.String.annotate({
            description: 'Street of the shipping address.',
            jsonSchemaExamples: ['Praia de Botafogo'],
          }),
        }).annotate({ description: 'Shipping address.' }),
      ),
      logisticsInfo: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            deliveryWindow: Schema.optionalKey(
              Schema.Struct({
                endDateUtc: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Scheduled delivery window end date in UTC.',
                    jsonSchemaExamples: ['2016-04-20T12:00:00+00:00'],
                  }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Scheduled delivery window list price.',
                    jsonSchemaExamples: [10],
                  }),
                ),
                startDateUtc: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Scheduled delivery window start date in UTC.',
                    jsonSchemaExamples: ['2016-04-20T08:00:00+00:00'],
                  }),
                ),
              }).annotate({
                description:
                  'Scheduled delivery window information, in case it applies to the item.',
              }),
            ),
            itemIndex: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Index of the item in the `items` array, starting from 0.',
              jsonSchemaExamples: [0],
            }),
            lockTTL: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Logistics reservation waiting time.',
                jsonSchemaExamples: ['8d'],
              }),
            ),
            price: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Shipping price for the item. Does not account for the whole order's shipping price.",
              jsonSchemaExamples: [1099],
            }),
            selectedSla: Schema.String.annotate({
              description: 'Selected shipping option',
              jsonSchemaExamples: ['Express'],
            }),
            shippingEstimate: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Estimated time until delivery for the item.',
                jsonSchemaExamples: ['7d'],
              }),
            ),
          }),
        ).annotate({
          description: 'Array of objects containing logistics information of each item.',
        }),
      ),
      updateStatus: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
          jsonSchemaExamples: ['updated'],
        }),
      ),
    }).annotate({ description: 'Shipping information.' }),
  ),
})

export type OrderPlacement = Schema.Schema.Type<typeof OrderPlacementSchema>

export const SendCategoryMappingToVtexMapperSchema = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.Array(
      Schema.Struct({
        children: Schema.Array(
          Schema.Struct({
            children: Schema.NullOr(Schema.Array(Schema.Unknown))
              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
              .annotate({
                description:
                  'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
              }),
            id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1a'))).annotate({
              description: 'ID of the child  category in the marketplace.',
            }),
            name: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Kitchen')),
            ).annotate({ description: 'Name of the child  category in the marketplace.' }),
            specifications: Schema.Array(
              Schema.Struct({
                attributeName: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('Color')),
                ).annotate({ description: 'Name of the attribute sent as a specification.' }),
                attributeValues: Schema.Array(
                  Schema.Struct({
                    valueName: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Red')),
                    ).annotate({ description: 'Name of the value' }),
                  })
                    .pipe(Schema.withDecodingDefault(Effect.succeed({ valueName: 'Red' })))
                    .annotate({
                      description:
                        'Array of the multiple `valueNames` for the attribute specificied.',
                    }),
                )
                  .pipe(Schema.withDecodingDefault(Effect.succeed([{ valueName: 'Red' }])))
                  .annotate({ description: 'Values of the atttribute specified.' }),
                required: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                }),
              }).annotate({
                description: 'Specifications of children categories.',
                jsonSchemaExamples: [
                  {
                    attributeName: 'Color',
                    attributeValues: [{ valueName: 'Red' }],
                    required: true,
                  },
                ],
              }),
            )
              .pipe(
                Schema.withDecodingDefault(
                  Effect.succeed([
                    {
                      attributeName: 'Color',
                      attributeValues: [{ valueName: 'Red' }],
                      required: true,
                    },
                  ]),
                ),
              )
              .annotate({ description: 'Specifications for the Product or SKU' }),
          }),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
          .annotate({
            description:
              'Array with children categories in the marketplace, and their information.',
          }),
        id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
          description: 'ID of the parent category in the marketplace.',
        }),
        name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Appliances'))).annotate(
          { description: 'Name of the parent category in the marketplace.' },
        ),
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'Array with Marketplace parent categories and their information.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['id', 'name'].every((key) => key in input)))

export type SendCategoryMappingToVtexMapper = Schema.Schema.Type<
  typeof SendCategoryMappingToVtexMapperSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      affiliateId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MNF'))),
      sc: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        clientProfileData: Schema.optionalKey(
          Schema.Struct({
            corporateDocument: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate document, if the customer is a legal entity.',
              }),
            ),
            corporateName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Company name, if the customer is a legal entity.',
              }),
            ),
            corporatePhone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate phone number, if the customer is a legal entity.',
              }),
            ),
            customerClass: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
            ),
            document: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Document informed by the customer.',
                jsonSchemaExamples: ['12345678900'],
              }),
            ),
            documentType: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Type of the document informed by the customer.',
                jsonSchemaExamples: ['cpf'],
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Email address.',
                jsonSchemaExamples: ['clark.kent@example.com'],
              }),
            ),
            firstName: Schema.optionalKey(
              Schema.String.annotate({ description: 'First name.', jsonSchemaExamples: ['Clark'] }),
            ),
            isCorporate: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates whether the customer is a legal entity.',
              }),
            ),
            lastName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Last name.', jsonSchemaExamples: ['Kent'] }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Phone number.',
                jsonSchemaExamples: ['+552199999999'],
              }),
            ),
            profileCompleteOnLoading: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates whether profile is complete on loading.',
              }),
            ),
            profileErrorOnLoading: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Indicates whether profile presents error on loading.',
              }),
            ),
            stateInscription: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'State inscription, if the customer is a legal entity.',
              }),
            ),
            tradeName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Trade name, if the customer is a legal entity.',
              }),
            ),
          }).annotate({ description: "Customer's profile information." }),
        ),
        country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            jsonSchemaExamples: ['BRA'],
          }),
        ),
        geoCoordinates: Schema.Array(
          Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
        )
          .pipe(
            Schema.withDecodingDefault(Effect.succeed([-47.924747467041016, -15.832582473754883])),
          )
          .annotate({
            description:
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
          }),
        isCheckedIn: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'Indicates whether order is checked in.' }),
        items: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['1'] }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  jsonSchemaExamples: [1],
                }),
              ),
              seller: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  jsonSchemaExamples: ['1'],
                }),
              ),
            }),
          ).annotate({
            description:
              'Array containing information about the SKUs inside the cart to be simulated.',
          }),
        ),
        marketingData: Schema.Struct({
          coupon: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('free-shipping')),
          ).annotate({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          }),
          utmCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Black friday')),
          ).annotate({ description: 'UTM campaign' }),
          utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate(
            { description: 'UTM medium.' },
          ),
          utmSource: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Facebook')),
          ).annotate({ description: 'UTM source.' }),
          utmiCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')),
          ).annotate({ description: 'utmi_campaign (internal utm).' }),
          utmiPage: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_page-example')),
          ).annotate({ description: 'utmi_page (internal utm).' }),
          utmiPart: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_part-example')),
          ).annotate({ description: 'utmi_part (internal utm).' }),
        }).annotate({
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        }),
        postalCode: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Postal code.',
            jsonSchemaExamples: ['12345-000'],
          }),
        ),
        selectedSla: Schema.optionalKey(
          Schema.String.annotate({
            description: 'SLA selected by the customer.',
            jsonSchemaExamples: ['Normal'],
          }),
        ),
        storeId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Three letter ISO code of the country of the shipping address.',
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit.' }),
            ),
            offerings: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Array containing offering information.',
              }),
            ),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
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
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Identification of the responsible for the price tag.',
                    }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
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
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The quantity of the item the cart.',
              }),
            ),
            requestIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Request index information.',
              }),
            ),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(
              Schema.String.annotate({ description: 'The seller responsible for the SKU.' }),
            ),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier.' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the cart.' }),
      ),
      logisticsInfo: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Address ID.' }),
            ),
            deliveryChannels: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Delivery channel ID.' }),
                  ),
                }),
              ).annotate({ description: 'List of available delivery channels.' }),
            ),
            itemIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Index of item in items array.',
              }),
            ),
            itemMetadata: Schema.optionalKey(
              Schema.Struct({
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      assemblyOptions: Schema.optionalKey(
                        Schema.Struct({
                          composition: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Composition information.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Item ID.' }),
                          ),
                          inputValues: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Input values information.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Item name.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether the item is required.',
                            }),
                          ),
                        }).annotate({ description: 'Assembly options information.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                      seller: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Seller.' }),
                      ),
                    }),
                  ).annotate({
                    description: 'List of objects containing metadata on each item in the order.',
                  }),
                ),
              }).annotate({ description: 'Item metadata.' }),
            ),
            messages: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'Array containing an object for each message generated by our servers while processing the request.',
              }),
            ),
            pickupPoints: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Array containing pickup points information.',
              }),
            ),
            purchaseConditions: Schema.optionalKey(
              Schema.Struct({
                itemPurchaseConditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      seller: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Seller.' }),
                      ),
                      sellerChain: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                        }),
                      ),
                      slas: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            availableDeliveryWindows: Schema.optionalKey(
                              Schema.Struct({
                                endDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window ending day and time in UTC.',
                                  }),
                                ),
                                lisPrice: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window list price.',
                                  }),
                                ),
                                price: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window price.',
                                  }),
                                ),
                                startDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window starting day and time in UTC.',
                                  }),
                                ),
                                tax: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window tax.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'This object contains information about the delivery window available to the shopper.',
                              }),
                            ),
                            deliveryChannel: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Delivery channel.' }),
                            ),
                            deliveryIds: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  courierId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Courier ID.' }),
                                  ),
                                  courierName: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Courier name.' }),
                                  ),
                                  dockId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Warehouse ID.' }),
                                  ),
                                  quantity: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Quantity.',
                                    }),
                                  ),
                                  warehouseId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Warehouse ID.' }),
                                  ),
                                }),
                              ).annotate({ description: 'Information on each delivery ID.' }),
                            ),
                            deliveryWindow: Schema.optionalKey(
                              Schema.Struct({
                                endDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window ending day and time in UTC.',
                                  }),
                                ),
                                lisPrice: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window list price.',
                                  }),
                                ),
                                price: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window price.',
                                  }),
                                ),
                                startDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window starting day and time in UTC.',
                                  }),
                                ),
                                tax: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window tax.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'SLA ID.' }),
                            ),
                            listPrice: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'List price in cents.',
                              }),
                            ),
                            lockTTL: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'SLA name.' }),
                            ),
                            pickupDistance: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Pickup point distance.',
                              }),
                            ),
                            pickupPointId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Pickup point ID.',
                              }),
                            ),
                            pickupStoreInfo: Schema.optionalKey(
                              Schema.Struct({
                                additionalInfo: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Additional information.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.Struct({})).annotate({
                                    description: 'Address information.',
                                  }),
                                ),
                                dockId: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Corresponding dock ID.',
                                  }),
                                ),
                                friendlyName: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Friendly name.',
                                  }),
                                ),
                                isPickupStore: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'Indicates whether it is the pickup store.',
                                  }),
                                ),
                              }).annotate({ description: 'Information on the pickup store.' }),
                            ),
                            polygonName: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Polygon name.',
                              }),
                            ),
                            price: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Price in cents.',
                              }),
                            ),
                            shippingEstimate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                              }),
                            ),
                            shippingEstimateDate: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Shipping estimate date.',
                              }),
                            ),
                            tax: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Tax in cents.',
                              }),
                            ),
                            transitTime: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Transit time. For instance, "three business days" is represented as `3bd`.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Information on available SLAs.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'List of objects containing purchase condition information on each item in the order.',
                  }),
                ),
              }).annotate({ description: 'Purchase conditions information.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            selectedDeliveryChannel: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
              }),
            ),
            selectedSla: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Selected SLA. For example, `"normal"` or `"express"`.',
              }),
            ),
            shipsTo: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'List of countries that the item may be shipped to.',
              }),
            ),
            slas: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  availableDeliveryWindows: Schema.optionalKey(
                    Schema.Struct({
                      endDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window ending day and time in UTC.',
                        }),
                      ),
                      lisPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window starting day and time in UTC.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window tax.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'This object contains information about the delivery window available to the shopper.',
                    }),
                  ),
                  deliveryChannel: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Delivery channel.' }),
                  ),
                  deliveryIds: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        courierId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Courier ID.' }),
                        ),
                        courierName: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Courier name.' }),
                        ),
                        dockId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Warehouse ID.' }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity.',
                          }),
                        ),
                        warehouseId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Warehouse ID.' }),
                        ),
                      }),
                    ).annotate({ description: 'Information on each delivery ID.' }),
                  ),
                  deliveryWindow: Schema.optionalKey(
                    Schema.Struct({
                      endDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window ending day and time in UTC.',
                        }),
                      ),
                      lisPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window starting day and time in UTC.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window tax.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    }),
                  ),
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                  listPrice: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'List price in cents.',
                    }),
                  ),
                  lockTTL: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'SLA name.' })),
                  pickupDistance: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Pickup point distance.',
                    }),
                  ),
                  pickupPointId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                  ),
                  pickupStoreInfo: Schema.optionalKey(
                    Schema.Struct({
                      additionalInfo: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Additional information.',
                        }),
                      ),
                      address: Schema.optionalKey(
                        Schema.NullOr(Schema.Struct({})).annotate({
                          description: 'Address information.',
                        }),
                      ),
                      dockId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Corresponding dock ID.',
                        }),
                      ),
                      friendlyName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Friendly name.' }),
                      ),
                      isPickupStore: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether it is the pickup store.',
                        }),
                      ),
                    }).annotate({ description: 'Information on the pickup store.' }),
                  ),
                  polygonName: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price in cents.',
                    }),
                  ),
                  shippingEstimate: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                    }),
                  ),
                  shippingEstimateDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Shipping estimate date.',
                    }),
                  ),
                  tax: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax in cents.' }),
                  ),
                  transitTime: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Transit time. For instance, "three business days" is represented as `3bd`.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Information on available SLAs.' }),
            ),
            subscriptionData: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Subscription information.',
              }),
            ),
            totals: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Total ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Total name.' })),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total value.' }),
                  ),
                }),
              ).annotate({ description: 'Information on order totals.' }),
            ),
          }),
        ).annotate({
          description:
            'Array with logistics information on each item of the `items` array in the `orderForm`.',
        }),
      ),
      marketingData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          availableAccounts: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Available accounts.' }),
          ),
          availableAssociations: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Available associations.' }),
          ),
          availableTokens: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Available tokens.' }),
          ),
          giftCardMessages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Array of gift card messages.' }),
          ),
          giftCards: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Gift card information, if it applies to the order.',
            }),
          ),
          installmentOptions: Schema.optionalKey(
            Schema.Struct({
              bin: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Bin.' }),
              ),
              installments: Schema.optionalKey(
                Schema.Struct({
                  count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Count information.',
                    }),
                  ),
                  hasInterestRate: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether the payment has interest.',
                    }),
                  ),
                  interestRate: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Interest rate value.',
                    }),
                  ),
                  sellerMerchantInstallments: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description: 'Seller merchant installments information.',
                    }),
                  ),
                  total: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Value of the order without the interest rate. The value is shown without separating cents.',
                    }),
                  ),
                }).annotate({ description: 'Installments information.' }),
              ),
              paymentGroupName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Payment group name.' }),
              ),
              paymentName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Payment name.' }),
              ),
              paymentSystem: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Payment system identification.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total value assigned to this payment.',
                }),
              ),
            }).annotate({ description: 'Installment options information.' }),
          ),
          paymentSystems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                availablePayments: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Availability of payment.',
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description.' }),
                ),
                displayDocument: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a document is shown.',
                  }),
                ),
                dueDate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment due date.' }),
                ),
                groupName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment group name.' }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Payment system ID.',
                  }),
                ),
                isCustom: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates whether it is custom.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment system name.' }),
                ),
                requiresAuthentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a authentication is required.',
                  }),
                ),
                requiresDocument: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a document is required.',
                  }),
                ),
                stringId: Schema.optionalKey(Schema.String.annotate({ description: 'String ID.' })),
                template: Schema.optionalKey(Schema.String.annotate({ description: 'Template.' })),
                validator: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Payment system validator.',
                  }),
                ),
              }),
            ).annotate({ description: 'Information on payment systems.' }),
          ),
          payments: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Information on each payment.' }),
          ),
        }).annotate({ description: 'Payment data information.' }),
      ),
      postalCode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Postal Code.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
    }),
  ),
})

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456789'))),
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
    json: Schema.toStandardSchemaV1(SendCategoryMappingToVtexMapperSchema),
  })

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['accountName'] }) }),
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
    json: Schema.toStandardSchemaV1(VtexMapperRegistrationSchema),
  })

export const postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
        affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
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
    json: Schema.toStandardSchemaV1(EnqueueNewOrderRequestSchema),
    response: Schema.toStandardSchemaV1(DeliverybysellerSchema),
  },
)

export const putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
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
    json: Schema.toStandardSchemaV1(UpdateOrderStatusRequestSchema),
    response: Schema.toStandardSchemaV1(ApproveorderSchema),
  })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientProfileData: Schema.Struct({
        corporateDocument: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Corporate document, if the customer is a legal entity.',
            jsonSchemaExamples: ['12345678000100'],
          }),
        ),
        corporateName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Company name, if the customer is a legal entity.',
            jsonSchemaExamples: ['company-name'],
          }),
        ),
        corporatePhone: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Corporate phone number, if the customer is a legal entity.',
            jsonSchemaExamples: ['+551100988887777'],
          }),
        ),
        document: Schema.String.annotate({
          description: 'Document informed by the customer. Validation depends on the country.',
          jsonSchemaExamples: ['123456789'],
        }),
        documentType: Schema.String.annotate({
          description: 'Type of the document informed by the customer.',
          jsonSchemaExamples: ['cpf'],
        }),
        email: Schema.String.annotate({
          description: "Customer's email address.",
          jsonSchemaExamples: ['customer@examplemail.com'],
        }),
        firstName: Schema.String.annotate({
          description: "Customer's first name.",
          jsonSchemaExamples: ['first-name'],
        }),
        isCorporate: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: '`true` if the customer is a legal entity.',
            jsonSchemaExamples: [false],
          }),
        ),
        lastName: Schema.String.annotate({
          description: "Customer's last name.",
          jsonSchemaExamples: ['last-name'],
        }),
        phone: Schema.optionalKey(
          Schema.String.annotate({
            description: "Customer's phone number.",
            jsonSchemaExamples: ['+55110988887777'],
          }),
        ),
        stateInscription: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'State inscription, if the customer is a legal entity.',
            jsonSchemaExamples: ['12345678'],
          }),
        ),
        tradeName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Trade name, if the customer is a legal entity.',
            jsonSchemaExamples: ['trade-name'],
          }),
        ),
      }).annotate({ description: "Customer's profile information." }),
      isCreatedAsync: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
          jsonSchemaExamples: [false],
        }),
      ),
      items: Schema.Array(
        Schema.Struct({
          attachments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array containing information on attachments.',
            }),
          ),
          bundleItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Service identifier.',
                    jsonSchemaExamples: [1034],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Service name.',
                    jsonSchemaExamples: ['name-example'],
                  }),
                ),
                price: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Service price. The last two digits are the cents.',
                    jsonSchemaExamples: [199],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Service type.',
                    jsonSchemaExamples: ['type-example'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Information on services sold along with the SKU. Example: a gift package.',
            }),
          ),
          commission: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Comission.',
              jsonSchemaExamples: [10],
            }),
          ),
          freightCommission: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Freight comission',
              jsonSchemaExamples: [10],
            }),
          ),
          id: Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['123'] }),
          isGift: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates whether the order is a gift.',
          }),
          itemAttachment: Schema.optionalKey(
            Schema.Struct({
              content: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Content referring to the customization requested by the customer.',
                  jsonSchemaExamples: ['content-example'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Attachment name.',
                  jsonSchemaExamples: ['name-example'],
                }),
              ),
            }).annotate({ description: 'Item attachment.' }),
          ),
          measurementUnit: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SKU measurement unit.',
              jsonSchemaExamples: ['g'],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
              jsonSchemaExamples: [2499],
            }),
          ),
          priceTags: Schema.Array(
            Schema.Struct({
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Price tag identifier.',
                  jsonSchemaExamples: ['1234abc-5678b-1234c'],
                }),
              ),
              isPercentual: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description: '`true` if price tag value is applied through a percentage.',
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Price tag name.',
                  jsonSchemaExamples: ['discount@name-1234abc-5678b-1234c'],
                }),
              ),
              rawValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Price tag value.',
                  jsonSchemaExamples: [-12],
                }),
              ),
              value: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Price tag raw value.',
                  jsonSchemaExamples: [-1200],
                }),
              ),
            }),
          ).annotate({
            description:
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
          }),
          quantity: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The quantity of items of this specific SKU in the cart to be simulated.',
            jsonSchemaExamples: [1],
          }),
          seller: Schema.String.annotate({
            description:
              'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
            jsonSchemaExamples: ['1'],
          }),
          unitMultiplier: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'SKU unit multiplier.',
              jsonSchemaExamples: [1],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
      ).annotate({
        description: "Array of objects containing information on each of the order's items.",
      }),
      marketingData: Schema.optionalKey(
        Schema.Struct({
          utmCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description: 'UTM campaign',
              jsonSchemaExamples: ['Black friday'],
            }),
          ),
          utmMedium: Schema.optionalKey(
            Schema.String.annotate({ description: 'UTM medium.', jsonSchemaExamples: ['CPC'] }),
          ),
          utmSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'UTM source.',
              jsonSchemaExamples: ['Facebook'],
            }),
          ),
          utmiCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description: 'utmi_campaign (internal utm)',
              jsonSchemaExamples: ['utmi_campaign-exmaple'],
            }),
          ),
          utmiPage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'utmi_page (internal utm)',
              jsonSchemaExamples: ['utmi_page-example'],
            }),
          ),
          utmiPart: Schema.optionalKey(
            Schema.String.annotate({
              description: 'utmi_part (internal utm)',
              jsonSchemaExamples: ['utmi_part-exmaple'],
            }),
          ),
        }),
      ),
      marketplaceOrderId: Schema.String.annotate({
        description: 'ID of the order in the marketplace.',
        jsonSchemaExamples: ['123456789'],
      }),
      marketplacePaymentValue: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Value of the payment made to the marketplace.',
        jsonSchemaExamples: [100],
      }),
      marketplaceServicesEndpoint: Schema.String.annotate({
        description:
          'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
        jsonSchemaExamples: ['https://exampleseller.marketplaceservices.com'],
      }),
      openTextField: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          jsonSchemaExamples: ['open-text-example'],
        }),
      ),
      paymentData: Schema.NullOr(Schema.Struct({}))
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
        }),
      shippingData: Schema.Struct({
        address: Schema.optionalKey(
          Schema.Struct({
            addressId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address ID.', jsonSchemaExamples: ['Home'] }),
            ),
            addressType: Schema.String.annotate({
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
              jsonSchemaExamples: ['residential'],
            }),
            city: Schema.String.annotate({
              description: 'City of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
            complement: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Complement to the shipping address in case it applies.',
                jsonSchemaExamples: ['3rd floor'],
              }),
            ),
            country: Schema.String.annotate({
              description: 'Three letter ISO code of the country of the shipping address.',
              jsonSchemaExamples: ['BRA'],
            }),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000'] })).annotate({
                description:
                  'Array with two strings with geocoordinates, first latitude, then longitude.',
              }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Neighborhood of the shipping address.',
                jsonSchemaExamples: ['Botafogo'],
              }),
            ),
            number: Schema.String.annotate({
              description: 'Number of the building, house or apartment in the shipping address.',
              jsonSchemaExamples: ['300'],
            }),
            postalCode: Schema.String.annotate({
              description: 'Postal Code. Validation depends on the country.',
              jsonSchemaExamples: ['12345000'],
            }),
            receiverName: Schema.String.annotate({
              description: 'Name of the person who is going to receive the order.',
              jsonSchemaExamples: ['receiver-name'],
            }),
            reference: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                jsonSchemaExamples: ['Grey building'],
              }),
            ),
            state: Schema.String.annotate({
              description: 'State of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
            street: Schema.String.annotate({
              description: 'Street of the shipping address.',
              jsonSchemaExamples: ['Praia de Botafogo'],
            }),
          }).annotate({ description: 'Shipping address.' }),
        ),
        logisticsInfo: Schema.Array(
          Schema.Struct({
            deliveryWindow: Schema.Struct({
              endDateUtc: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery window ending day and time in UTC.',
                  jsonSchemaExamples: ['2021-07-13T23:59:59+00:00'],
                }),
              ),
              lisPrice: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ description: 'Delivery window list price.' }),
              price: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ description: 'Delivery window price.' }),
              startDateUtc: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery window starting day and time in UTC.',
                  jsonSchemaExamples: ['2021-07-13T00:00:00+00:00'],
                }),
              ),
              tax: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ description: 'Delivery window tax.' }),
            }).annotate({
              description:
                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
            }),
            itemIndex: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Index of the item in the `items` array, starting from 0.',
              jsonSchemaExamples: [0],
            }),
            lockTTL: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Logistics reservation waiting time.',
                jsonSchemaExamples: ['8d'],
              }),
            ),
            price: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Shipping price for the item. Does not account for the whole order's shipping price.",
              jsonSchemaExamples: [1099],
            }),
            selectedSla: Schema.String.annotate({
              description: 'Selected shipping option',
              jsonSchemaExamples: ['Express'],
            }),
            shippingEstimate: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Estimated time until delivery for the item.',
                jsonSchemaExamples: ['7d'],
              }),
            ),
          }),
        ).annotate({
          description: 'Array of objects containing logistics information of each item.',
        }),
        updateStatus: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            jsonSchemaExamples: ['updated'],
          }),
        ),
      }).annotate({ description: 'Shipping information.' }),
    }),
  ),
})

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
        ),
        environment: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
        ),
        orderId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MKP-123'))),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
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
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceOrderId: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('123')),
        ).annotate({
          description:
            'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        }),
      }),
    ),
  })

export const postFulfillmentEndpointPvtOrderFormsSimulationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fulfillmentEndpoint: Schema.String.annotate({
        jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          jsonSchemaExamples: ['USA'],
        }),
      ),
      geoCoordinates: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000000'] })).annotate({
          description:
            'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(FulfillmentItemSchema).annotate({
          description: 'Array containing the cart items.',
        }),
      ),
      postalCode: Schema.String.annotate({
        description:
          'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        jsonSchemaExamples: ['12345678'],
      }),
      sc: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          jsonSchemaExamples: ['1'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String.annotate({
        description:
          'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
        jsonSchemaExamples: ['BRA'],
      }),
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'SKU ID', jsonSchemaExamples: ['2000037'] }),
          listPrice: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
            jsonSchemaExamples: [67203],
          }),
          measurementUnit: Schema.String.annotate({
            description: 'SKU’s measurement unit.',
            jsonSchemaExamples: ['un'],
          }),
          merchantName: Schema.String.annotate({
            description:
              'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
            jsonSchemaExamples: ['mySeller1'],
          }),
          offerings: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Service ID.', jsonSchemaExamples: ['5'] }),
              name: Schema.String.annotate({
                description: 'Service name.',
                jsonSchemaExamples: ['1 year warranty'],
              }),
              price: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Service price. The last two digits are the cents.',
                jsonSchemaExamples: [10000],
              }),
              type: Schema.String.annotate({
                description: 'Type of the service.',
                jsonSchemaExamples: ['Warranty'],
              }),
            }).annotate({
              description:
                'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            }),
          ).annotate({
            description:
              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            jsonSchemaExamples: [
              [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
            ],
          }),
          price: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
            jsonSchemaExamples: [67203],
          }),
          priceTags: Schema.Array(
            Schema.String.annotate({
              description: 'Promotions applied to the SKU.',
              jsonSchemaExamples: ['promotion 1'],
            }),
          ).annotate({ description: 'List with the promotions applied to the SKU.' }),
          priceValidUntil: Schema.NullOr(Schema.String).annotate({
            description:
              'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
            jsonSchemaExamples: ['2014-03-01T22:58:28.143'],
          }),
          quantity: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
              jsonSchemaExamples: [1],
            }),
          requestIndex: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Position of this item in the original array (request).',
            jsonSchemaExamples: [0],
          }),
          seller: Schema.String.annotate({
            description:
              'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
            jsonSchemaExamples: ['1'],
          }),
          unitMultiplier: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU unit multiplier. The default value is 1.',
            jsonSchemaExamples: [1],
          }),
        }).annotate({ description: 'Contains the data about each SKU in the cart.' }),
      ).annotate({
        description: 'Contains the data about each SKU in the cart.',
        jsonSchemaExamples: [
          [
            {
              id: '2000037',
              listPrice: 67203,
              measurementUnit: 'un',
              merchantName: 'mySeller1',
              offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
              price: 67203,
              priceTags: [],
              priceValidUntil: '2014-03-01T22:58:28.143',
              quantity: 1,
              requestIndex: 0,
              seller: '1',
              unitMultiplier: 1,
            },
          ],
        ],
      }),
      logisticsInfo: Schema.Array(
        Schema.Struct({
          deliveryChannels: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description:
                  'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                jsonSchemaExamples: ['pickup-in-point'],
              }),
              stockBalance: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Stock balance for the channel type selected in the previous field.',
                jsonSchemaExamples: [20],
              }),
            }).annotate({
              description: 'Object containing ID and stockbalance of each delivery channel.',
              jsonSchemaExamples: [{ id: 'delivery', stockBalance: 179 }],
            }),
          ).annotate({
            description: 'Array contains the stock balance for each channel.',
            jsonSchemaExamples: [
              [
                { id: 'delivery', stockBalance: 179 },
                { id: 'pickup-in-point', stockBalance: 20 },
              ],
            ],
          }),
          itemIndex: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
            jsonSchemaExamples: [0],
          }),
          quantity: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
            jsonSchemaExamples: [1],
          }),
          shipsTo: Schema.Array(
            Schema.String.annotate({
              description: 'Array of country codes',
              jsonSchemaExamples: ['BRA'],
            }),
          ).annotate({
            description: 'ISO 3-digit code of the countries to where the SKU is delivered.',
            jsonSchemaExamples: [['BRA', 'BOL']],
          }),
          slas: Schema.Array(
            Schema.Struct({
              availableDeliveryWindows: Schema.Array(
                Schema.Struct({
                  endDateUtc: Schema.String.annotate({
                    description: 'End date of the delivery window.',
                    jsonSchemaExamples: ['2013-02-04T13:00:00+00:00'],
                  }),
                  price: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Extra price for scheduled delivery. The last two digits are the cents.',
                    jsonSchemaExamples: [0],
                  }),
                  startDateUtc: Schema.String.annotate({
                    description: 'Start date of the delivery window.',
                    jsonSchemaExamples: ['2013-02-04T08:00:00+00:00'],
                  }),
                }).annotate({
                  description: 'Object with delivery windows information.',
                  jsonSchemaExamples: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                }),
              ).annotate({
                description: 'Contains the delivery windows available for the SLA.',
                jsonSchemaExamples: [
                  [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2014-02-04T13:00:00+00:00',
                      price: 100,
                      startDateUtc: '2014-02-04T08:00:00+00:00',
                    },
                  ],
                ],
              }),
              deliveryChannel: Schema.String.annotate({
                description:
                  'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                jsonSchemaExamples: ['pickup-in-point'],
              }),
              id: Schema.String.annotate({
                description: 'Identifier of the delivery method.',
                jsonSchemaExamples: ['Curbside pickup'],
              }),
              name: Schema.String.annotate({
                description: 'Name of the delivery method.',
                jsonSchemaExamples: ['Curbside pickup'],
              }),
              pickupStoreInfo: Schema.NullOr(
                Schema.Struct({
                  additionalInfo: Schema.String.annotate({
                    description: 'Description or extra information about the pickup point.',
                    jsonSchemaExamples: ['Pick up your order at the cashier.'],
                  }),
                  address: Schema.Struct({
                    addressId: Schema.String.annotate({
                      description: 'Identifies the pickup point.',
                      jsonSchemaExamples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                    }),
                    addressType: Schema.String.annotate({
                      description: 'The possible value is pickup.',
                      jsonSchemaExamples: ['pickup'],
                    }),
                    city: Schema.String.annotate({
                      description: "Pickup point's city.",
                      jsonSchemaExamples: ['Rio de Janeiro'],
                    }),
                    complement: Schema.String.annotate({
                      description: 'Complement of the pickup point address.',
                      jsonSchemaExamples: ['2nd floor'],
                    }),
                    country: Schema.String.annotate({
                      description:
                        '3-digit ISO code of the country where the pickup point is located.',
                      jsonSchemaExamples: ['BRA'],
                    }),
                    geoCoordinates: Schema.Array(
                      Schema.Number.annotate({
                        description: 'Contains the geographic coordinates of the pickup point.',
                        jsonSchemaExamples: [25.401705],
                      }),
                    ).annotate({
                      description: 'Contains the geographic coordinates of the pickup point.',
                      jsonSchemaExamples: [[-49.334934, 25.401705]],
                    }),
                    neighborhood: Schema.String.annotate({
                      description: 'Neighborhood where the pickup point is located.',
                      jsonSchemaExamples: ['Botafogo'],
                    }),
                    number: Schema.String.annotate({
                      description: 'Address number of the pickup point.',
                      jsonSchemaExamples: ['100'],
                    }),
                    postalCode: Schema.String.annotate({
                      description:
                        'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                      jsonSchemaExamples: ['82320-040'],
                    }),
                    receiverName: Schema.NullOr(Schema.String).annotate({
                      description:
                        'Name of the person who will receive the product. May be sent as `null`.',
                      jsonSchemaExamples: ['Juliana'],
                    }),
                    reference: Schema.NullOr(Schema.String).annotate({
                      description: 'A reference for the pickup point address. ',
                      jsonSchemaExamples: ['Right next to the Unicorn statue.'],
                    }),
                    state: Schema.String.annotate({
                      description: "Pickup point's state.",
                      jsonSchemaExamples: ['RJ'],
                    }),
                    street: Schema.String.annotate({
                      description: 'Street where the pickup point is located.',
                      jsonSchemaExamples: ['Rua Praia de Botafogo'],
                    }),
                  }).annotate({
                    description: 'Address data of the pickup point.',
                    jsonSchemaExamples: [
                      {
                        addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                        addressType: 'pickup',
                        city: 'Curitiba',
                        complement: 'Loja 10',
                        country: 'BRA',
                        geoCoordinates: [49.334934, 25.401705],
                        neighborhood: 'Santa Felicidade',
                        number: '100',
                        postalCode: '82320-040',
                        receiverName: 'Juliana',
                        reference: 'Right next to the Unicorn statue.',
                        state: 'PR',
                        street: 'Rua Domingos Strapasson',
                      },
                    ],
                  }),
                  friendlyName: Schema.String.annotate({
                    description: 'Friendly name of the pickup point.',
                    jsonSchemaExamples: ['Store ABC'],
                  }),
                  isPickupStore: Schema.Boolean.annotate({
                    description: '`true` if it is a pickup point.',
                    jsonSchemaExamples: [true],
                  }),
                }),
              ).annotate({
                description:
                  'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                jsonSchemaExamples: [
                  {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: 'Juliana',
                      reference: 'Right next to the Unicorn statue.',
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                ],
              }),
              price: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Delivery price. The two last digits are the cents.',
                jsonSchemaExamples: [846],
              }),
              shippingEstimate: Schema.String.annotate({
                description:
                  'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                jsonSchemaExamples: ['19bd'],
              }),
            }).annotate({
              description: 'Object with delivery methods information.',
              jsonSchemaExamples: [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: 'Juliana',
                      reference: 'Right next to the Unicorn statue.',
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
            }),
          ).annotate({
            description: 'Contains the available delivery methods.',
            jsonSchemaExamples: [
              [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: 'Juliana',
                      reference: 'Right next to the Unicorn statue.',
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
            ],
          }),
          stockBalance: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Stock balance of the SKU.',
            jsonSchemaExamples: [199],
          }),
        }).annotate({
          description: 'An explanation about the purpose of this instance.',
          jsonSchemaExamples: [
            {
              deliveryChannels: [
                { id: 'delivery', stockBalance: 179 },
                { id: 'pickup-in-point', stockBalance: 20 },
              ],
              itemIndex: 0,
              quantity: 1,
              shipsTo: ['BRA'],
              slas: [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: null,
                      reference: null,
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
              stockBalance: 199,
            },
          ],
        }),
      ).annotate({
        description:
          'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
        jsonSchemaExamples: [
          [
            {
              deliveryChannels: [
                { id: 'delivery', stockBalance: 179 },
                { id: 'pickup-in-point', stockBalance: 20 },
              ],
              itemIndex: 0,
              quantity: 1,
              shipsTo: ['BRA'],
              slas: [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: null,
                      reference: null,
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
              stockBalance: 199,
            },
          ],
        ],
      }),
      postalCode: Schema.String.annotate({
        description:
          'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        jsonSchemaExamples: ['80250000'],
      }),
    }).annotate({
      description: 'Expected response body of fulfillment simulation',
      jsonSchemaExamples: [
        {
          country: 'BRA',
          items: [
            {
              id: '2000037',
              listPrice: 67203,
              measurementUnit: 'un',
              merchantName: 'mySeller1',
              offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
              price: 67203,
              priceTags: [],
              priceValidUntil: '2014-03-01T22:58:28.143',
              quantity: 1,
              requestIndex: 0,
              seller: '1',
              unitMultiplier: 1,
            },
          ],
          logisticsInfo: [
            {
              deliveryChannels: [
                { id: 'delivery', stockBalance: 179 },
                { id: 'pickup-in-point', stockBalance: 20 },
              ],
              itemIndex: 0,
              quantity: 1,
              shipsTo: ['BRA'],
              slas: [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: 'Juliana',
                      reference: 'Next to the unicorn statue',
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
              stockBalance: 199,
            },
          ],
          postalCode: '80250000',
        },
      ],
    }),
  ),
})

export const postFulfillmentEndpointPvtOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fulfillmentEndpoint: Schema.String.annotate({
        jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-length': Schema.String.annotate({ jsonSchemaExamples: ['2183'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['VTEX key="appKey" token="appToken"'],
      }),
      'x-vtex-api-appkey': Schema.String.annotate({ jsonSchemaExamples: ['appKey'] }),
      'x-vtex-api-apptoken': Schema.String.annotate({ jsonSchemaExamples: ['appToken'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'accept-enconding': Schema.String.annotate({ jsonSchemaExamples: ['gzip, deflate'] }),
      'x-vtex-operation-id': Schema.String.annotate({
        jsonSchemaExamples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'],
      }),
      'x-forwarded-proto': Schema.String.annotate({ jsonSchemaExamples: ['https'] }),
      'x-forwarded-for': Schema.String.annotate({
        jsonSchemaExamples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'],
      }),
      'x-vtex-cache-client-bypass': Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      traceparent: Schema.String.annotate({
        jsonSchemaExamples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderPlacementSchema),
})

export const postFulfillmentEndpointPvtOrdersOrderIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fulfillmentEndpoint: Schema.String.annotate({
        jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
      }),
      orderId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1138342255777-01')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceOrderId: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('1138342255777-01')),
      ).annotate({
        description:
          'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      }),
    }),
  ),
})

export const postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fulfillmentEndpoint: Schema.String.annotate({
        jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
      }),
      sellerOrderId: Schema.String.annotate({ jsonSchemaExamples: ['00-1268540501456-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceOrderId: Schema.String.annotate({
        description:
          'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
        jsonSchemaExamples: ['1138342255777-01'],
      }),
    }),
  ),
})

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceServicesEndpoint: Schema.String.annotate({
          jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        reason: Schema.String.annotate({
          description: "Insert here the reason for the order's cancellation.",
          jsonSchemaExamples: ['Product is unavailable'],
        }),
      }),
    ),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceServicesEndpoint: Schema.String.annotate({
          jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        courier: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Courier, if available on invoice.',
            jsonSchemaExamples: ['courier-example'],
          }),
        ),
        invoiceNumber: Schema.String.annotate({
          description: 'Invoice number',
          jsonSchemaExamples: ['NFe-00002'],
        }),
        invoiceValue: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Invoice value.',
            jsonSchemaExamples: [6000],
          }),
        ),
        issuanceDate: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Issuance date.',
            jsonSchemaExamples: ['2021-05-21T10:00:00'],
          }),
        ),
        items: Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['6'] }),
            price: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Price of the item.',
              jsonSchemaExamples: [5500],
            }),
            quantity: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Quantity of items of the SKU in the cart.',
              jsonSchemaExamples: [1],
            }),
          }).annotate({ description: '' }),
        ).annotate({ description: 'Array containing the order items.' }),
        trackingNumber: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Tracking number.',
            jsonSchemaExamples: ['12345678abc'],
          }),
        ),
        trackingUrl: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Tracking URL.',
            jsonSchemaExamples: ['https://courier-example.com/tracking'],
          }),
        ),
        type: Schema.String.annotate({
          description:
            'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
          jsonSchemaExamples: ['Output'],
        }),
      }),
    ),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceServicesEndpoint: Schema.String.annotate({
          jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
        invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        courier: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Courier.',
            jsonSchemaExamples: ['courier-example'],
          }),
        ),
        dispatchedDate: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Date of order dispatch.',
            jsonSchemaExamples: ['2021-06-09'],
          }),
        ),
        trackingNumber: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Tracking number.',
            jsonSchemaExamples: ['12345678abc'],
          }),
        ),
        trackingUrl: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Tracking URL.',
            jsonSchemaExamples: ['https://courier-example.com/tracking'],
          }),
        ),
      }),
    ),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceServicesEndpoint: Schema.String.annotate({
          jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
        invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        events: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'City where the event ocurred.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
              ),
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Date when event ocurred.',
                  jsonSchemaExamples: ['2021-03-16'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Description of the event.',
                  jsonSchemaExamples: ['Order delivered.'],
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'State where the event ocurred.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
              ),
            }),
          ).annotate({
            description: 'Array containing information on each tracking event received.',
          }),
        ),
        isDelivered: Schema.Boolean.annotate({
          description: 'Indicates if order has been delivered. `false` if it is in transit.',
          jsonSchemaExamples: [true],
        }),
      }),
    ),
  })
