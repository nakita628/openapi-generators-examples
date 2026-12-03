import { Type, type Static } from 'typebox'

export const ApproveorderSchema = Type.Object(
  {
    accountName: Type.Union([
      Type.String({
        description: 'String that indicates which account made the request.',
        examples: ['accountName'],
      }),
      Type.Null(),
    ]),
    code: Type.String({
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
      examples: ['SOI001'],
    }),
    errors: Type.Union([
      Type.Array(
        Type.Object(
          {
            code: Type.String({
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
              examples: ['FMT005'],
            }),
            description: Type.String({
              description:
                'String containing the error message/description returned by the source.',
              examples: ['Message describing the error.'],
            }),
            source: Type.String({
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
              examples: ['Fulfillment'],
            }),
          },
          {
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          },
        ),
        { description: 'List with errors related to the response, if there is any.' },
      ),
      Type.Null(),
    ]),
    fields: Type.Union([
      Type.Object(
        {
          fields: Type.Optional(
            Type.Object(
              {
                franchiseOrderId: Type.Optional(
                  Type.String({
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    examples: ['432874921387409182347'],
                  }),
                ),
                mainOrderId: Type.String({
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                  examples: ['MKP-123456789'],
                }),
              },
              {
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              },
            ),
          ),
        },
        {
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
          examples: [{ franchiseOrderId: '38475934875' }],
        },
      ),
      Type.Null(),
    ]),
    flow: Type.String({
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
      examples: ['ApproveOrder'],
    }),
    marketplaceOrderId: Type.Union([
      Type.String({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
      Type.Null(),
    ]),
    message: Type.String({
      description: 'String with a message explaining the code returned in the response.',
      examples: ['The order was integrated into VTEX successfully'],
    }),
    operationId: Type.Union([
      Type.String({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
      Type.Null(),
    ]),
    success: Type.Boolean({
      description: 'Boolean that indicates if the response is successful or not.',
      examples: [true],
    }),
  },
  {
    ref: 'Approveorder',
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
  },
)

export type Approveorder = Static<typeof ApproveorderSchema>

export const ClientProfileDataSchema = Type.Object(
  {
    corporateDocument: Type.Union([
      Type.String({
        description: 'String with the company’s document number, in case of corporate orders.',
        examples: ['99999999999'],
      }),
      Type.Null(),
    ]),
    corporateName: Type.Union([
      Type.String({
        description: 'String with the company’s name, in case of corporate orders.',
        examples: ['The Witcher Inc.'],
      }),
      Type.Null(),
    ]),
    corporatePhone: Type.Union([
      Type.String({
        description: 'String with the company’s phone number, in case of corporate orders.',
        examples: ['99999999999'],
      }),
      Type.Null(),
    ]),
    document: Type.String({
      description: 'String with the customer’s document number.',
      examples: ['99999999999'],
    }),
    email: Type.String({
      description: "String with the customer's email.",
      examples: ['cirilla@cintra.com'],
    }),
    firstName: Type.String({
      description: "String with the customer's first name.",
      examples: ['Cirilla'],
    }),
    lastName: Type.String({
      description: 'String with the customer’s surname.',
      examples: ['Cintra'],
    }),
    phone: Type.String({
      description: 'String with the customer’s phone number.',
      examples: ['99999999999'],
    }),
    stateInscription: Type.Union([
      Type.String({
        description: 'String with the company’s state registration, in case of corporate orders.',
        examples: ['99999999999'],
      }),
      Type.Null(),
    ]),
    tradeName: Type.Union([
      Type.String({
        description: 'String with the company’s fantasy name, in case of corporate orders.',
        examples: ['The Witcher'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ClientProfileData',
    description:
      "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  },
)

export type ClientProfileData = Static<typeof ClientProfileDataSchema>

export const FieldsSchema = Type.Object(
  {
    marketplacePaymentMethod: Type.String({
      description: "String with field's key and value.",
      examples: ['credit card'],
    }),
  },
  {
    ref: 'Fields',
    description:
      'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
    examples: [{ marketplacePaymentMethod: 'credit card' }],
  },
)

export type Fields = Static<typeof FieldsSchema>

export const CustomAppSchema = Type.Object(
  {
    fields: FieldsSchema,
    id: Type.String({ description: "App's ID.", examples: ['ID'] }),
    major: Type.Integer({
      description: 'Integer with the major version of the app. Optional, defaulting to one.',
      examples: [1],
    }),
  },
  {
    ref: 'CustomApp',
    examples: [
      {
        fields: { marketplacePaymentMethod: 'credit card' },
        id: 'marketplace-integration',
        major: 1,
      },
    ],
  },
)

export type CustomApp = Static<typeof CustomAppSchema>

export const CustomDataSchema = Type.Object(
  { customApps: Type.Array(CustomAppSchema, { description: '' }) },
  {
    ref: 'CustomData',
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
  },
)

export type CustomData = Static<typeof CustomDataSchema>

export const DeliveryIdsSchema = Type.Object(
  {
    warehouseId: Type.String({
      description:
        'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
      examples: ['AR1'],
    }),
  },
  {
    ref: 'DeliveryIds',
    description:
      'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
    examples: [{ warehouseId: 'AR1' }],
  },
)

export type DeliveryIds = Static<typeof DeliveryIdsSchema>

export const DeliverybyfranchisesellerSchema = Type.Object(
  {
    accountName: Type.String({
      description: 'String that indicates which account made the request.',
      examples: ['accountName'],
    }),
    code: Type.String({
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      examples: ['SOI001'],
    }),
    errors: Type.Union([
      Type.Array(
        Type.Object(
          {
            code: Type.String({
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
              examples: ['FMT005'],
            }),
            description: Type.String({
              description:
                'String containing the error message/description returned by the source.',
              examples: ['Message describing the error.'],
            }),
            source: Type.String({
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
              examples: ['Fulfillment'],
            }),
          },
          {
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      Type.Null(),
    ]),
    fields: Type.Union([
      Type.Object(
        {
          fields: Type.Optional(
            Type.Object(
              {
                franchiseOrderId: Type.Optional(
                  Type.String({
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    examples: ['432874921387409182347'],
                  }),
                ),
                mainOrderId: Type.String({
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                  examples: ['MKP-123456789'],
                }),
              },
              {
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              },
            ),
          ),
        },
        {
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
          examples: [{ franchiseOrderId: '38475934875' }],
        },
      ),
      Type.Null(),
    ]),
    flow: Type.String({
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      examples: ['ApproveOrder'],
    }),
    marketplaceOrderId: Type.Union([
      Type.String({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
      Type.Null(),
    ]),
    message: Type.Union([
      Type.String({
        description: 'String with a message explaining the code returned in the response. ',
        examples: ['The order was integrated into VTEX successfully'],
      }),
      Type.Null(),
    ]),
    operationId: Type.Union([
      Type.String({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
      Type.Null(),
    ]),
    success: Type.Boolean({
      description: 'Boolean that indicates if the response is successful or not.',
      examples: [true],
    }),
  },
  {
    ref: 'Deliverybyfranchiseseller',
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
  },
)

export type Deliverybyfranchiseseller = Static<typeof DeliverybyfranchisesellerSchema>

export const DeliverybysellerSchema = Type.Object(
  {
    accountName: Type.String({
      description: 'String that indicates which account made the request.',
      examples: ['accountName'],
    }),
    code: Type.String({
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      examples: ['SOI001'],
    }),
    errors: Type.Union([
      Type.Array(
        Type.Object(
          {
            code: Type.String({
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
              examples: ['FMT005'],
            }),
            description: Type.String({
              description:
                'String containing the error message/description returned by the source.',
              examples: ['Message describing the error.'],
            }),
            source: Type.String({
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
              examples: ['Fulfillment'],
            }),
          },
          {
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      Type.Null(),
    ]),
    fields: Type.Union([
      Type.Object(
        {
          fields: Type.Optional(
            Type.Object(
              {
                franchiseOrderId: Type.Optional(
                  Type.String({
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    examples: ['432874921387409182347'],
                  }),
                ),
                mainOrderId: Type.String({
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                  examples: ['MKP-123456789'],
                }),
              },
              {
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              },
            ),
          ),
        },
        {
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
          examples: [{ franchiseOrderId: '38475934875' }],
        },
      ),
      Type.Null(),
    ]),
    flow: Type.String({
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      examples: ['ApproveOrder'],
    }),
    marketplaceOrderId: Type.Union([
      Type.String({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
      Type.Null(),
    ]),
    message: Type.String({
      description: 'String with a message explaining the code returned in the response. ',
      examples: ['The order was integrated into VTEX successfully'],
    }),
    operationId: Type.Union([
      Type.String({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
      Type.Null(),
    ]),
    success: Type.Boolean({
      description: 'Boolean that indicates if the response is successful or not.',
      examples: [true],
    }),
  },
  {
    ref: 'Deliverybyseller',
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
  },
)

export type Deliverybyseller = Static<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = Type.Object(
  {
    paymentMethods: Type.Array(Type.String(), {
      description:
        'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
      examples: [['creditCardPaymentGroup']],
    }),
  },
  {
    ref: 'UserPaymentInfo',
    description:
      'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
    examples: [{ paymentMethods: ['creditCardPaymentGroup'] }],
  },
)

export type UserPaymentInfo = Static<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = Type.Object(
  { userPaymentInfo: UserPaymentInfoSchema },
  {
    ref: 'InvoiceData',
    description: "Object with the order's billing data.",
    examples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }],
  },
)

export type InvoiceData = Static<typeof InvoiceDataSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.String({ description: 'String with the SKU ID in VTEX’s catalog.', examples: ['1'] }),
    price: Type.Integer({
      description:
        'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
      examples: [11050],
    }),
    quantity: Type.Integer({
      description:
        'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
      examples: [10],
    }),
  },
  { ref: 'Item', examples: [{ id: '1', price: 975, quantity: 1 }] },
)

export type Item = Static<typeof ItemSchema>

export const LogisticsInfoSchema = Type.Object(
  {
    deliveryIds: DeliveryIdsSchema,
    lockTTL: Type.String({
      description:
        "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
      examples: ['5d'],
    }),
    price: Type.Integer({
      description:
        'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
      examples: [2050],
    }),
    selectedDeliveryChannel: Type.String({
      description:
        'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
      examples: ['delivery'],
    }),
    selectedSla: Type.String({
      description: 'String with the selected delivery SLA.',
      examples: ['T-G1-2-Express'],
    }),
    shippingEstimate: Type.String({
      description:
        "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
      examples: ['7d'],
    }),
  },
  {
    ref: 'LogisticsInfo',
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
  },
)

export type LogisticsInfo = Static<typeof LogisticsInfoSchema>

export const GeoCoordinatesSchema = Type.Object(
  {
    latitude: Type.String({
      description:
        'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
      examples: ['-25.4158764'],
    }),
    longitude: Type.String({
      description:
        'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
      examples: ['-49.342759'],
    }),
  },
  {
    ref: 'GeoCoordinates',
    description:
      'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  },
)

export type GeoCoordinates = Static<typeof GeoCoordinatesSchema>

export const SelectedAddressSchema = Type.Object(
  {
    addressId: Type.String({
      description:
        'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
      examples: ['1'],
    }),
    addressType: Type.String({
      description:
        'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
      examples: ['commercial'],
    }),
    city: Type.Optional(
      Type.String({ description: 'String with the city’s name.', examples: ['City'] }),
    ),
    complement: Type.Optional(
      Type.String({
        description: "String with the address' complement, like building name, or extra number.",
        examples: ['Complement to address'],
      }),
    ),
    country: Type.String({
      description: "String with the state's name, filled in with three letter code.",
      examples: ['BRA'],
    }),
    geoCoordinates: Type.Optional(GeoCoordinatesSchema),
    neighborhood: Type.Optional(
      Type.String({
        description: "String with the neighborhood's name.",
        examples: ["Neighborhood's name"],
      }),
    ),
    number: Type.Optional(
      Type.String({ description: "String with the street's number.", examples: ['1986'] }),
    ),
    postalCode: Type.String({
      description: "String with the address' postal code.",
      examples: ['81020-235'],
    }),
    receiverName: Type.String({
      description: 'String with the name of the person responsible for receiving the order.',
      examples: ['Yennefer of Vengerberg'],
    }),
    state: Type.Optional(
      Type.String({
        description: "String with the state's name, filled in with two letter code.",
        examples: ['RJ'],
      }),
    ),
    street: Type.Optional(
      Type.String({
        description: "String with the street's name.",
        examples: ['The Witcher Avenue'],
      }),
    ),
  },
  {
    ref: 'SelectedAddress',
    description:
      'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  },
)

export type SelectedAddress = Static<typeof SelectedAddressSchema>

export const ShippingDataSchema = Type.Object(
  {
    isFob: Type.Boolean({
      description:
        "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
      examples: [false],
    }),
    isMarketplaceFulfillment: Type.Boolean({
      description:
        "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
      examples: [false],
    }),
    logisticsInfo: Type.Array(LogisticsInfoSchema, {
      description:
        'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
    }),
    selectedAddresses: Type.Array(SelectedAddressSchema, { description: '' }),
  },
  { ref: 'ShippingData' },
)

export type ShippingData = Static<typeof ShippingDataSchema>

export const EnqueueNewOrderRequestSchema = Type.Object(
  {
    allowFranchises: Type.Boolean({
      description:
        'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
      examples: [false],
    }),
    clientProfileData: ClientProfileDataSchema,
    connectorEndpoint: Type.Optional(
      Type.String({
        description:
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        examples: ['https://{{externalconnector.com}}/api/vtex'],
      }),
    ),
    connectorName: Type.Optional(
      Type.String({
        description:
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        examples: ['connectorName'],
      }),
    ),
    customData: Type.Optional(CustomDataSchema),
    invoiceData: InvoiceDataSchema,
    items: Type.Array(ItemSchema),
    marketplaceOrderId: Type.String({
      description: "String that indicates the order's ID in the marketplace.",
      examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
    }),
    marketplaceOrderStatus: Type.String({
      description:
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
      examples: ['new'],
    }),
    marketplacePaymentValue: Type.Integer({
      description:
        'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
      examples: [11050],
    }),
    pickupAccountName: Type.Optional(
      Type.String({
        description:
          'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
        examples: ['accountName'],
      }),
    ),
    shippingData: ShippingDataSchema,
  },
  {
    ref: 'EnqueueNewOrderRequest',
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
  },
)

export type EnqueueNewOrderRequest = Static<typeof EnqueueNewOrderRequestSchema>

export const PickupInPointSchema = Type.Object(
  {
    accountName: Type.String({
      description: 'String that indicates which account made the request.',
      examples: ['accountName'],
    }),
    code: Type.String({
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      examples: ['SOI001'],
    }),
    errors: Type.Union([
      Type.Array(
        Type.Object(
          {
            code: Type.String({
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
              examples: ['FMT005'],
            }),
            description: Type.String({
              description:
                'String containing the error message/description returned by the source.',
              examples: ['Message describing the error.'],
            }),
            source: Type.String({
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
              examples: ['Fulfillment'],
            }),
          },
          {
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      Type.Null(),
    ]),
    fields: Type.Union([
      Type.Object(
        {
          fields: Type.Optional(
            Type.Object(
              {
                franchiseOrderId: Type.Optional(
                  Type.String({
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    examples: ['432874921387409182347'],
                  }),
                ),
                mainOrderId: Type.String({
                  description: "String with the order's ID inside the main seller account in VTEX.",
                  examples: ['MKP-123456789'],
                }),
              },
              {
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              },
            ),
          ),
        },
        {
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
          examples: [{ franchiseOrderId: '38475934875' }],
        },
      ),
      Type.Null(),
    ]),
    flow: Type.String({
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      examples: ['ApproveOrder'],
    }),
    marketplaceOrderId: Type.Union([
      Type.String({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
      Type.Null(),
    ]),
    message: Type.String({
      description: 'String with a message explaining the code returned in the response. ',
      examples: ['The order was integrated into VTEX successfully'],
    }),
    operationId: Type.Union([
      Type.String({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
      Type.Null(),
    ]),
    success: Type.Boolean({
      description: 'Boolean that indicates if the response is successful or not.',
      examples: [true],
    }),
  },
  {
    ref: 'Pickup-in-point',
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
  },
)

export type PickupInPoint = Static<typeof PickupInPointSchema>

export const PickupInPointfranchiseSchema = Type.Object(
  {
    accountName: Type.String({
      description: 'String that indicates which account made the request.',
      examples: ['accountName'],
    }),
    code: Type.String({
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      examples: ['SOI001'],
    }),
    errors: Type.Union([
      Type.Array(
        Type.Object(
          {
            code: Type.String({
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
              examples: ['FMT005'],
            }),
            description: Type.String({
              description:
                'String containing the error message/description returned by the source.',
              examples: ['Message describing the error.'],
            }),
            source: Type.String({
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
              examples: ['Fulfillment'],
            }),
          },
          {
            examples: [
              {
                code: 'FMT005',
                description: 'Message describing the error.',
                source: 'Fulfillment',
              },
            ],
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      Type.Null(),
    ]),
    fields: Type.Union([
      Type.Object(
        {
          fields: Type.Optional(
            Type.Object(
              {
                franchiseOrderId: Type.Optional(
                  Type.String({
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    examples: ['432874921387409182347'],
                  }),
                ),
                mainOrderId: Type.String({
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                  examples: ['MKP-123456789'],
                }),
              },
              {
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              },
            ),
          ),
        },
        {
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
          examples: [{ franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' }],
        },
      ),
      Type.Null(),
    ]),
    flow: Type.String({
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      examples: ['ApproveOrder'],
    }),
    marketplaceOrderId: Type.Union([
      Type.String({
        description: "String that indicates the order's ID in the marketplace.",
        examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
      }),
      Type.Null(),
    ]),
    message: Type.String({
      description: 'String with a message explaining the code returned in the response. ',
      examples: ['The order was integrated into VTEX successfully'],
    }),
    operationId: Type.Union([
      Type.String({
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
        examples: ['1234567'],
      }),
      Type.Null(),
    ]),
    success: Type.Boolean({
      description: 'Boolean that indicates if the response is successful or not.',
      examples: [true],
    }),
  },
  {
    ref: 'Pickup-in-pointfranchise',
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
  },
)

export type PickupInPointfranchise = Static<typeof PickupInPointfranchiseSchema>

export const UpdateOrderStatusRequestSchema = Type.Object(
  {
    connectorEndpoint: Type.String({
      description:
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      examples: ['https://{{externalconnector.com}}/api/vtex'],
    }),
    connectorName: Type.String({
      description:
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      examples: ['connectorName'],
    }),
    marketplaceOrderId: Type.String({
      description: "String that indicates the order's ID in the marketplace.",
      examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
    }),
    marketplaceOrderStatus: Type.String({
      description:
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
      examples: ['new'],
    }),
  },
  {
    ref: 'UpdateOrderStatusRequest',
    examples: [
      {
        connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
        connectorName: 'Skyhub',
        marketplaceOrderId: '{{$guid}}',
        marketplaceOrderStatus: 'APPROVED',
      },
    ],
  },
)

export type UpdateOrderStatusRequest = Static<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = Type.Object(
  {
    CategoryTreeProcessingNotificationEndpoint: Type.Optional(
      Type.String({
        description:
          "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
        examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
      }),
    ),
    categoryTreeEndPoint: Type.String({
      description:
        'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
      examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories'],
    }),
    displayName: Type.String({
      description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
      examples: ['Marketplace A'],
    }),
    mappingEndPoint: Type.String({
      description: 'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
      examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
    }),
    properties: Type.Object(
      {},
      { required: ['allowsRemap'], description: 'Refers to the `allowsRemap` property.' },
    ),
  },
  { ref: 'VtexMapperRegistration' },
)

export type VtexMapperRegistration = Static<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Service identifier.', examples: [7436] })),
    name: Type.Optional(Type.String({ description: 'Service name.', examples: ['name'] })),
    price: Type.Optional(
      Type.Integer({
        description: 'Service price. The last two digits are the cents.',
        examples: [10],
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Service type.', examples: ['type'] })),
  },
  { ref: 'bundleItemsItem' },
)

export type BundleItemsItem = Static<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = Type.Object(
  {
    id: Type.String({ description: 'SKU ID.', examples: ['6'] }),
    quantity: Type.Integer({
      description: 'Quantity of items of the SKU in the cart.',
      examples: [1],
    }),
    seller: Type.String({ description: 'ID of the seller registered in VTEX.', examples: ['01'] }),
  },
  { ref: 'fulfillmentItem' },
)

export type FulfillmentItem = Static<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'Content referring to the customization requested by the customer.',
        examples: ['content-example'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Attachment name.', examples: ['name-example'] }),
    ),
  },
  { ref: 'itemAttachment' },
)

export type ItemAttachment = Static<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = Type.Object(
  {
    clientProfileData: Type.Optional(
      Type.Object(
        {
          corporateDocument: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Corporate document, if the customer is a legal entity.',
                examples: ['12345678000100'],
              }),
              Type.Null(),
            ]),
          ),
          corporateName: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Company name, if the customer is a legal entity.',
                examples: ['company-name'],
              }),
              Type.Null(),
            ]),
          ),
          corporatePhone: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Corporate phone number, if the customer is a legal entity.',
                examples: ['+551100988887777'],
              }),
              Type.Null(),
            ]),
          ),
          document: Type.String({
            description: 'Document number informed by the customer.',
            examples: ['123456789'],
          }),
          documentType: Type.String({
            description: 'Type of the document informed by the customer.',
            examples: ['cpf'],
          }),
          email: Type.String({
            description: "Customer's email address.",
            examples: ['customer@examplemail.com'],
          }),
          firstName: Type.String({
            description: "Customer's first name.",
            examples: ['first-name'],
          }),
          isCorporate: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: '`true` if the customer is a legal entity.',
                default: false,
              }),
              Type.Null(),
            ]),
          ),
          lastName: Type.String({ description: "Customer's last name.", examples: ['last-name'] }),
          phone: Type.Optional(
            Type.String({ description: "Customer's phone number.", examples: ['+55110988887777'] }),
          ),
          stateInscription: Type.Optional(
            Type.Union([
              Type.String({
                description: 'State inscription, if the customer is a legal entity.',
                examples: ['12345678'],
              }),
              Type.Null(),
            ]),
          ),
          tradeName: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Trade name, if the customer is a legal entity.',
                examples: ['trade-name'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: "Customer's profile information." },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          attachments: Type.Optional(
            Type.Array(Type.Any(), { description: 'Array containing information on attachments.' }),
          ),
          bundleItems: Type.Optional(
            Type.Array(BundleItemsItemSchema, {
              description:
                'Information on services sold along with the SKU. Example: a gift package.',
            }),
          ),
          commission: Type.Optional(Type.Integer({ description: 'Comission.', examples: [0] })),
          freightCommission: Type.Optional(
            Type.Integer({ description: 'Freight comission.', examples: [0] }),
          ),
          id: Type.Optional(Type.String({ description: 'SKU ID.', examples: ['123456789abc'] })),
          isGift: Type.Optional(Type.Boolean({ description: '`true` if the item is a gift.' })),
          itemsAttachment: Type.Optional(
            Type.Array(ItemAttachmentSchema, { description: 'Attachments sold with the SKU.' }),
          ),
          measurementUnit: Type.Optional(
            Type.String({ description: 'SKU measurement unit.', examples: ['g'] }),
          ),
          price: Type.Optional(
            Type.Integer({
              description:
                'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
              examples: [2499],
            }),
          ),
          priceTags: Type.Optional(
            Type.Array(
              Type.Object({
                identifier: Type.Optional(
                  Type.String({
                    description: 'Price tag identifier.',
                    examples: ['1234abc-5678b-1234c'],
                  }),
                ),
                isPercentual: Type.Optional(
                  Type.Boolean({
                    description: '`true` if price tag value is applied through a percentage.',
                    examples: [false],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Price tag name.',
                    examples: ['discount@name-1234abc-5678b-1234c'],
                  }),
                ),
                rawValue: Type.Optional(
                  Type.Integer({ description: 'Price tag value.', examples: [-12] }),
                ),
                value: Type.Optional(
                  Type.Integer({ description: 'Price tag raw value.', examples: [-1200] }),
                ),
              }),
              {
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              },
            ),
          ),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of the item.', examples: [1] }),
          ),
          seller: Type.Optional(
            Type.String({
              description: 'ID of the seller registered in VTEX.',
              examples: ['seller-example'],
            }),
          ),
          unitMultiplier: Type.Optional(
            Type.Integer({ description: 'SKU unit multiplier.', examples: [1] }),
          ),
        }),
        { description: 'Array of objects containing data about each SKU in the cart.' },
      ),
    ),
    marketingData: Type.Optional(
      Type.Object(
        {
          utmCampaign: Type.Optional(
            Type.String({ description: 'UTM campaign', examples: ['Black friday'] }),
          ),
          utmMedium: Type.Optional(Type.String({ description: 'UTM medium.', examples: ['CPC'] })),
          utmSource: Type.Optional(
            Type.String({ description: 'UTM source.', examples: ['Facebook'] }),
          ),
          utmiCampaign: Type.Optional(
            Type.String({
              description: 'utmi_campaign (internal utm)',
              examples: ['utmi_campaign-exmaple'],
            }),
          ),
          utmiPage: Type.Optional(
            Type.String({
              description: 'utmi_page (internal utm)',
              examples: ['utmi_page-example'],
            }),
          ),
          utmiPart: Type.Optional(
            Type.String({
              description: 'utmi_part (internal utm)',
              examples: ['utmi_part-exmaple'],
            }),
          ),
        },
        {
          description:
            'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
        },
      ),
    ),
    marketplaceOrderId: Type.Optional(
      Type.String({
        description: 'Identifies the order in the marketplace.',
        examples: ['1138342255777-01'],
      }),
    ),
    marketplacePaymentValue: Type.Optional(
      Type.Integer({
        description:
          'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
        examples: [2499],
      }),
    ),
    marketplaceServicesEndpoint: Type.Optional(
      Type.String({
        description:
          'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
        examples: ['https://marketplaceservicesendpoint.myvtex.com/'],
      }),
    ),
    openTextField: Type.Optional(
      Type.String({
        description:
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        examples: ['open-text-example'],
      }),
    ),
    paymentData: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
            default: null,
          },
        ),
        Type.Null(),
      ]),
    ),
    shippingData: Type.Optional(
      Type.Object(
        {
          address: Type.Optional(
            Type.Object(
              {
                addressId: Type.Optional(
                  Type.String({ description: 'Address ID.', examples: ['Home'] }),
                ),
                addressType: Type.String({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  examples: ['residential'],
                }),
                city: Type.String({
                  description: 'City of the shipping address.',
                  examples: ['Rio de Janeiro'],
                }),
                complement: Type.Optional(
                  Type.String({
                    description: 'Complement to the shipping address in case it applies.',
                    examples: ['3rd floor'],
                  }),
                ),
                country: Type.String({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  examples: ['BRA'],
                }),
                geoCoordinates: Type.Optional(
                  Type.Array(Type.String({ examples: ['00.00000'] }), {
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                neighborhood: Type.String({
                  description: 'Neighborhood of the shipping address.',
                  examples: ['Botafogo'],
                }),
                number: Type.String({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  examples: ['300'],
                }),
                postalCode: Type.String({ description: 'Postal Code.', examples: ['12345-000'] }),
                receiverName: Type.String({
                  description: 'Name of the person who is going to receive the order.',
                  examples: ['receiver-name'],
                }),
                reference: Type.Optional(
                  Type.String({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    examples: ['Grey building'],
                  }),
                ),
                state: Type.String({
                  description: 'State of the shipping address.',
                  examples: ['Rio de Janeiro'],
                }),
                street: Type.String({
                  description: 'Street of the shipping address.',
                  examples: ['Praia de Botafogo'],
                }),
              },
              { description: 'Shipping address.' },
            ),
          ),
          logisticsInfo: Type.Optional(
            Type.Array(
              Type.Object({
                deliveryWindow: Type.Optional(
                  Type.Object(
                    {
                      endDateUtc: Type.Optional(
                        Type.String({
                          description: 'Scheduled delivery window end date in UTC.',
                          examples: ['2016-04-20T12:00:00+00:00'],
                        }),
                      ),
                      listPrice: Type.Optional(
                        Type.Number({
                          description: 'Scheduled delivery window list price.',
                          examples: [10],
                        }),
                      ),
                      startDateUtc: Type.Optional(
                        Type.String({
                          description: 'Scheduled delivery window start date in UTC.',
                          examples: ['2016-04-20T08:00:00+00:00'],
                        }),
                      ),
                    },
                    {
                      description:
                        'Scheduled delivery window information, in case it applies to the item.',
                    },
                  ),
                ),
                itemIndex: Type.Integer({
                  description: 'Index of the item in the `items` array, starting from 0.',
                  examples: [0],
                }),
                lockTTL: Type.Optional(
                  Type.String({
                    description: 'Logistics reservation waiting time.',
                    examples: ['8d'],
                  }),
                ),
                price: Type.Integer({
                  description:
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  examples: [1099],
                }),
                selectedSla: Type.String({
                  description: 'Selected shipping option',
                  examples: ['Express'],
                }),
                shippingEstimate: Type.Optional(
                  Type.String({
                    description: 'Estimated time until delivery for the item.',
                    examples: ['7d'],
                  }),
                ),
              }),
              { description: 'Array of objects containing logistics information of each item.' },
            ),
          ),
          updateStatus: Type.Optional(
            Type.String({
              description:
                'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              examples: ['updated'],
            }),
          ),
        },
        { description: 'Shipping information.' },
      ),
    ),
  },
  { ref: 'orderPlacement' },
)

export type OrderPlacement = Static<typeof OrderPlacementSchema>

export const SendCategoryMappingToVtexMapperSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(
        Type.Object({
          children: Type.Optional(
            Type.Array(
              Type.Object({
                children: Type.Optional(
                  Type.Union([
                    Type.Array(Type.Any(), {
                      description:
                        'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                      default: [],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'ID of the child  category in the marketplace.',
                    default: '1a',
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Name of the child  category in the marketplace.',
                    default: 'Kitchen',
                  }),
                ),
                specifications: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        attributeName: Type.Optional(
                          Type.String({
                            description: 'Name of the attribute sent as a specification.',
                            default: 'Color',
                          }),
                        ),
                        attributeValues: Type.Optional(
                          Type.Array(
                            Type.Optional(
                              Type.Object(
                                {
                                  valueName: Type.Optional(
                                    Type.String({
                                      description: 'Name of the value',
                                      default: 'Red',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Array of the multiple `valueNames` for the attribute specificied.',
                                  default: { valueName: 'Red' },
                                },
                              ),
                            ),
                            {
                              description: 'Values of the atttribute specified.',
                              default: [{ valueName: 'Red' }],
                            },
                          ),
                        ),
                        required: Type.Optional(
                          Type.Boolean({
                            description:
                              'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                            default: false,
                          }),
                        ),
                      },
                      {
                        description: 'Specifications of children categories.',
                        examples: [
                          {
                            attributeName: 'Color',
                            attributeValues: [{ valueName: 'Red' }],
                            required: true,
                          },
                        ],
                      },
                    ),
                    {
                      description: 'Specifications for the Product or SKU',
                      default: [
                        {
                          attributeName: 'Color',
                          attributeValues: [{ valueName: 'Red' }],
                          required: true,
                        },
                      ],
                    },
                  ),
                ),
              }),
              {
                description:
                  'Array with children categories in the marketplace, and their information.',
                default: [],
              },
            ),
          ),
          id: Type.Optional(
            Type.String({
              description: 'ID of the parent category in the marketplace.',
              default: '1',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Name of the parent category in the marketplace.',
              default: 'Appliances',
            }),
          ),
        }),
        {
          description: 'Array with Marketplace parent categories and their information.',
          default: [],
        },
      ),
    ),
    id: Type.Unknown(),
    name: Type.Unknown(),
  },
  { ref: 'sendCategoryMappingToVtexMapper' },
)

export type SendCategoryMappingToVtexMapper = Static<typeof SendCategoryMappingToVtexMapperSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
