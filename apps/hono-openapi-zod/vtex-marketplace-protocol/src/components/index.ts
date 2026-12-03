import * as z from 'zod'

export const ApproveorderSchema = z
  .object({
    accountName: z
      .string()
      .nullable()
      .meta({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
    code: z
      .string()
      .meta({
        description:
          'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
        examples: ['SOI001'],
      }),
    errors: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                examples: ['FMT005'],
              }),
            description: z
              .string()
              .meta({
                description:
                  'String containing the error message/description returned by the source.',
                examples: ['Message describing the error.'],
              }),
            source: z
              .string()
              .meta({
                description:
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                examples: ['Fulfillment'],
              }),
          })
          .meta({
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          }),
      )
      .nullable()
      .meta({ description: 'List with errors related to the response, if there is any.' }),
    fields: z
      .object({
        fields: z
          .object({
            franchiseOrderId: z
              .string()
              .meta({
                description:
                  "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                examples: ['432874921387409182347'],
              })
              .exactOptional(),
            mainOrderId: z
              .string()
              .meta({
                description: 'String with the order’s ID inside the main seller account in VTEX.',
                examples: ['MKP-123456789'],
              }),
          })
          .meta({
            examples: [{ franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' }],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        examples: [{ franchiseOrderId: '38475934875' }],
      }),
    flow: z
      .string()
      .meta({
        description:
          'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
        examples: ['ApproveOrder'],
      }),
    marketplaceOrderId: z
      .string()
      .nullable()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    message: z
      .string()
      .meta({
        description: 'String with a message explaining the code returned in the response.',
        examples: ['The order was integrated into VTEX successfully'],
      }),
    operationId: z
      .string()
      .nullable()
      .meta({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Boolean that indicates if the response is successful or not.',
        examples: [true],
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'Approveorder' })

export type Approveorder = z.infer<typeof ApproveorderSchema>

export const ClientProfileDataSchema = z
  .object({
    corporateDocument: z
      .string()
      .nullable()
      .meta({
        description: 'String with the company’s document number, in case of corporate orders.',
        examples: ['99999999999'],
      }),
    corporateName: z
      .string()
      .nullable()
      .meta({
        description: 'String with the company’s name, in case of corporate orders.',
        examples: ['The Witcher Inc.'],
      }),
    corporatePhone: z
      .string()
      .nullable()
      .meta({
        description: 'String with the company’s phone number, in case of corporate orders.',
        examples: ['99999999999'],
      }),
    document: z
      .string()
      .meta({
        description: 'String with the customer’s document number.',
        examples: ['99999999999'],
      }),
    email: z
      .string()
      .meta({ description: "String with the customer's email.", examples: ['cirilla@cintra.com'] }),
    firstName: z
      .string()
      .meta({ description: "String with the customer's first name.", examples: ['Cirilla'] }),
    lastName: z
      .string()
      .meta({ description: 'String with the customer’s surname.', examples: ['Cintra'] }),
    phone: z
      .string()
      .meta({ description: 'String with the customer’s phone number.', examples: ['99999999999'] }),
    stateInscription: z
      .string()
      .nullable()
      .meta({
        description: 'String with the company’s state registration, in case of corporate orders.',
        examples: ['99999999999'],
      }),
    tradeName: z
      .string()
      .nullable()
      .meta({
        description: 'String with the company’s fantasy name, in case of corporate orders.',
        examples: ['The Witcher'],
      }),
  })
  .meta({
    description:
      "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  })
  .meta({ ref: 'ClientProfileData' })

export type ClientProfileData = z.infer<typeof ClientProfileDataSchema>

export const FieldsSchema = z
  .object({
    marketplacePaymentMethod: z
      .string()
      .meta({ description: "String with field's key and value.", examples: ['credit card'] }),
  })
  .meta({
    description:
      'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
    examples: [{ marketplacePaymentMethod: 'credit card' }],
  })
  .meta({ ref: 'Fields' })

export type Fields = z.infer<typeof FieldsSchema>

export const CustomAppSchema = z
  .object({
    fields: FieldsSchema,
    id: z.string().meta({ description: "App's ID.", examples: ['ID'] }),
    major: z
      .int()
      .meta({
        description: 'Integer with the major version of the app. Optional, defaulting to one.',
        examples: [1],
      }),
  })
  .meta({
    examples: [
      {
        fields: { marketplacePaymentMethod: 'credit card' },
        id: 'marketplace-integration',
        major: 1,
      },
    ],
  })
  .meta({ ref: 'CustomApp' })

export type CustomApp = z.infer<typeof CustomAppSchema>

export const CustomDataSchema = z
  .object({ customApps: z.array(CustomAppSchema).meta({ description: '' }) })
  .meta({
    description:
      "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
    examples: [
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
  .meta({ ref: 'CustomData' })

export type CustomData = z.infer<typeof CustomDataSchema>

export const DeliveryIdsSchema = z
  .object({
    warehouseId: z
      .string()
      .meta({
        description:
          'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
        examples: ['AR1'],
      }),
  })
  .meta({
    description:
      'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
    examples: [{ warehouseId: 'AR1' }],
  })
  .meta({ ref: 'DeliveryIds' })

export type DeliveryIds = z.infer<typeof DeliveryIdsSchema>

export const DeliverybyfranchisesellerSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
    code: z
      .string()
      .meta({
        description:
          'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
        examples: ['SOI001'],
      }),
    errors: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                examples: ['FMT005'],
              }),
            description: z
              .string()
              .meta({
                description:
                  'String containing the error message/description returned by the source.',
                examples: ['Message describing the error.'],
              }),
            source: z
              .string()
              .meta({
                description:
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                examples: ['Fulfillment'],
              }),
          })
          .meta({
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          }),
      )
      .nullable()
      .meta({ description: "List with errors related to the response, if there's any." }),
    fields: z
      .object({
        fields: z
          .object({
            franchiseOrderId: z
              .string()
              .meta({
                description:
                  "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                examples: ['432874921387409182347'],
              })
              .exactOptional(),
            mainOrderId: z
              .string()
              .meta({
                description: 'String with the order’s ID inside the main seller account in VTEX.',
                examples: ['MKP-123456789'],
              }),
          })
          .meta({
            examples: [{ franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' }],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        examples: [{ franchiseOrderId: '38475934875' }],
      }),
    flow: z
      .string()
      .meta({
        description:
          'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
        examples: ['ApproveOrder'],
      }),
    marketplaceOrderId: z
      .string()
      .nullable()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    message: z
      .string()
      .nullable()
      .meta({
        description: 'String with a message explaining the code returned in the response. ',
        examples: ['The order was integrated into VTEX successfully'],
      }),
    operationId: z
      .string()
      .nullable()
      .meta({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Boolean that indicates if the response is successful or not.',
        examples: [true],
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'Deliverybyfranchiseseller' })

export type Deliverybyfranchiseseller = z.infer<typeof DeliverybyfranchisesellerSchema>

export const DeliverybysellerSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
    code: z
      .string()
      .meta({
        description:
          'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
        examples: ['SOI001'],
      }),
    errors: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                examples: ['FMT005'],
              }),
            description: z
              .string()
              .meta({
                description:
                  'String containing the error message/description returned by the source.',
                examples: ['Message describing the error.'],
              }),
            source: z
              .string()
              .meta({
                description:
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                examples: ['Fulfillment'],
              }),
          })
          .meta({
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          }),
      )
      .nullable()
      .meta({ description: "List with errors related to the response, if there's any." }),
    fields: z
      .object({
        fields: z
          .object({
            franchiseOrderId: z
              .string()
              .meta({
                description:
                  "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                examples: ['432874921387409182347'],
              })
              .exactOptional(),
            mainOrderId: z
              .string()
              .meta({
                description: 'String with the order’s ID inside the main seller account in VTEX.',
                examples: ['MKP-123456789'],
              }),
          })
          .meta({
            examples: [{ franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' }],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        examples: [{ franchiseOrderId: '38475934875' }],
      }),
    flow: z
      .string()
      .meta({
        description:
          'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
        examples: ['ApproveOrder'],
      }),
    marketplaceOrderId: z
      .string()
      .nullable()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    message: z
      .string()
      .meta({
        description: 'String with a message explaining the code returned in the response. ',
        examples: ['The order was integrated into VTEX successfully'],
      }),
    operationId: z
      .string()
      .nullable()
      .meta({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Boolean that indicates if the response is successful or not.',
        examples: [true],
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'Deliverybyseller' })

export type Deliverybyseller = z.infer<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = z
  .object({
    paymentMethods: z
      .array(z.string())
      .meta({
        description:
          'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
        examples: [['creditCardPaymentGroup']],
      }),
  })
  .meta({
    description:
      'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
    examples: [{ paymentMethods: ['creditCardPaymentGroup'] }],
  })
  .meta({ ref: 'UserPaymentInfo' })

export type UserPaymentInfo = z.infer<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = z
  .object({ userPaymentInfo: UserPaymentInfoSchema })
  .meta({
    description: "Object with the order's billing data.",
    examples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }],
  })
  .meta({ ref: 'InvoiceData' })

export type InvoiceData = z.infer<typeof InvoiceDataSchema>

export const ItemSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'String with the SKU ID in VTEX’s catalog.', examples: ['1'] }),
    price: z
      .int()
      .meta({
        description:
          'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
        examples: [11050],
      }),
    quantity: z
      .int()
      .meta({
        description:
          'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
        examples: [10],
      }),
  })
  .meta({ examples: [{ id: '1', price: 975, quantity: 1 }] })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const LogisticsInfoSchema = z
  .object({
    deliveryIds: DeliveryIdsSchema,
    lockTTL: z
      .string()
      .meta({
        description:
          "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
        examples: ['5d'],
      }),
    price: z
      .int()
      .meta({
        description:
          'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
        examples: [2050],
      }),
    selectedDeliveryChannel: z
      .string()
      .meta({
        description:
          'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
        examples: ['delivery'],
      }),
    selectedSla: z
      .string()
      .meta({
        description: 'String with the selected delivery SLA.',
        examples: ['T-G1-2-Express'],
      }),
    shippingEstimate: z
      .string()
      .meta({
        description:
          "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
        examples: ['7d'],
      }),
  })
  .meta({
    description:
      'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
    examples: [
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
  .meta({ ref: 'LogisticsInfo' })

export type LogisticsInfo = z.infer<typeof LogisticsInfoSchema>

export const GeoCoordinatesSchema = z
  .object({
    latitude: z
      .string()
      .meta({
        description:
          'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
        examples: ['-25.4158764'],
      }),
    longitude: z
      .string()
      .meta({
        description:
          'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
        examples: ['-49.342759'],
      }),
  })
  .meta({
    description:
      'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  })
  .meta({ ref: 'GeoCoordinates' })

export type GeoCoordinates = z.infer<typeof GeoCoordinatesSchema>

export const SelectedAddressSchema = z
  .object({
    addressId: z
      .string()
      .meta({
        description:
          'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
        examples: ['1'],
      }),
    addressType: z
      .string()
      .meta({
        description:
          'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
        examples: ['commercial'],
      }),
    city: z
      .string()
      .meta({ description: 'String with the city’s name.', examples: ['City'] })
      .exactOptional(),
    complement: z
      .string()
      .meta({
        description: "String with the address' complement, like building name, or extra number.",
        examples: ['Complement to address'],
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: "String with the state's name, filled in with three letter code.",
        examples: ['BRA'],
      }),
    geoCoordinates: GeoCoordinatesSchema.exactOptional(),
    neighborhood: z
      .string()
      .meta({
        description: "String with the neighborhood's name.",
        examples: ["Neighborhood's name"],
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ description: "String with the street's number.", examples: ['1986'] })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: "String with the address' postal code.", examples: ['81020-235'] }),
    receiverName: z
      .string()
      .meta({
        description: 'String with the name of the person responsible for receiving the order.',
        examples: ['Yennefer of Vengerberg'],
      }),
    state: z
      .string()
      .meta({
        description: "String with the state's name, filled in with two letter code.",
        examples: ['RJ'],
      })
      .exactOptional(),
    street: z
      .string()
      .meta({ description: "String with the street's name.", examples: ['The Witcher Avenue'] })
      .exactOptional(),
  })
  .meta({
    description:
      'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  })
  .meta({ ref: 'SelectedAddress' })

export type SelectedAddress = z.infer<typeof SelectedAddressSchema>

export const ShippingDataSchema = z
  .object({
    isFob: z
      .boolean()
      .meta({
        description:
          "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
        examples: [false],
      }),
    isMarketplaceFulfillment: z
      .boolean()
      .meta({
        description:
          "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
        examples: [false],
      }),
    logisticsInfo: z
      .array(LogisticsInfoSchema)
      .meta({
        description:
          'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
      }),
    selectedAddresses: z.array(SelectedAddressSchema).meta({ description: '' }),
  })
  .meta({ ref: 'ShippingData' })

export type ShippingData = z.infer<typeof ShippingDataSchema>

export const EnqueueNewOrderRequestSchema = z
  .object({
    allowFranchises: z
      .boolean()
      .meta({
        description:
          'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
        examples: [false],
      }),
    clientProfileData: ClientProfileDataSchema,
    connectorEndpoint: z
      .string()
      .meta({
        description:
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        examples: ['https://{{externalconnector.com}}/api/vtex'],
      })
      .exactOptional(),
    connectorName: z
      .string()
      .meta({
        description:
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        examples: ['connectorName'],
      })
      .exactOptional(),
    customData: CustomDataSchema.exactOptional(),
    invoiceData: InvoiceDataSchema,
    items: z.array(ItemSchema),
    marketplaceOrderId: z
      .string()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    marketplaceOrderStatus: z
      .string()
      .meta({
        description:
          'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
        examples: ['new'],
      }),
    marketplacePaymentValue: z
      .int()
      .meta({
        description:
          'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
        examples: [11050],
      }),
    pickupAccountName: z
      .string()
      .meta({
        description:
          'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
        examples: ['accountName'],
      })
      .exactOptional(),
    shippingData: ShippingDataSchema,
  })
  .meta({
    examples: [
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
  .meta({ ref: 'EnqueueNewOrderRequest' })

export type EnqueueNewOrderRequest = z.infer<typeof EnqueueNewOrderRequestSchema>

export const PickupInPointSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
    code: z
      .string()
      .meta({
        description:
          'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
        examples: ['SOI001'],
      }),
    errors: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                examples: ['FMT005'],
              }),
            description: z
              .string()
              .meta({
                description:
                  'String containing the error message/description returned by the source.',
                examples: ['Message describing the error.'],
              }),
            source: z
              .string()
              .meta({
                description:
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                examples: ['Fulfillment'],
              }),
          })
          .meta({
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          }),
      )
      .nullable()
      .meta({ description: "List with errors related to the response, if there's any." }),
    fields: z
      .object({
        fields: z
          .object({
            franchiseOrderId: z
              .string()
              .meta({
                description:
                  "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                examples: ['432874921387409182347'],
              })
              .exactOptional(),
            mainOrderId: z
              .string()
              .meta({
                description: "String with the order's ID inside the main seller account in VTEX.",
                examples: ['MKP-123456789'],
              }),
          })
          .meta({
            examples: [{ franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' }],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        examples: [{ franchiseOrderId: '38475934875' }],
      }),
    flow: z
      .string()
      .meta({
        description:
          'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
        examples: ['ApproveOrder'],
      }),
    marketplaceOrderId: z
      .string()
      .nullable()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    message: z
      .string()
      .meta({
        description: 'String with a message explaining the code returned in the response. ',
        examples: ['The order was integrated into VTEX successfully'],
      }),
    operationId: z
      .string()
      .nullable()
      .meta({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Boolean that indicates if the response is successful or not.',
        examples: [true],
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'Pickup-in-point' })

export type PickupInPoint = z.infer<typeof PickupInPointSchema>

export const PickupInPointfranchiseSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
    code: z
      .string()
      .meta({
        description:
          'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
        examples: ['SOI001'],
      }),
    errors: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                examples: ['FMT005'],
              }),
            description: z
              .string()
              .meta({
                description:
                  'String containing the error message/description returned by the source.',
                examples: ['Message describing the error.'],
              }),
            source: z
              .string()
              .meta({
                description:
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                examples: ['Fulfillment'],
              }),
          })
          .meta({
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          }),
      )
      .nullable()
      .meta({ description: "List with errors related to the response, if there's any." }),
    fields: z
      .object({
        fields: z
          .object({
            franchiseOrderId: z
              .string()
              .meta({
                description:
                  "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                examples: ['432874921387409182347'],
              })
              .exactOptional(),
            mainOrderId: z
              .string()
              .meta({
                description: 'String with the order’s ID inside the main seller account in VTEX.',
                examples: ['MKP-123456789'],
              }),
          })
          .meta({
            examples: [{ franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' }],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        examples: [{ franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' }],
      }),
    flow: z
      .string()
      .meta({
        description:
          'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
        examples: ['ApproveOrder'],
      }),
    marketplaceOrderId: z
      .string()
      .nullable()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    message: z
      .string()
      .meta({
        description: 'String with a message explaining the code returned in the response. ',
        examples: ['The order was integrated into VTEX successfully'],
      }),
    operationId: z
      .string()
      .nullable()
      .meta({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Boolean that indicates if the response is successful or not.',
        examples: [true],
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'Pickup-in-pointfranchise' })

export type PickupInPointfranchise = z.infer<typeof PickupInPointfranchiseSchema>

export const UpdateOrderStatusRequestSchema = z
  .object({
    connectorEndpoint: z
      .string()
      .meta({
        description:
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        examples: ['https://{{externalconnector.com}}/api/vtex'],
      }),
    connectorName: z
      .string()
      .meta({
        description:
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        examples: ['connectorName'],
      }),
    marketplaceOrderId: z
      .string()
      .meta({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
    marketplaceOrderStatus: z
      .string()
      .meta({
        description:
          'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
        examples: ['new'],
      }),
  })
  .meta({
    examples: [
      {
        connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
        connectorName: 'Skyhub',
        marketplaceOrderId: '{{$guid}}',
        marketplaceOrderStatus: 'APPROVED',
      },
    ],
  })
  .meta({ ref: 'UpdateOrderStatusRequest' })

export type UpdateOrderStatusRequest = z.infer<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = z
  .object({
    CategoryTreeProcessingNotificationEndpoint: z
      .string()
      .meta({
        description:
          "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
        examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
      })
      .exactOptional(),
    categoryTreeEndPoint: z
      .string()
      .meta({
        description:
          'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
        examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories'],
      }),
    displayName: z
      .string()
      .meta({
        description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
        examples: ['Marketplace A'],
      }),
    mappingEndPoint: z
      .string()
      .meta({
        description: 'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
        examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
      }),
    properties: z
      .looseObject({})
      .refine((val) => ['allowsRemap'].every((key) => key in val))
      .meta({ description: 'Refers to the `allowsRemap` property.' }),
  })
  .meta({ ref: 'VtexMapperRegistration' })

export type VtexMapperRegistration = z.infer<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Service identifier.', examples: [7436] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Service name.', examples: ['name'] })
      .exactOptional(),
    price: z
      .int()
      .meta({ description: 'Service price. The last two digits are the cents.', examples: [10] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Service type.', examples: ['type'] })
      .exactOptional(),
  })
  .meta({ ref: 'bundleItemsItem' })

export type BundleItemsItem = z.infer<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = z
  .object({
    id: z.string().meta({ description: 'SKU ID.', examples: ['6'] }),
    quantity: z
      .int()
      .meta({ description: 'Quantity of items of the SKU in the cart.', examples: [1] }),
    seller: z
      .string()
      .meta({ description: 'ID of the seller registered in VTEX.', examples: ['01'] }),
  })
  .meta({ ref: 'fulfillmentItem' })

export type FulfillmentItem = z.infer<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = z
  .object({
    content: z
      .string()
      .meta({
        description: 'Content referring to the customization requested by the customer.',
        examples: ['content-example'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Attachment name.', examples: ['name-example'] })
      .exactOptional(),
  })
  .meta({ ref: 'itemAttachment' })

export type ItemAttachment = z.infer<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = z
  .object({
    clientProfileData: z
      .object({
        corporateDocument: z
          .string()
          .nullable()
          .meta({
            description: 'Corporate document, if the customer is a legal entity.',
            examples: ['12345678000100'],
          })
          .exactOptional(),
        corporateName: z
          .string()
          .nullable()
          .meta({
            description: 'Company name, if the customer is a legal entity.',
            examples: ['company-name'],
          })
          .exactOptional(),
        corporatePhone: z
          .string()
          .nullable()
          .meta({
            description: 'Corporate phone number, if the customer is a legal entity.',
            examples: ['+551100988887777'],
          })
          .exactOptional(),
        document: z
          .string()
          .meta({
            description: 'Document number informed by the customer.',
            examples: ['123456789'],
          }),
        documentType: z
          .string()
          .meta({
            description: 'Type of the document informed by the customer.',
            examples: ['cpf'],
          }),
        email: z
          .string()
          .meta({
            description: "Customer's email address.",
            examples: ['customer@examplemail.com'],
          }),
        firstName: z
          .string()
          .meta({ description: "Customer's first name.", examples: ['first-name'] }),
        isCorporate: z
          .boolean()
          .nullable()
          .default(false)
          .meta({ description: '`true` if the customer is a legal entity.' }),
        lastName: z
          .string()
          .meta({ description: "Customer's last name.", examples: ['last-name'] }),
        phone: z
          .string()
          .meta({ description: "Customer's phone number.", examples: ['+55110988887777'] })
          .exactOptional(),
        stateInscription: z
          .string()
          .nullable()
          .meta({
            description: 'State inscription, if the customer is a legal entity.',
            examples: ['12345678'],
          })
          .exactOptional(),
        tradeName: z
          .string()
          .nullable()
          .meta({
            description: 'Trade name, if the customer is a legal entity.',
            examples: ['trade-name'],
          })
          .exactOptional(),
      })
      .meta({ description: "Customer's profile information." })
      .exactOptional(),
    items: z
      .array(
        z.object({
          attachments: z
            .array(z.any())
            .meta({ description: 'Array containing information on attachments.' })
            .exactOptional(),
          bundleItems: z
            .array(BundleItemsItemSchema)
            .meta({
              description:
                'Information on services sold along with the SKU. Example: a gift package.',
            })
            .exactOptional(),
          commission: z
            .int()
            .meta({ description: 'Comission.', examples: [0] })
            .exactOptional(),
          freightCommission: z
            .int()
            .meta({ description: 'Freight comission.', examples: [0] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'SKU ID.', examples: ['123456789abc'] })
            .exactOptional(),
          isGift: z
            .boolean()
            .meta({ description: '`true` if the item is a gift.' })
            .exactOptional(),
          itemsAttachment: z
            .array(ItemAttachmentSchema)
            .meta({ description: 'Attachments sold with the SKU.' })
            .exactOptional(),
          measurementUnit: z
            .string()
            .meta({ description: 'SKU measurement unit.', examples: ['g'] })
            .exactOptional(),
          price: z
            .int()
            .meta({
              description:
                'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
              examples: [2499],
            })
            .exactOptional(),
          priceTags: z
            .array(
              z.object({
                identifier: z
                  .string()
                  .meta({ description: 'Price tag identifier.', examples: ['1234abc-5678b-1234c'] })
                  .exactOptional(),
                isPercentual: z
                  .boolean()
                  .meta({
                    description: '`true` if price tag value is applied through a percentage.',
                    examples: [false],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description: 'Price tag name.',
                    examples: ['discount@name-1234abc-5678b-1234c'],
                  })
                  .exactOptional(),
                rawValue: z
                  .int()
                  .meta({ description: 'Price tag value.', examples: [-12] })
                  .exactOptional(),
                value: z
                  .int()
                  .meta({ description: 'Price tag raw value.', examples: [-1200] })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            })
            .exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of the item.', examples: [1] })
            .exactOptional(),
          seller: z
            .string()
            .meta({
              description: 'ID of the seller registered in VTEX.',
              examples: ['seller-example'],
            })
            .exactOptional(),
          unitMultiplier: z
            .int()
            .meta({ description: 'SKU unit multiplier.', examples: [1] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of objects containing data about each SKU in the cart.' })
      .exactOptional(),
    marketingData: z
      .object({
        utmCampaign: z
          .string()
          .meta({ description: 'UTM campaign', examples: ['Black friday'] })
          .exactOptional(),
        utmMedium: z
          .string()
          .meta({ description: 'UTM medium.', examples: ['CPC'] })
          .exactOptional(),
        utmSource: z
          .string()
          .meta({ description: 'UTM source.', examples: ['Facebook'] })
          .exactOptional(),
        utmiCampaign: z
          .string()
          .meta({
            description: 'utmi_campaign (internal utm)',
            examples: ['utmi_campaign-exmaple'],
          })
          .exactOptional(),
        utmiPage: z
          .string()
          .meta({ description: 'utmi_page (internal utm)', examples: ['utmi_page-example'] })
          .exactOptional(),
        utmiPart: z
          .string()
          .meta({ description: 'utmi_part (internal utm)', examples: ['utmi_part-exmaple'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
      })
      .exactOptional(),
    marketplaceOrderId: z
      .string()
      .meta({
        description: 'Identifies the order in the marketplace.',
        examples: ['1138342255777-01'],
      })
      .exactOptional(),
    marketplacePaymentValue: z
      .int()
      .meta({
        description:
          'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
        examples: [2499],
      })
      .exactOptional(),
    marketplaceServicesEndpoint: z
      .string()
      .meta({
        description:
          'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
        examples: ['https://marketplaceservicesendpoint.myvtex.com/'],
      })
      .exactOptional(),
    openTextField: z
      .string()
      .meta({
        description:
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        examples: ['open-text-example'],
      })
      .exactOptional(),
    paymentData: z
      .object({})
      .nullable()
      .default(null)
      .meta({
        description:
          'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
      })
      .exactOptional(),
    shippingData: z
      .object({
        address: z
          .object({
            addressId: z
              .string()
              .meta({ description: 'Address ID.', examples: ['Home'] })
              .exactOptional(),
            addressType: z
              .string()
              .meta({
                description:
                  'Type of address. For example, `Residential` or `Pickup`, among others.',
                examples: ['residential'],
              }),
            city: z
              .string()
              .meta({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] }),
            complement: z
              .string()
              .meta({
                description: 'Complement to the shipping address in case it applies.',
                examples: ['3rd floor'],
              })
              .exactOptional(),
            country: z
              .string()
              .meta({
                description: 'Three letter ISO code of the country of the shipping address.',
                examples: ['BRA'],
              }),
            geoCoordinates: z
              .array(z.string().meta({ examples: ['00.00000'] }))
              .meta({
                description:
                  'Array with two strings with geocoordinates, first latitude, then longitude.',
              })
              .exactOptional(),
            neighborhood: z
              .string()
              .meta({
                description: 'Neighborhood of the shipping address.',
                examples: ['Botafogo'],
              }),
            number: z
              .string()
              .meta({
                description: 'Number of the building, house or apartment in the shipping address.',
                examples: ['300'],
              }),
            postalCode: z.string().meta({ description: 'Postal Code.', examples: ['12345-000'] }),
            receiverName: z
              .string()
              .meta({
                description: 'Name of the person who is going to receive the order.',
                examples: ['receiver-name'],
              }),
            reference: z
              .string()
              .meta({
                description:
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                examples: ['Grey building'],
              })
              .exactOptional(),
            state: z
              .string()
              .meta({
                description: 'State of the shipping address.',
                examples: ['Rio de Janeiro'],
              }),
            street: z
              .string()
              .meta({
                description: 'Street of the shipping address.',
                examples: ['Praia de Botafogo'],
              }),
          })
          .meta({ description: 'Shipping address.' })
          .exactOptional(),
        logisticsInfo: z
          .array(
            z.object({
              deliveryWindow: z
                .object({
                  endDateUtc: z
                    .string()
                    .meta({
                      description: 'Scheduled delivery window end date in UTC.',
                      examples: ['2016-04-20T12:00:00+00:00'],
                    })
                    .exactOptional(),
                  listPrice: z
                    .number()
                    .meta({ description: 'Scheduled delivery window list price.', examples: [10] })
                    .exactOptional(),
                  startDateUtc: z
                    .string()
                    .meta({
                      description: 'Scheduled delivery window start date in UTC.',
                      examples: ['2016-04-20T08:00:00+00:00'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Scheduled delivery window information, in case it applies to the item.',
                })
                .exactOptional(),
              itemIndex: z
                .int()
                .meta({
                  description: 'Index of the item in the `items` array, starting from 0.',
                  examples: [0],
                }),
              lockTTL: z
                .string()
                .meta({ description: 'Logistics reservation waiting time.', examples: ['8d'] })
                .exactOptional(),
              price: z
                .int()
                .meta({
                  description:
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  examples: [1099],
                }),
              selectedSla: z
                .string()
                .meta({ description: 'Selected shipping option', examples: ['Express'] }),
              shippingEstimate: z
                .string()
                .meta({
                  description: 'Estimated time until delivery for the item.',
                  examples: ['7d'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of objects containing logistics information of each item.' })
          .exactOptional(),
        updateStatus: z
          .string()
          .meta({
            description:
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            examples: ['updated'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Shipping information.' })
      .exactOptional(),
  })
  .meta({ ref: 'orderPlacement' })

export type OrderPlacement = z.infer<typeof OrderPlacementSchema>

export const SendCategoryMappingToVtexMapperSchema = z
  .looseObject({
    categories: z
      .array(
        z.object({
          children: z
            .array(
              z.object({
                children: z
                  .array(z.any())
                  .nullable()
                  .default([])
                  .meta({
                    description:
                      'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                  }),
                id: z
                  .string()
                  .default('1a')
                  .meta({ description: 'ID of the child  category in the marketplace.' }),
                name: z
                  .string()
                  .default('Kitchen')
                  .meta({ description: 'Name of the child  category in the marketplace.' }),
                specifications: z
                  .array(
                    z
                      .object({
                        attributeName: z
                          .string()
                          .default('Color')
                          .meta({ description: 'Name of the attribute sent as a specification.' }),
                        attributeValues: z
                          .array(
                            z
                              .object({
                                valueName: z
                                  .string()
                                  .default('Red')
                                  .meta({ description: 'Name of the value' }),
                              })
                              .default({ valueName: 'Red' })
                              .meta({
                                description:
                                  'Array of the multiple `valueNames` for the attribute specificied.',
                              }),
                          )
                          .default([{ valueName: 'Red' }])
                          .meta({ description: 'Values of the atttribute specified.' }),
                        required: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                          }),
                      })
                      .meta({
                        description: 'Specifications of children categories.',
                        examples: [
                          {
                            attributeName: 'Color',
                            attributeValues: [{ valueName: 'Red' }],
                            required: true,
                          },
                        ],
                      }),
                  )
                  .default([
                    {
                      attributeName: 'Color',
                      attributeValues: [{ valueName: 'Red' }],
                      required: true,
                    },
                  ])
                  .meta({ description: 'Specifications for the Product or SKU' }),
              }),
            )
            .default([])
            .meta({
              description:
                'Array with children categories in the marketplace, and their information.',
            })
            .exactOptional(),
          id: z
            .string()
            .default('1')
            .meta({ description: 'ID of the parent category in the marketplace.' })
            .exactOptional(),
          name: z
            .string()
            .default('Appliances')
            .meta({ description: 'Name of the parent category in the marketplace.' })
            .exactOptional(),
        }),
      )
      .default([])
      .meta({ description: 'Array with Marketplace parent categories and their information.' }),
  })
  .refine((val) => ['id', 'name'].every((key) => key in val))
  .meta({ ref: 'sendCategoryMappingToVtexMapper' })

export type SendCategoryMappingToVtexMapper = z.infer<typeof SendCategoryMappingToVtexMapperSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
