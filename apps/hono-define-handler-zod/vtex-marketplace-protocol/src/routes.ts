import { defineHandler } from 'hono/factory'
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

export type UserPaymentInfo = z.infer<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = z
  .object({ userPaymentInfo: UserPaymentInfoSchema })
  .meta({
    description: "Object with the order's billing data.",
    examples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }],
  })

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

export type SelectedAddress = z.infer<typeof SelectedAddressSchema>

export const ShippingDataSchema = z.object({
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

export type UpdateOrderStatusRequest = z.infer<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = z.object({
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

export type VtexMapperRegistration = z.infer<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = z.object({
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

export type BundleItemsItem = z.infer<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = z.object({
  id: z.string().meta({ description: 'SKU ID.', examples: ['6'] }),
  quantity: z
    .int()
    .meta({ description: 'Quantity of items of the SKU in the cart.', examples: [1] }),
  seller: z
    .string()
    .meta({ description: 'ID of the seller registered in VTEX.', examples: ['01'] }),
})

export type FulfillmentItem = z.infer<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = z.object({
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

export type ItemAttachment = z.infer<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = z.object({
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
        .meta({ description: 'Type of the document informed by the customer.', examples: ['cpf'] }),
      email: z
        .string()
        .meta({ description: "Customer's email address.", examples: ['customer@examplemail.com'] }),
      firstName: z
        .string()
        .meta({ description: "Customer's first name.", examples: ['first-name'] }),
      isCorporate: z
        .boolean()
        .nullable()
        .default(false)
        .meta({ description: '`true` if the customer is a legal entity.' }),
      lastName: z.string().meta({ description: "Customer's last name.", examples: ['last-name'] }),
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
        isGift: z.boolean().meta({ description: '`true` if the item is a gift.' }).exactOptional(),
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
        .meta({ description: 'utmi_campaign (internal utm)', examples: ['utmi_campaign-exmaple'] })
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
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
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
            .meta({ description: 'Neighborhood of the shipping address.', examples: ['Botafogo'] }),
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
            .meta({ description: 'State of the shipping address.', examples: ['Rio de Janeiro'] }),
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

export type SendCategoryMappingToVtexMapper = z.infer<typeof SendCategoryMappingToVtexMapperSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: z.object({
    affiliateId: z.string().default('MNF').exactOptional(),
    sc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .looseObject({
      clientProfileData: z
        .object({
          corporateDocument: z
            .string()
            .nullable()
            .meta({ description: 'Corporate document, if the customer is a legal entity.' })
            .exactOptional(),
          corporateName: z
            .string()
            .nullable()
            .meta({ description: 'Company name, if the customer is a legal entity.' })
            .exactOptional(),
          corporatePhone: z
            .string()
            .nullable()
            .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
            .exactOptional(),
          customerClass: z
            .string()
            .nullable()
            .meta({ description: 'Customer class.' })
            .exactOptional(),
          document: z
            .string()
            .meta({ description: 'Document informed by the customer.', examples: ['12345678900'] })
            .exactOptional(),
          documentType: z
            .string()
            .meta({
              description: 'Type of the document informed by the customer.',
              examples: ['cpf'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: 'Email address.', examples: ['clark.kent@example.com'] })
            .exactOptional(),
          firstName: z
            .string()
            .meta({ description: 'First name.', examples: ['Clark'] })
            .exactOptional(),
          isCorporate: z
            .boolean()
            .meta({ description: 'Indicates whether the customer is a legal entity.' })
            .exactOptional(),
          lastName: z
            .string()
            .meta({ description: 'Last name.', examples: ['Kent'] })
            .exactOptional(),
          phone: z
            .string()
            .meta({ description: 'Phone number.', examples: ['+552199999999'] })
            .exactOptional(),
          profileCompleteOnLoading: z
            .boolean()
            .meta({ description: 'Indicates whether profile is complete on loading.' })
            .exactOptional(),
          profileErrorOnLoading: z
            .boolean()
            .nullable()
            .meta({ description: 'Indicates whether profile presents error on loading.' })
            .exactOptional(),
          stateInscription: z
            .string()
            .nullable()
            .meta({ description: 'State inscription, if the customer is a legal entity.' })
            .exactOptional(),
          tradeName: z
            .string()
            .nullable()
            .meta({ description: 'Trade name, if the customer is a legal entity.' })
            .exactOptional(),
        })
        .meta({ description: "Customer's profile information." })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
          examples: ['BRA'],
        })
        .exactOptional(),
      geoCoordinates: z
        .array(z.number().meta({ examples: [-47.924747467041016] }))
        .default([-47.924747467041016, -15.832582473754883])
        .meta({
          description:
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
        })
        .exactOptional(),
      isCheckedIn: z
        .boolean()
        .default(false)
        .meta({ description: 'Indicates whether order is checked in.' })
        .exactOptional(),
      items: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'The SKU ID.', examples: ['1'] })
              .exactOptional(),
            quantity: z
              .int32()
              .meta({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                examples: [1],
              })
              .exactOptional(),
            seller: z
              .string()
              .meta({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                examples: ['1'],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array containing information about the SKUs inside the cart to be simulated.',
        })
        .exactOptional(),
      marketingData: z
        .object({
          coupon: z
            .string()
            .default('free-shipping')
            .meta({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            })
            .exactOptional(),
          utmCampaign: z
            .string()
            .default('Black friday')
            .meta({ description: 'UTM campaign' })
            .exactOptional(),
          utmMedium: z.string().default('CPC').meta({ description: 'UTM medium.' }).exactOptional(),
          utmSource: z
            .string()
            .default('Facebook')
            .meta({ description: 'UTM source.' })
            .exactOptional(),
          utmiCampaign: z
            .string()
            .default('utmi_campaign-example')
            .meta({ description: 'utmi_campaign (internal utm).' })
            .exactOptional(),
          utmiPage: z
            .string()
            .default('utmi_page-example')
            .meta({ description: 'utmi_page (internal utm).' })
            .exactOptional(),
          utmiPart: z
            .string()
            .default('utmi_part-example')
            .meta({ description: 'utmi_part (internal utm).' })
            .exactOptional(),
        })
        .meta({
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        })
        .exactOptional(),
      postalCode: z
        .string()
        .meta({ description: 'Postal code.', examples: ['12345-000'] })
        .exactOptional(),
      selectedSla: z
        .string()
        .meta({ description: 'SLA selected by the customer.', examples: ['Normal'] })
        .exactOptional(),
      storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
    })
    .refine((val) => ['id', 'quantity', 'seller'].every((key) => key in val)),
  response: z.object({
    country: z
      .string()
      .meta({ description: 'Three letter ISO code of the country of the shipping address.' })
      .exactOptional(),
    items: z
      .array(
        z.object({
          availability: z.string().meta({ description: 'Availability.' }).exactOptional(),
          id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
          listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
          measurementUnit: z.string().meta({ description: 'Measurement unit.' }).exactOptional(),
          offerings: z
            .array(z.any())
            .meta({ description: 'Array containing offering information.' })
            .exactOptional(),
          parentAssemblyBinding: z
            .string()
            .nullable()
            .meta({ description: 'Parent assembly binding.' })
            .exactOptional(),
          parentItemIndex: z
            .int()
            .nullable()
            .meta({ description: 'Parent item index.' })
            .exactOptional(),
          price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
          priceDefinition: z
            .object({
              calculatedSellingPrice: z
                .int()
                .meta({ description: "Item's calculated unitary selling price in cents." })
                .exactOptional(),
              sellingPrices: z
                .array(
                  z.object({
                    quantity: z
                      .int()
                      .meta({
                        description:
                          'Rounding quantity, meaning how many items are rounded to this value.',
                      })
                      .exactOptional(),
                    value: z
                      .int()
                      .meta({ description: 'Value in cents for that specific rounding.' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                })
                .exactOptional(),
              total: z
                .int()
                .meta({ description: 'Total value for all units of the item in cents.' })
                .exactOptional(),
            })
            .meta({ description: 'Price information for all units of a specific item.' })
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
                name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                owner: z
                  .string()
                  .meta({ description: 'Identification of the responsible for the price tag.' })
                  .exactOptional(),
                rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
          quantity: z
            .int()
            .meta({ description: 'The quantity of the item the cart.' })
            .exactOptional(),
          requestIndex: z.int().meta({ description: 'Request index information.' }).exactOptional(),
          rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
          seller: z
            .string()
            .meta({ description: 'The seller responsible for the SKU.' })
            .exactOptional(),
          sellerChain: z
            .array(z.string().meta({ description: 'Seller.' }))
            .meta({
              description:
                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            })
            .exactOptional(),
          sellingPrice: z
            .int()
            .meta({
              description:
                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
            })
            .exactOptional(),
          tax: z.int().meta({ description: 'Tax value in cents.' }).exactOptional(),
          unitMultiplier: z.int().meta({ description: 'Unit multiplier.' }).exactOptional(),
        }),
      )
      .meta({ description: 'Information on each item in the cart.' })
      .exactOptional(),
    logisticsInfo: z
      .array(
        z.object({
          addressId: z.string().nullable().meta({ description: 'Address ID.' }).exactOptional(),
          deliveryChannels: z
            .array(
              z.object({
                id: z.string().meta({ description: 'Delivery channel ID.' }).exactOptional(),
              }),
            )
            .meta({ description: 'List of available delivery channels.' })
            .exactOptional(),
          itemIndex: z.int().meta({ description: 'Index of item in items array.' }).exactOptional(),
          itemMetadata: z
            .object({
              items: z
                .array(
                  z.object({
                    assemblyOptions: z
                      .object({
                        composition: z
                          .string()
                          .nullable()
                          .meta({ description: 'Composition information.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                        inputValues: z
                          .object({})
                          .meta({ description: 'Input values information.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'Item name.' }).exactOptional(),
                        required: z
                          .boolean()
                          .meta({ description: 'Indicates whether the item is required.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Assembly options information.' })
                      .exactOptional(),
                    id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                    seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                  }),
                )
                .meta({
                  description: 'List of objects containing metadata on each item in the order.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Item metadata.' })
            .exactOptional(),
          messages: z
            .array(z.any())
            .meta({
              description:
                'Array containing an object for each message generated by our servers while processing the request.',
            })
            .exactOptional(),
          pickupPoints: z
            .array(z.any())
            .meta({ description: 'Array containing pickup points information.' })
            .exactOptional(),
          purchaseConditions: z
            .object({
              itemPurchaseConditions: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                    listPrice: z
                      .int()
                      .meta({ description: 'List price in cents.' })
                      .exactOptional(),
                    price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                    seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                    sellerChain: z
                      .array(z.any())
                      .meta({
                        description:
                          'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                      })
                      .exactOptional(),
                    slas: z
                      .array(
                        z.object({
                          availableDeliveryWindows: z
                            .object({
                              endDateUtc: z
                                .string()
                                .meta({
                                  description: 'Delivery window ending day and time in UTC.',
                                })
                                .exactOptional(),
                              lisPrice: z
                                .int()
                                .meta({ description: 'Delivery window list price.' })
                                .exactOptional(),
                              price: z
                                .int()
                                .meta({ description: 'Delivery window price.' })
                                .exactOptional(),
                              startDateUtc: z
                                .string()
                                .meta({
                                  description: 'Delivery window starting day and time in UTC.',
                                })
                                .exactOptional(),
                              tax: z
                                .int()
                                .meta({ description: 'Delivery window tax.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'This object contains information about the delivery window available to the shopper.',
                            })
                            .exactOptional(),
                          deliveryChannel: z
                            .string()
                            .meta({ description: 'Delivery channel.' })
                            .exactOptional(),
                          deliveryIds: z
                            .array(
                              z.object({
                                courierId: z
                                  .string()
                                  .meta({ description: 'Courier ID.' })
                                  .exactOptional(),
                                courierName: z
                                  .string()
                                  .meta({ description: 'Courier name.' })
                                  .exactOptional(),
                                dockId: z
                                  .string()
                                  .meta({ description: 'Warehouse ID.' })
                                  .exactOptional(),
                                quantity: z
                                  .int()
                                  .meta({ description: 'Quantity.' })
                                  .exactOptional(),
                                warehouseId: z
                                  .string()
                                  .meta({ description: 'Warehouse ID.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Information on each delivery ID.' })
                            .exactOptional(),
                          deliveryWindow: z
                            .object({
                              endDateUtc: z
                                .string()
                                .meta({
                                  description: 'Delivery window ending day and time in UTC.',
                                })
                                .exactOptional(),
                              lisPrice: z
                                .int()
                                .meta({ description: 'Delivery window list price.' })
                                .exactOptional(),
                              price: z
                                .int()
                                .meta({ description: 'Delivery window price.' })
                                .exactOptional(),
                              startDateUtc: z
                                .string()
                                .meta({
                                  description: 'Delivery window starting day and time in UTC.',
                                })
                                .exactOptional(),
                              tax: z
                                .int()
                                .meta({ description: 'Delivery window tax.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                            })
                            .exactOptional(),
                          id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                          listPrice: z
                            .int()
                            .meta({ description: 'List price in cents.' })
                            .exactOptional(),
                          lockTTL: z
                            .string()
                            .meta({ description: 'Estimate date of delivery.' })
                            .exactOptional(),
                          name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                          pickupDistance: z
                            .int()
                            .meta({ description: 'Pickup point distance.' })
                            .exactOptional(),
                          pickupPointId: z
                            .string()
                            .nullable()
                            .meta({ description: 'Pickup point ID.' })
                            .exactOptional(),
                          pickupStoreInfo: z
                            .object({
                              additionalInfo: z
                                .string()
                                .nullable()
                                .meta({ description: 'Additional information.' })
                                .exactOptional(),
                              address: z
                                .object({})
                                .nullable()
                                .meta({ description: 'Address information.' })
                                .exactOptional(),
                              dockId: z
                                .string()
                                .nullable()
                                .meta({ description: 'Corresponding dock ID.' })
                                .exactOptional(),
                              friendlyName: z
                                .string()
                                .nullable()
                                .meta({ description: 'Friendly name.' })
                                .exactOptional(),
                              isPickupStore: z
                                .boolean()
                                .meta({ description: 'Indicates whether it is the pickup store.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Information on the pickup store.' })
                            .exactOptional(),
                          polygonName: z
                            .string()
                            .nullable()
                            .meta({ description: 'Polygon name.' })
                            .exactOptional(),
                          price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                          shippingEstimate: z
                            .string()
                            .meta({
                              description:
                                'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                            })
                            .exactOptional(),
                          shippingEstimateDate: z
                            .string()
                            .nullable()
                            .meta({ description: 'Shipping estimate date.' })
                            .exactOptional(),
                          tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                          transitTime: z
                            .string()
                            .meta({
                              description:
                                'Transit time. For instance, "three business days" is represented as `3bd`.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information on available SLAs.' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'List of objects containing purchase condition information on each item in the order.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Purchase conditions information.' })
            .exactOptional(),
          quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
          selectedDeliveryChannel: z
            .string()
            .nullable()
            .meta({
              description:
                'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
            })
            .exactOptional(),
          selectedSla: z
            .string()
            .nullable()
            .meta({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' })
            .exactOptional(),
          shipsTo: z
            .array(z.any())
            .meta({ description: 'List of countries that the item may be shipped to.' })
            .exactOptional(),
          slas: z
            .array(
              z.object({
                availableDeliveryWindows: z
                  .object({
                    endDateUtc: z
                      .string()
                      .meta({ description: 'Delivery window ending day and time in UTC.' })
                      .exactOptional(),
                    lisPrice: z
                      .int()
                      .meta({ description: 'Delivery window list price.' })
                      .exactOptional(),
                    price: z.int().meta({ description: 'Delivery window price.' }).exactOptional(),
                    startDateUtc: z
                      .string()
                      .meta({ description: 'Delivery window starting day and time in UTC.' })
                      .exactOptional(),
                    tax: z.int().meta({ description: 'Delivery window tax.' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'This object contains information about the delivery window available to the shopper.',
                  })
                  .exactOptional(),
                deliveryChannel: z
                  .string()
                  .meta({ description: 'Delivery channel.' })
                  .exactOptional(),
                deliveryIds: z
                  .array(
                    z.object({
                      courierId: z.string().meta({ description: 'Courier ID.' }).exactOptional(),
                      courierName: z
                        .string()
                        .meta({ description: 'Courier name.' })
                        .exactOptional(),
                      dockId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
                      quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                      warehouseId: z
                        .string()
                        .meta({ description: 'Warehouse ID.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Information on each delivery ID.' })
                  .exactOptional(),
                deliveryWindow: z
                  .object({
                    endDateUtc: z
                      .string()
                      .meta({ description: 'Delivery window ending day and time in UTC.' })
                      .exactOptional(),
                    lisPrice: z
                      .int()
                      .meta({ description: 'Delivery window list price.' })
                      .exactOptional(),
                    price: z.int().meta({ description: 'Delivery window price.' }).exactOptional(),
                    startDateUtc: z
                      .string()
                      .meta({ description: 'Delivery window starting day and time in UTC.' })
                      .exactOptional(),
                    tax: z.int().meta({ description: 'Delivery window tax.' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                  })
                  .exactOptional(),
                id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
                lockTTL: z
                  .string()
                  .meta({ description: 'Estimate date of delivery.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                pickupDistance: z
                  .int()
                  .meta({ description: 'Pickup point distance.' })
                  .exactOptional(),
                pickupPointId: z
                  .string()
                  .nullable()
                  .meta({ description: 'Pickup point ID.' })
                  .exactOptional(),
                pickupStoreInfo: z
                  .object({
                    additionalInfo: z
                      .string()
                      .nullable()
                      .meta({ description: 'Additional information.' })
                      .exactOptional(),
                    address: z
                      .object({})
                      .nullable()
                      .meta({ description: 'Address information.' })
                      .exactOptional(),
                    dockId: z
                      .string()
                      .nullable()
                      .meta({ description: 'Corresponding dock ID.' })
                      .exactOptional(),
                    friendlyName: z
                      .string()
                      .nullable()
                      .meta({ description: 'Friendly name.' })
                      .exactOptional(),
                    isPickupStore: z
                      .boolean()
                      .meta({ description: 'Indicates whether it is the pickup store.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Information on the pickup store.' })
                  .exactOptional(),
                polygonName: z
                  .string()
                  .nullable()
                  .meta({ description: 'Polygon name.' })
                  .exactOptional(),
                price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                shippingEstimate: z
                  .string()
                  .meta({
                    description:
                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                  })
                  .exactOptional(),
                shippingEstimateDate: z
                  .string()
                  .nullable()
                  .meta({ description: 'Shipping estimate date.' })
                  .exactOptional(),
                tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                transitTime: z
                  .string()
                  .meta({
                    description:
                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Information on available SLAs.' })
            .exactOptional(),
          subscriptionData: z
            .object({})
            .nullable()
            .meta({ description: 'Subscription information.' })
            .exactOptional(),
          totals: z
            .array(
              z.object({
                id: z.string().meta({ description: 'Total ID.' }).exactOptional(),
                name: z.string().meta({ description: 'Total name.' }).exactOptional(),
                value: z.int().meta({ description: 'Total value.' }).exactOptional(),
              }),
            )
            .meta({ description: 'Information on order totals.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array with logistics information on each item of the `items` array in the `orderForm`.',
      })
      .exactOptional(),
    marketingData: z
      .object({})
      .nullable()
      .meta({
        description:
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      })
      .exactOptional(),
    paymentData: z
      .object({
        availableAccounts: z
          .array(z.any())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAssociations: z
          .object({})
          .meta({ description: 'Available associations.' })
          .exactOptional(),
        availableTokens: z
          .array(z.any())
          .meta({ description: 'Available tokens.' })
          .exactOptional(),
        giftCardMessages: z
          .array(z.any())
          .meta({ description: 'Array of gift card messages.' })
          .exactOptional(),
        giftCards: z
          .array(z.any())
          .meta({ description: 'Gift card information, if it applies to the order.' })
          .exactOptional(),
        installmentOptions: z
          .object({
            bin: z.string().nullable().meta({ description: 'Bin.' }).exactOptional(),
            installments: z
              .object({
                count: z.int().meta({ description: 'Count information.' }).exactOptional(),
                hasInterestRate: z
                  .boolean()
                  .meta({ description: 'Indicates whether the payment has interest.' })
                  .exactOptional(),
                interestRate: z.int().meta({ description: 'Interest rate value.' }).exactOptional(),
                sellerMerchantInstallments: z
                  .array(z.any())
                  .meta({ description: 'Seller merchant installments information.' })
                  .exactOptional(),
                total: z
                  .int()
                  .meta({
                    description:
                      'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                  })
                  .exactOptional(),
                value: z
                  .int()
                  .meta({
                    description:
                      'Value of the order without the interest rate. The value is shown without separating cents.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Installments information.' })
              .exactOptional(),
            paymentGroupName: z
              .string()
              .meta({ description: 'Payment group name.' })
              .exactOptional(),
            paymentName: z.string().meta({ description: 'Payment name.' }).exactOptional(),
            paymentSystem: z
              .int()
              .meta({ description: 'Payment system identification.' })
              .exactOptional(),
            value: z
              .int()
              .meta({ description: 'Total value assigned to this payment.' })
              .exactOptional(),
          })
          .meta({ description: 'Installment options information.' })
          .exactOptional(),
        paymentSystems: z
          .array(
            z.object({
              availablePayments: z
                .string()
                .nullable()
                .meta({ description: 'Availability of payment.' })
                .exactOptional(),
              description: z.string().meta({ description: 'Description.' }).exactOptional(),
              displayDocument: z
                .boolean()
                .meta({ description: 'Indicates whether a document is shown.' })
                .exactOptional(),
              dueDate: z.string().meta({ description: 'Payment due date.' }).exactOptional(),
              groupName: z.string().meta({ description: 'Payment group name.' }).exactOptional(),
              id: z.int().meta({ description: 'Payment system ID.' }).exactOptional(),
              isCustom: z
                .boolean()
                .meta({ description: 'Indicates whether it is custom.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Payment system name.' }).exactOptional(),
              requiresAuthentication: z
                .boolean()
                .meta({ description: 'Indicates whether a authentication is required.' })
                .exactOptional(),
              requiresDocument: z
                .boolean()
                .meta({ description: 'Indicates whether a document is required.' })
                .exactOptional(),
              stringId: z.string().meta({ description: 'String ID.' }).exactOptional(),
              template: z.string().meta({ description: 'Template.' }).exactOptional(),
              validator: z
                .object({})
                .nullable()
                .meta({ description: 'Payment system validator.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Information on payment systems.' })
          .exactOptional(),
        payments: z
          .array(z.any())
          .meta({ description: 'Information on each payment.' })
          .exactOptional(),
      })
      .meta({ description: 'Payment data information.' })
      .exactOptional(),
    postalCode: z.string().nullable().meta({ description: 'Postal Code.' }).exactOptional(),
    ratesAndBenefitsData: z
      .object({
        rateAndBenefitsIdentifiers: z
          .array(z.any())
          .meta({ description: 'List with rates and benefits identifiers.' })
          .exactOptional(),
        teaser: z
          .array(z.any())
          .meta({ description: 'List with rates and benefits teasers.' })
          .exactOptional(),
      })
      .meta({ description: 'Information on rates and benefits that apply to the order.' })
      .exactOptional(),
    selectableGifts: z
      .array(z.any())
      .meta({ description: 'Array containing the data of the item selected as a gift.' })
      .exactOptional(),
  }),
})

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler =
  defineHandler({
    param: z.object({ id: z.string().default('123456789') }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    json: SendCategoryMappingToVtexMapperSchema,
  })

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler =
  defineHandler({
    query: z.object({ an: z.string().meta({ examples: ['accountName'] }) }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    json: VtexMapperRegistrationSchema,
  })

export const postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler = defineHandler(
  {
    param: z.object({ accountName: z.string().default('apiexamples') }),
    query: z.object({
      an: z
        .string()
        .meta({ examples: ['apiexamples'] })
        .exactOptional(),
      affiliateId: z.string().meta({ examples: ['MKP'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    json: EnqueueNewOrderRequestSchema,
    response: DeliverybysellerSchema,
  },
)

export const putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler =
  defineHandler({
    param: z.object({ accountName: z.string().default('apiexamples') }),
    query: z.object({
      an: z
        .string()
        .meta({ examples: ['apiexamples'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    json: UpdateOrderStatusRequestSchema,
    response: ApproveorderSchema,
  })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler = defineHandler({
  param: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  query: z.object({
    sc: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    affiliateId: z.string().meta({ examples: ['MKP'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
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
            description: 'Document informed by the customer. Validation depends on the country.',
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
          .meta({ description: '`true` if the customer is a legal entity.', examples: [false] })
          .exactOptional(),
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
      .meta({ description: "Customer's profile information." }),
    isCreatedAsync: z
      .boolean()
      .meta({
        description:
          'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
        examples: [false],
      })
      .exactOptional(),
    items: z
      .array(
        z
          .object({
            attachments: z
              .array(z.string())
              .meta({ description: 'Array containing information on attachments.' })
              .exactOptional(),
            bundleItems: z
              .array(
                z.object({
                  id: z
                    .int()
                    .meta({ description: 'Service identifier.', examples: [1034] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Service name.', examples: ['name-example'] })
                    .exactOptional(),
                  price: z
                    .int()
                    .meta({
                      description: 'Service price. The last two digits are the cents.',
                      examples: [199],
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'Service type.', examples: ['type-example'] })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              })
              .exactOptional(),
            commission: z
              .int()
              .meta({ description: 'Comission.', examples: [10] })
              .exactOptional(),
            freightCommission: z
              .int()
              .meta({ description: 'Freight comission', examples: [10] })
              .exactOptional(),
            id: z.string().meta({ description: 'The SKU ID.', examples: ['123'] }),
            isGift: z
              .boolean()
              .default(false)
              .meta({ description: 'Indicates whether the order is a gift.' })
              .exactOptional(),
            itemAttachment: z
              .object({
                content: z
                  .string()
                  .meta({
                    description:
                      'Content referring to the customization requested by the customer.',
                    examples: ['content-example'],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Attachment name.', examples: ['name-example'] })
                  .exactOptional(),
              })
              .meta({ description: 'Item attachment.' })
              .exactOptional(),
            measurementUnit: z
              .string()
              .meta({ description: 'SKU measurement unit.', examples: ['g'] })
              .exactOptional(),
            price: z
              .int()
              .meta({
                description:
                  'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                examples: [2499],
              })
              .exactOptional(),
            priceTags: z
              .array(
                z.object({
                  identifier: z
                    .string()
                    .meta({
                      description: 'Price tag identifier.',
                      examples: ['1234abc-5678b-1234c'],
                    })
                    .exactOptional(),
                  isPercentual: z
                    .boolean()
                    .default(false)
                    .meta({
                      description: '`true` if price tag value is applied through a percentage.',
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
              .int32()
              .meta({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                examples: [1],
              }),
            seller: z
              .string()
              .meta({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                examples: ['1'],
              }),
            unitMultiplier: z
              .int()
              .meta({ description: 'SKU unit multiplier.', examples: [1] })
              .exactOptional(),
          })
          .meta({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
      )
      .meta({
        description: "Array of objects containing information on each of the order's items.",
      }),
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
      .exactOptional(),
    marketplaceOrderId: z
      .string()
      .meta({ description: 'ID of the order in the marketplace.', examples: ['123456789'] }),
    marketplacePaymentValue: z
      .int()
      .meta({ description: 'Value of the payment made to the marketplace.', examples: [100] }),
    marketplaceServicesEndpoint: z
      .string()
      .meta({
        description:
          'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
        examples: ['https://exampleseller.marketplaceservices.com'],
      }),
    openTextField: z
      .string()
      .meta({
        description:
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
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
              })
              .exactOptional(),
            number: z
              .string()
              .meta({
                description: 'Number of the building, house or apartment in the shipping address.',
                examples: ['300'],
              }),
            postalCode: z
              .string()
              .meta({
                description: 'Postal Code. Validation depends on the country.',
                examples: ['12345000'],
              }),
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
                      description: 'Delivery window ending day and time in UTC.',
                      examples: ['2021-07-13T23:59:59+00:00'],
                    })
                    .exactOptional(),
                  lisPrice: z
                    .int()
                    .default(0)
                    .meta({ description: 'Delivery window list price.' })
                    .exactOptional(),
                  price: z
                    .int()
                    .default(0)
                    .meta({ description: 'Delivery window price.' })
                    .exactOptional(),
                  startDateUtc: z
                    .string()
                    .meta({
                      description: 'Delivery window starting day and time in UTC.',
                      examples: ['2021-07-13T00:00:00+00:00'],
                    })
                    .exactOptional(),
                  tax: z
                    .int()
                    .default(0)
                    .meta({ description: 'Delivery window tax.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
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
      .meta({ description: 'Shipping information.' }),
  }),
})

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler =
  defineHandler({
    param: z.object({
      accountName: z.string().default('apiexamples'),
      environment: z.string().default('vtexcommercestable'),
      orderId: z.string().default('MKP-123'),
    }),
    query: z.object({
      sc: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      affiliateId: z.string().meta({ examples: ['MKP'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    json: z.object({
      marketplaceOrderId: z
        .string()
        .default('123')
        .meta({
          description:
            'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        })
        .exactOptional(),
    }),
  })

export const postFulfillmentEndpointPvtOrderFormsSimulationHandler = defineHandler({
  param: z.object({
    fulfillmentEndpoint: z.string().meta({ examples: ['marketplaceexample.externalseller.com'] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    country: z
      .string()
      .meta({
        description:
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        examples: ['USA'],
      })
      .exactOptional(),
    geoCoordinates: z
      .array(z.string().meta({ examples: ['00.00000000'] }))
      .meta({
        description:
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
      })
      .exactOptional(),
    items: z
      .array(FulfillmentItemSchema)
      .meta({ description: 'Array containing the cart items.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        examples: ['12345678'],
      }),
    sc: z
      .string()
      .meta({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        examples: ['1'],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      country: z
        .string()
        .meta({
          description:
            'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
          examples: ['BRA'],
        }),
      items: z
        .array(
          z
            .object({
              id: z.string().meta({ description: 'SKU ID', examples: ['2000037'] }),
              listPrice: z
                .int()
                .meta({
                  description:
                    'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                  examples: [67203],
                }),
              measurementUnit: z
                .string()
                .meta({ description: 'SKU’s measurement unit.', examples: ['un'] }),
              merchantName: z
                .string()
                .meta({
                  description:
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                  examples: ['mySeller1'],
                }),
              offerings: z
                .array(
                  z
                    .object({
                      id: z.string().meta({ description: 'Service ID.', examples: ['5'] }),
                      name: z
                        .string()
                        .meta({ description: 'Service name.', examples: ['1 year warranty'] }),
                      price: z
                        .int()
                        .meta({
                          description: 'Service price. The last two digits are the cents.',
                          examples: [10000],
                        }),
                      type: z
                        .string()
                        .meta({ description: 'Type of the service.', examples: ['Warranty'] }),
                    })
                    .meta({
                      description:
                        'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                    }),
                )
                .meta({
                  description:
                    'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                  examples: [
                    [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                  ],
                }),
              price: z
                .int()
                .meta({
                  description:
                    'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                  examples: [67203],
                }),
              priceTags: z
                .array(
                  z
                    .string()
                    .meta({
                      description: 'Promotions applied to the SKU.',
                      examples: ['promotion 1'],
                    }),
                )
                .meta({ description: 'List with the promotions applied to the SKU.' }),
              priceValidUntil: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                  examples: ['2014-03-01T22:58:28.143'],
                }),
              quantity: z
                .int()
                .default(0)
                .meta({
                  description:
                    'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                  examples: [1],
                }),
              requestIndex: z
                .int()
                .meta({
                  description: 'Position of this item in the original array (request).',
                  examples: [0],
                }),
              seller: z
                .string()
                .meta({
                  description:
                    'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                  examples: ['1'],
                }),
              unitMultiplier: z
                .int()
                .meta({
                  description: 'SKU unit multiplier. The default value is 1.',
                  examples: [1],
                }),
            })
            .meta({ description: 'Contains the data about each SKU in the cart.' }),
        )
        .meta({
          description: 'Contains the data about each SKU in the cart.',
          examples: [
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
      logisticsInfo: z
        .array(
          z
            .object({
              deliveryChannels: z
                .array(
                  z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                          examples: ['pickup-in-point'],
                        }),
                      stockBalance: z
                        .int()
                        .meta({
                          description:
                            'Stock balance for the channel type selected in the previous field.',
                          examples: [20],
                        }),
                    })
                    .meta({
                      description:
                        'Object containing ID and stockbalance of each delivery channel.',
                      examples: [{ id: 'delivery', stockBalance: 179 }],
                    }),
                )
                .meta({
                  description: 'Array contains the stock balance for each channel.',
                  examples: [
                    [
                      { id: 'delivery', stockBalance: 179 },
                      { id: 'pickup-in-point', stockBalance: 20 },
                    ],
                  ],
                }),
              itemIndex: z
                .int()
                .meta({
                  description:
                    'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                  examples: [0],
                }),
              quantity: z
                .int()
                .meta({
                  description:
                    'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                  examples: [1],
                }),
              shipsTo: z
                .array(
                  z.string().meta({ description: 'Array of country codes', examples: ['BRA'] }),
                )
                .meta({
                  description: 'ISO 3-digit code of the countries to where the SKU is delivered.',
                  examples: [['BRA', 'BOL']],
                }),
              slas: z
                .array(
                  z
                    .object({
                      availableDeliveryWindows: z
                        .array(
                          z
                            .object({
                              endDateUtc: z
                                .string()
                                .meta({
                                  description: 'End date of the delivery window.',
                                  examples: ['2013-02-04T13:00:00+00:00'],
                                }),
                              price: z
                                .int()
                                .meta({
                                  description:
                                    'Extra price for scheduled delivery. The last two digits are the cents.',
                                  examples: [0],
                                }),
                              startDateUtc: z
                                .string()
                                .meta({
                                  description: 'Start date of the delivery window.',
                                  examples: ['2013-02-04T08:00:00+00:00'],
                                }),
                            })
                            .meta({
                              description: 'Object with delivery windows information.',
                              examples: [
                                {
                                  endDateUtc: '2013-02-04T13:00:00+00:00',
                                  price: 0,
                                  startDateUtc: '2013-02-04T08:00:00+00:00',
                                },
                              ],
                            }),
                        )
                        .meta({
                          description: 'Contains the delivery windows available for the SLA.',
                          examples: [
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
                      deliveryChannel: z
                        .string()
                        .meta({
                          description:
                            'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                          examples: ['pickup-in-point'],
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'Identifier of the delivery method.',
                          examples: ['Curbside pickup'],
                        }),
                      name: z
                        .string()
                        .meta({
                          description: 'Name of the delivery method.',
                          examples: ['Curbside pickup'],
                        }),
                      pickupStoreInfo: z
                        .object({
                          additionalInfo: z
                            .string()
                            .meta({
                              description:
                                'Description or extra information about the pickup point.',
                              examples: ['Pick up your order at the cashier.'],
                            }),
                          address: z
                            .object({
                              addressId: z
                                .string()
                                .meta({
                                  description: 'Identifies the pickup point.',
                                  examples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                }),
                              addressType: z
                                .string()
                                .meta({
                                  description: 'The possible value is pickup.',
                                  examples: ['pickup'],
                                }),
                              city: z
                                .string()
                                .meta({
                                  description: "Pickup point's city.",
                                  examples: ['Rio de Janeiro'],
                                }),
                              complement: z
                                .string()
                                .meta({
                                  description: 'Complement of the pickup point address.',
                                  examples: ['2nd floor'],
                                }),
                              country: z
                                .string()
                                .meta({
                                  description:
                                    '3-digit ISO code of the country where the pickup point is located.',
                                  examples: ['BRA'],
                                }),
                              geoCoordinates: z
                                .array(
                                  z
                                    .number()
                                    .meta({
                                      description:
                                        'Contains the geographic coordinates of the pickup point.',
                                      examples: [25.401705],
                                    }),
                                )
                                .meta({
                                  description:
                                    'Contains the geographic coordinates of the pickup point.',
                                  examples: [[-49.334934, 25.401705]],
                                }),
                              neighborhood: z
                                .string()
                                .meta({
                                  description: 'Neighborhood where the pickup point is located.',
                                  examples: ['Botafogo'],
                                }),
                              number: z
                                .string()
                                .meta({
                                  description: 'Address number of the pickup point.',
                                  examples: ['100'],
                                }),
                              postalCode: z
                                .string()
                                .meta({
                                  description:
                                    'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                  examples: ['82320-040'],
                                }),
                              receiverName: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'Name of the person who will receive the product. May be sent as `null`.',
                                  examples: ['Juliana'],
                                }),
                              reference: z
                                .string()
                                .nullable()
                                .meta({
                                  description: 'A reference for the pickup point address. ',
                                  examples: ['Right next to the Unicorn statue.'],
                                }),
                              state: z
                                .string()
                                .meta({ description: "Pickup point's state.", examples: ['RJ'] }),
                              street: z
                                .string()
                                .meta({
                                  description: 'Street where the pickup point is located.',
                                  examples: ['Rua Praia de Botafogo'],
                                }),
                            })
                            .meta({
                              description: 'Address data of the pickup point.',
                              examples: [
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
                          friendlyName: z
                            .string()
                            .meta({
                              description: 'Friendly name of the pickup point.',
                              examples: ['Store ABC'],
                            }),
                          isPickupStore: z
                            .boolean()
                            .meta({
                              description: '`true` if it is a pickup point.',
                              examples: [true],
                            }),
                        })
                        .nullable()
                        .meta({
                          description:
                            'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                          examples: [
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
                      price: z
                        .int()
                        .meta({
                          description: 'Delivery price. The two last digits are the cents.',
                          examples: [846],
                        }),
                      shippingEstimate: z
                        .string()
                        .meta({
                          description:
                            'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                          examples: ['19bd'],
                        }),
                    })
                    .meta({
                      description: 'Object with delivery methods information.',
                      examples: [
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
                )
                .meta({
                  description: 'Contains the available delivery methods.',
                  examples: [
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
              stockBalance: z
                .int()
                .meta({ description: 'Stock balance of the SKU.', examples: [199] }),
            })
            .meta({
              description: 'An explanation about the purpose of this instance.',
              examples: [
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
        )
        .meta({
          description:
            'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
          examples: [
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
      postalCode: z
        .string()
        .meta({
          description:
            'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          examples: ['80250000'],
        }),
    })
    .meta({
      description: 'Expected response body of fulfillment simulation',
      examples: [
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
})

export const postFulfillmentEndpointPvtOrdersHandler = defineHandler({
  param: z.object({
    fulfillmentEndpoint: z
      .string()
      .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
  }),
  header: z.object({
    'content-length': z.string().meta({ examples: ['2183'] }),
    authorization: z.string().meta({ examples: ['VTEX key="appKey" token="appToken"'] }),
    'x-vtex-api-appkey': z.string().meta({ examples: ['appKey'] }),
    'x-vtex-api-apptoken': z.string().meta({ examples: ['appToken'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'accept-enconding': z.string().meta({ examples: ['gzip, deflate'] }),
    'x-vtex-operation-id': z.string().meta({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
    'x-forwarded-proto': z.string().meta({ examples: ['https'] }),
    'x-forwarded-for': z
      .string()
      .meta({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
    'x-vtex-cache-client-bypass': z.string().meta({ examples: ['1'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    traceparent: z
      .string()
      .meta({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
  }),
  json: OrderPlacementSchema,
})

export const postFulfillmentEndpointPvtOrdersOrderIdCancelHandler = defineHandler({
  param: z.object({
    fulfillmentEndpoint: z.string().meta({ examples: ['marketplaceexample.externalseller.com'] }),
    orderId: z.string().default('1138342255777-01'),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    marketplaceOrderId: z
      .string()
      .default('1138342255777-01')
      .meta({
        description:
          'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      }),
  }),
})

export const postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler = defineHandler({
  param: z.object({
    fulfillmentEndpoint: z
      .string()
      .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
    sellerOrderId: z.string().meta({ examples: ['00-1268540501456-01'] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().default('application/json'),
  }),
  json: z.object({
    marketplaceOrderId: z
      .string()
      .meta({
        description:
          'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
        examples: ['1138342255777-01'],
      }),
  }),
})

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelHandler =
  defineHandler({
    param: z.object({
      marketplaceServicesEndpoint: z
        .string()
        .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    json: z.object({
      reason: z
        .string()
        .meta({
          description: "Insert here the reason for the order's cancellation.",
          examples: ['Product is unavailable'],
        }),
    }),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceHandler =
  defineHandler({
    param: z.object({
      marketplaceServicesEndpoint: z
        .string()
        .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    json: z.object({
      courier: z
        .string()
        .meta({ description: 'Courier, if available on invoice.', examples: ['courier-example'] })
        .exactOptional(),
      invoiceNumber: z.string().meta({ description: 'Invoice number', examples: ['NFe-00002'] }),
      invoiceValue: z
        .int()
        .meta({ description: 'Invoice value.', examples: [6000] })
        .exactOptional(),
      issuanceDate: z
        .string()
        .meta({ description: 'Issuance date.', examples: ['2021-05-21T10:00:00'] })
        .exactOptional(),
      items: z
        .array(
          z
            .object({
              id: z.string().meta({ description: 'SKU ID.', examples: ['6'] }),
              price: z.int().meta({ description: 'Price of the item.', examples: [5500] }),
              quantity: z
                .int()
                .meta({ description: 'Quantity of items of the SKU in the cart.', examples: [1] }),
            })
            .meta({ description: '' }),
        )
        .meta({ description: 'Array containing the order items.' }),
      trackingNumber: z
        .string()
        .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
        .exactOptional(),
      trackingUrl: z
        .string()
        .meta({ description: 'Tracking URL.', examples: ['https://courier-example.com/tracking'] })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
          examples: ['Output'],
        }),
    }),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberHandler =
  defineHandler({
    param: z.object({
      marketplaceServicesEndpoint: z
        .string()
        .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    json: z.object({
      courier: z
        .string()
        .meta({ description: 'Courier.', examples: ['courier-example'] })
        .exactOptional(),
      dispatchedDate: z
        .string()
        .meta({ description: 'Date of order dispatch.', examples: ['2021-06-09'] })
        .exactOptional(),
      trackingNumber: z
        .string()
        .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
        .exactOptional(),
      trackingUrl: z
        .string()
        .meta({ description: 'Tracking URL.', examples: ['https://courier-example.com/tracking'] })
        .exactOptional(),
    }),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingHandler =
  defineHandler({
    param: z.object({
      marketplaceServicesEndpoint: z
        .string()
        .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    json: z.object({
      events: z
        .array(
          z.object({
            city: z
              .string()
              .meta({ description: 'City where the event ocurred.', examples: ['Rio de Janeiro'] })
              .exactOptional(),
            date: z
              .string()
              .meta({ description: 'Date when event ocurred.', examples: ['2021-03-16'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'Description of the event.', examples: ['Order delivered.'] })
              .exactOptional(),
            state: z
              .string()
              .meta({ description: 'State where the event ocurred.', examples: ['Rio de Janeiro'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array containing information on each tracking event received.' })
        .exactOptional(),
      isDelivered: z
        .boolean()
        .meta({
          description: 'Indicates if order has been delivered. `false` if it is in transit.',
          examples: [true],
        }),
    }),
  })
