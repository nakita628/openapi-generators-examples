import { Effect, Schema } from 'effect'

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
})
  .annotate({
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
  .annotate({ identifier: 'Approveorder' })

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
})
  .annotate({
    description:
      "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  })
  .annotate({ identifier: 'ClientProfileData' })

export type ClientProfileData = Schema.Schema.Type<typeof ClientProfileDataSchema>

export const FieldsSchema = Schema.Struct({
  marketplacePaymentMethod: Schema.String.annotate({
    description: "String with field's key and value.",
    jsonSchemaExamples: ['credit card'],
  }),
})
  .annotate({
    description:
      'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
    jsonSchemaExamples: [{ marketplacePaymentMethod: 'credit card' }],
  })
  .annotate({ identifier: 'Fields' })

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const CustomAppSchema = Schema.Struct({
  fields: FieldsSchema,
  id: Schema.String.annotate({ description: "App's ID.", jsonSchemaExamples: ['ID'] }),
  major: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer with the major version of the app. Optional, defaulting to one.',
    jsonSchemaExamples: [1],
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        fields: { marketplacePaymentMethod: 'credit card' },
        id: 'marketplace-integration',
        major: 1,
      },
    ],
  })
  .annotate({ identifier: 'CustomApp' })

export type CustomApp = Schema.Schema.Type<typeof CustomAppSchema>

export const CustomDataSchema = Schema.Struct({
  customApps: Schema.Array(CustomAppSchema).annotate({ description: '' }),
})
  .annotate({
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
  .annotate({ identifier: 'CustomData' })

export type CustomData = Schema.Schema.Type<typeof CustomDataSchema>

export const DeliveryIdsSchema = Schema.Struct({
  warehouseId: Schema.String.annotate({
    description:
      'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
    jsonSchemaExamples: ['AR1'],
  }),
})
  .annotate({
    description:
      'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
    jsonSchemaExamples: [{ warehouseId: 'AR1' }],
  })
  .annotate({ identifier: 'DeliveryIds' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Deliverybyfranchiseseller' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Deliverybyseller' })

export type Deliverybyseller = Schema.Schema.Type<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = Schema.Struct({
  paymentMethods: Schema.Array(Schema.String).annotate({
    description:
      'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
    jsonSchemaExamples: [['creditCardPaymentGroup']],
  }),
})
  .annotate({
    description:
      'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
    jsonSchemaExamples: [{ paymentMethods: ['creditCardPaymentGroup'] }],
  })
  .annotate({ identifier: 'UserPaymentInfo' })

export type UserPaymentInfo = Schema.Schema.Type<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = Schema.Struct({ userPaymentInfo: UserPaymentInfoSchema })
  .annotate({
    description: "Object with the order's billing data.",
    jsonSchemaExamples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }],
  })
  .annotate({ identifier: 'InvoiceData' })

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
})
  .annotate({ jsonSchemaExamples: [{ id: '1', price: 975, quantity: 1 }] })
  .annotate({ identifier: 'Item' })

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
})
  .annotate({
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
  .annotate({ identifier: 'LogisticsInfo' })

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
})
  .annotate({
    description:
      'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  })
  .annotate({ identifier: 'GeoCoordinates' })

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
})
  .annotate({
    description:
      'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  })
  .annotate({ identifier: 'SelectedAddress' })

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
}).annotate({ identifier: 'ShippingData' })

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
})
  .annotate({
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
  .annotate({ identifier: 'EnqueueNewOrderRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Pickup-in-point' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Pickup-in-pointfranchise' })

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
})
  .annotate({
    jsonSchemaExamples: [
      {
        connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
        connectorName: 'Skyhub',
        marketplaceOrderId: '{{$guid}}',
        marketplaceOrderStatus: 'APPROVED',
      },
    ],
  })
  .annotate({ identifier: 'UpdateOrderStatusRequest' })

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
}).annotate({ identifier: 'VtexMapperRegistration' })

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
}).annotate({ identifier: 'bundleItemsItem' })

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
}).annotate({ identifier: 'fulfillmentItem' })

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
}).annotate({ identifier: 'itemAttachment' })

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
}).annotate({ identifier: 'orderPlacement' })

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
)
  .check(Schema.makeFilter((input) => ['id', 'name'].every((key) => key in input)))
  .annotate({ identifier: 'sendCategoryMappingToVtexMapper' })

export type SendCategoryMappingToVtexMapper = Schema.Schema.Type<
  typeof SendCategoryMappingToVtexMapperSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
