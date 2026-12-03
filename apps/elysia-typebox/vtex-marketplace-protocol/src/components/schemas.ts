import { t } from 'elysia'

export const ApproveorderSchema = t.Object(
  {
    accountName: t.Union([
      t.String({
        example: 'accountName',
        description: 'String that indicates which account made the request.',
      }),
      t.Null(),
    ]),
    code: t.String({
      example: 'SOI001',
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
    }),
    errors: t.Union([
      t.Array(
        t.Object(
          {
            code: t.String({
              example: 'FMT005',
              title: 'code',
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
            }),
            description: t.String({
              example: 'Message describing the error.',
              title: 'description',
              description:
                'String containing the error message/description returned by the source.',
            }),
            source: t.String({
              example: 'Fulfillment',
              title: 'Checkout',
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
            }),
          },
          {
            example: {
              code: 'FMT005',
              description: 'Message describing the error.',
              source: 'Fulfillment',
            },
            title: 'errors',
          },
        ),
        { description: 'List with errors related to the response, if there is any.' },
      ),
      t.Null(),
    ]),
    fields: t.Union([
      t.Object(
        {
          fields: t.Optional(
            t.Object(
              {
                franchiseOrderId: t.Optional(
                  t.String({
                    example: '432874921387409182347',
                    title: 'The franchiseOrderId Schema',
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                  }),
                ),
                mainOrderId: t.String({
                  example: 'MKP-123456789',
                  title: 'The mainOrderId Schema',
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                }),
              },
              {
                example: {
                  franchiseOrderId: '432874921387409182347',
                  mainOrderId: 'MKP-123456789',
                },
                title: 'fields',
              },
            ),
          ),
        },
        {
          example: { franchiseOrderId: '38475934875' },
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        },
      ),
      t.Null(),
    ]),
    flow: t.String({
      example: 'ApproveOrder',
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
    }),
    marketplaceOrderId: t.Union([
      t.String({
        example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        description: "String that indicates the order's ID in the marketplace.",
      }),
      t.Null(),
    ]),
    message: t.String({
      example: 'The order was integrated into VTEX successfully',
      description: 'String with a message explaining the code returned in the response.',
    }),
    operationId: t.Union([
      t.String({
        example: '1234567',
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      }),
      t.Null(),
    ]),
    success: t.Boolean({
      example: true,
      description: 'Boolean that indicates if the response is successful or not.',
    }),
  },
  {
    example: {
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
    title: 'Approveorder',
  },
)

export const ClientProfileDataSchema = t.Object(
  {
    corporateDocument: t.Union([
      t.String({
        example: '99999999999',
        title: 'corporateDocument',
        description: 'String with the company’s document number, in case of corporate orders.',
      }),
      t.Null(),
    ]),
    corporateName: t.Union([
      t.String({
        example: 'The Witcher Inc.',
        title: 'corporateName',
        description: 'String with the company’s name, in case of corporate orders.',
      }),
      t.Null(),
    ]),
    corporatePhone: t.Union([
      t.String({
        example: '99999999999',
        title: 'corporatePhone',
        description: 'String with the company’s phone number, in case of corporate orders.',
      }),
      t.Null(),
    ]),
    document: t.String({
      example: '99999999999',
      title: 'The document schema',
      description: 'String with the customer’s document number.',
    }),
    email: t.String({
      example: 'cirilla@cintra.com',
      title: 'email',
      description: "String with the customer's email.",
    }),
    firstName: t.String({
      example: 'Cirilla',
      title: 'firstName',
      description: "String with the customer's first name.",
    }),
    lastName: t.String({
      example: 'Cintra',
      title: 'lastName',
      description: 'String with the customer’s surname.',
    }),
    phone: t.String({
      example: '99999999999',
      title: 'phone',
      description: 'String with the customer’s phone number.',
    }),
    stateInscription: t.Union([
      t.String({
        example: '99999999999',
        title: 'stateInscription',
        description: 'String with the company’s state registration, in case of corporate orders.',
      }),
      t.Null(),
    ]),
    tradeName: t.Union([
      t.String({
        example: 'The Witcher',
        title: 'tradeName',
        description: 'String with the company’s fantasy name, in case of corporate orders.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'ClientProfileData',
    description:
      "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  },
)

export const FieldsSchema = t.Object(
  {
    marketplacePaymentMethod: t.String({
      example: 'credit card',
      title: 'marketplacePaymentMethod',
      description: "String with field's key and value.",
    }),
  },
  {
    example: { marketplacePaymentMethod: 'credit card' },
    title: 'Fields',
    description:
      'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
  },
)

export const CustomAppSchema = t.Object(
  {
    fields: FieldsSchema,
    id: t.String({ example: 'ID', title: 'id', description: "App's ID." }),
    major: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      title: 'major',
      description: 'Integer with the major version of the app. Optional, defaulting to one.',
    }),
  },
  {
    example: {
      fields: { marketplacePaymentMethod: 'credit card' },
      id: 'marketplace-integration',
      major: 1,
    },
    title: 'CustomApp',
  },
)

export const CustomDataSchema = t.Object(
  { customApps: t.Array(CustomAppSchema, { description: '' }) },
  {
    example: {
      customApps: [
        {
          fields: { marketplacePaymentMethod: 'credit card' },
          id: 'marketplace-integration',
          major: 1,
        },
      ],
    },
    title: 'CustomData',
    description:
      "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
  },
)

export const DeliveryIdsSchema = t.Object(
  {
    warehouseId: t.String({
      example: 'AR1',
      description:
        'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
    }),
  },
  {
    example: { warehouseId: 'AR1' },
    title: 'DeliveryIds',
    description:
      'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
  },
)

export const DeliverybyfranchisesellerSchema = t.Object(
  {
    accountName: t.String({
      example: 'accountName',
      description: 'String that indicates which account made the request.',
    }),
    code: t.String({
      example: 'SOI001',
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    }),
    errors: t.Union([
      t.Array(
        t.Object(
          {
            code: t.String({
              example: 'FMT005',
              title: 'code',
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
            }),
            description: t.String({
              example: 'Message describing the error.',
              title: 'description',
              description:
                'String containing the error message/description returned by the source.',
            }),
            source: t.String({
              example: 'Fulfillment',
              title: 'Checkout',
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
            }),
          },
          {
            example: {
              code: 'FMT005',
              description: 'Message describing the error.',
              source: 'Fulfillment',
            },
            title: 'errors',
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      t.Null(),
    ]),
    fields: t.Union([
      t.Object(
        {
          fields: t.Optional(
            t.Object(
              {
                franchiseOrderId: t.Optional(
                  t.String({
                    example: '432874921387409182347',
                    title: 'franchiseOrderId',
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                  }),
                ),
                mainOrderId: t.String({
                  example: 'MKP-123456789',
                  title: 'mainOrderId',
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                }),
              },
              {
                example: {
                  franchiseOrderId: '432874921387409182347',
                  mainOrderId: 'MKP-123456789',
                },
                title: 'fields',
              },
            ),
          ),
        },
        {
          example: { franchiseOrderId: '38475934875' },
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        },
      ),
      t.Null(),
    ]),
    flow: t.String({
      example: 'ApproveOrder',
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    }),
    marketplaceOrderId: t.Union([
      t.String({
        example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        description: "String that indicates the order's ID in the marketplace.",
      }),
      t.Null(),
    ]),
    message: t.Union([
      t.String({
        example: 'The order was integrated into VTEX successfully',
        description: 'String with a message explaining the code returned in the response. ',
      }),
      t.Null(),
    ]),
    operationId: t.Union([
      t.String({
        example: '1234567',
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      }),
      t.Null(),
    ]),
    success: t.Boolean({
      example: true,
      description: 'Boolean that indicates if the response is successful or not.',
    }),
  },
  {
    example: {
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
    title: 'Deliverybyfranchiseseller',
  },
)

export const DeliverybysellerSchema = t.Object(
  {
    accountName: t.String({
      example: 'accountName',
      description: 'String that indicates which account made the request.',
    }),
    code: t.String({
      example: 'SOI001',
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    }),
    errors: t.Union([
      t.Array(
        t.Object(
          {
            code: t.String({
              example: 'FMT005',
              title: 'code',
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
            }),
            description: t.String({
              example: 'Message describing the error.',
              title: 'description',
              description:
                'String containing the error message/description returned by the source.',
            }),
            source: t.String({
              example: 'Fulfillment',
              title: 'Checkout',
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
            }),
          },
          {
            example: {
              code: 'FMT005',
              description: 'Message describing the error.',
              source: 'Fulfillment',
            },
            title: 'errors',
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      t.Null(),
    ]),
    fields: t.Union([
      t.Object(
        {
          fields: t.Optional(
            t.Object(
              {
                franchiseOrderId: t.Optional(
                  t.String({
                    example: '432874921387409182347',
                    title: 'franchiseOrderId',
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                  }),
                ),
                mainOrderId: t.String({
                  example: 'MKP-123456789',
                  title: 'mainOrderId',
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                }),
              },
              {
                example: {
                  franchiseOrderId: '432874921387409182347',
                  mainOrderId: 'MKP-123456789',
                },
                title: 'fields',
              },
            ),
          ),
        },
        {
          example: { franchiseOrderId: '38475934875' },
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        },
      ),
      t.Null(),
    ]),
    flow: t.String({
      example: 'ApproveOrder',
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    }),
    marketplaceOrderId: t.Union([
      t.String({
        example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        description: "String that indicates the order's ID in the marketplace.",
      }),
      t.Null(),
    ]),
    message: t.String({
      example: 'The order was integrated into VTEX successfully',
      description: 'String with a message explaining the code returned in the response. ',
    }),
    operationId: t.Union([
      t.String({
        example: '1234567',
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      }),
      t.Null(),
    ]),
    success: t.Boolean({
      example: true,
      description: 'Boolean that indicates if the response is successful or not.',
    }),
  },
  {
    example: {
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
    title: 'Deliverybyseller',
  },
)

export const UserPaymentInfoSchema = t.Object(
  {
    paymentMethods: t.Array(t.String(), {
      example: ['creditCardPaymentGroup'],
      description:
        'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
    }),
  },
  {
    example: { paymentMethods: ['creditCardPaymentGroup'] },
    title: 'UserPaymentInfo',
    description:
      'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
  },
)

export const InvoiceDataSchema = t.Object(
  { userPaymentInfo: UserPaymentInfoSchema },
  {
    example: { userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } },
    title: 'InvoiceData',
    description: "Object with the order's billing data.",
  },
)

export const ItemSchema = t.Object(
  {
    id: t.String({
      example: '1',
      title: 'id',
      description: 'String with the SKU ID in VTEX’s catalog.',
    }),
    price: t.Integer({
      maximum: 9007199254740991,
      example: 11050,
      title: 'price',
      description:
        'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
    }),
    quantity: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      title: 'quantity',
      description:
        'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
    }),
  },
  { example: { id: '1', price: 975, quantity: 1 }, title: 'Item' },
)

export const LogisticsInfoSchema = t.Object(
  {
    deliveryIds: DeliveryIdsSchema,
    lockTTL: t.String({
      example: '5d',
      title: 'lockTTL',
      description:
        "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
    }),
    price: t.Integer({
      maximum: 9007199254740991,
      example: 2050,
      title: 'price',
      description:
        'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
    }),
    selectedDeliveryChannel: t.String({
      example: 'delivery',
      title: 'selectedDeliveryChannel',
      description:
        'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
    }),
    selectedSla: t.String({
      example: 'T-G1-2-Express',
      title: 'selectedSla',
      description: 'String with the selected delivery SLA.',
    }),
    shippingEstimate: t.String({
      example: '7d',
      title: 'shippingEstimate',
      description:
        "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
    }),
  },
  {
    example: {
      deliveryIds: { warehouseId: 'AR1' },
      lockTTL: '1d',
      price: 2050,
      selectedDeliveryChannel: 'delivery',
      selectedSla: 'Express',
      shippingEstimate: '2d',
    },
    title: 'LogisticsInfo',
    description:
      'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
  },
)

export const GeoCoordinatesSchema = t.Object(
  {
    latitude: t.String({
      example: '-25.4158764',
      title: 'latitude',
      description:
        'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
    }),
    longitude: t.String({
      example: '-49.342759',
      title: 'longitude',
      description:
        'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
    }),
  },
  {
    title: 'GeoCoordinates',
    description:
      'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  },
)

export const SelectedAddressSchema = t.Object(
  {
    addressId: t.String({
      example: '1',
      title: 'addressId',
      description:
        'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
    }),
    addressType: t.String({
      example: 'commercial',
      title: 'addressType',
      description:
        'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
    }),
    city: t.Optional(
      t.String({ example: 'City', title: 'city', description: 'String with the city’s name.' }),
    ),
    complement: t.Optional(
      t.String({
        example: 'Complement to address',
        title: 'complement',
        description: "String with the address' complement, like building name, or extra number.",
      }),
    ),
    country: t.String({
      example: 'BRA',
      title: 'country',
      description: "String with the state's name, filled in with three letter code.",
    }),
    geoCoordinates: t.Optional(GeoCoordinatesSchema),
    neighborhood: t.Optional(
      t.String({
        example: "Neighborhood's name",
        title: 'The neighborhood schema',
        description: "String with the neighborhood's name.",
      }),
    ),
    number: t.Optional(
      t.String({
        example: '1986',
        title: 'The number',
        description: "String with the street's number.",
      }),
    ),
    postalCode: t.String({
      example: '81020-235',
      title: 'postalCode',
      description: "String with the address' postal code.",
    }),
    receiverName: t.String({
      example: 'Yennefer of Vengerberg',
      title: 'receiverName',
      description: 'String with the name of the person responsible for receiving the order.',
    }),
    state: t.Optional(
      t.String({
        example: 'RJ',
        title: 'state',
        description: "String with the state's name, filled in with two letter code.",
      }),
    ),
    street: t.Optional(
      t.String({
        example: 'The Witcher Avenue',
        title: 'street',
        description: "String with the street's name.",
      }),
    ),
  },
  {
    title: 'SelectedAddress',
    description:
      'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  },
)

export const ShippingDataSchema = t.Object(
  {
    isFob: t.Boolean({
      example: false,
      title: 'isFob',
      description:
        "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
    }),
    isMarketplaceFulfillment: t.Boolean({
      example: false,
      title: 'isMarketplaceFulfillment',
      description:
        "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
    }),
    logisticsInfo: t.Array(LogisticsInfoSchema, {
      description:
        'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
    }),
    selectedAddresses: t.Array(SelectedAddressSchema, { description: '' }),
  },
  { title: 'ShippingData' },
)

export const EnqueueNewOrderRequestSchema = t.Object(
  {
    allowFranchises: t.Boolean({
      example: false,
      title: 'allowFranchises',
      description:
        'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
    }),
    clientProfileData: ClientProfileDataSchema,
    connectorEndpoint: t.Optional(
      t.String({
        example: 'https://{{externalconnector.com}}/api/vtex',
        title: 'connectorEndpoint',
        description:
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      }),
    ),
    connectorName: t.Optional(
      t.String({
        example: 'connectorName',
        title: 'connectorName',
        description:
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      }),
    ),
    customData: t.Optional(CustomDataSchema),
    invoiceData: InvoiceDataSchema,
    items: t.Array(ItemSchema),
    marketplaceOrderId: t.String({
      example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
      title: 'marketplaceOrderId',
      description: "String that indicates the order's ID in the marketplace.",
    }),
    marketplaceOrderStatus: t.String({
      example: 'new',
      title: 'marketplaceOrderStatus',
      description:
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
    }),
    marketplacePaymentValue: t.Integer({
      maximum: 9007199254740991,
      example: 11050,
      title: 'marketplacePaymentValue',
      description:
        'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
    }),
    pickupAccountName: t.Optional(
      t.String({
        example: 'accountName',
        title: 'pickupAccountName',
        description:
          'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
      }),
    ),
    shippingData: ShippingDataSchema,
  },
  {
    example: {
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
    title: 'EnqueueNewOrderRequest',
  },
)

export const PickupInPointSchema = t.Object(
  {
    accountName: t.String({
      example: 'accountName',
      description: 'String that indicates which account made the request.',
    }),
    code: t.String({
      example: 'SOI001',
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    }),
    errors: t.Union([
      t.Array(
        t.Object(
          {
            code: t.String({
              example: 'FMT005',
              title: 'code',
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
            }),
            description: t.String({
              example: 'Message describing the error.',
              title: 'description',
              description:
                'String containing the error message/description returned by the source.',
            }),
            source: t.String({
              example: 'Fulfillment',
              title: 'Checkout',
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
            }),
          },
          {
            example: {
              code: 'FMT005',
              description: 'Message describing the error.',
              source: 'Fulfillment',
            },
            title: 'errors',
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      t.Null(),
    ]),
    fields: t.Union([
      t.Object(
        {
          fields: t.Optional(
            t.Object(
              {
                franchiseOrderId: t.Optional(
                  t.String({
                    example: '432874921387409182347',
                    title: 'The franchiseOrderId Schema',
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                  }),
                ),
                mainOrderId: t.String({
                  example: 'MKP-123456789',
                  title: 'mainOrderId',
                  description: "String with the order's ID inside the main seller account in VTEX.",
                }),
              },
              {
                example: {
                  franchiseOrderId: '432874921387409182347',
                  mainOrderId: 'MKP-123456789',
                },
                title: 'fields',
              },
            ),
          ),
        },
        {
          example: { franchiseOrderId: '38475934875' },
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        },
      ),
      t.Null(),
    ]),
    flow: t.String({
      example: 'ApproveOrder',
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    }),
    marketplaceOrderId: t.Union([
      t.String({
        example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        description: "String that indicates the order's ID in the marketplace.",
      }),
      t.Null(),
    ]),
    message: t.String({
      example: 'The order was integrated into VTEX successfully',
      description: 'String with a message explaining the code returned in the response. ',
    }),
    operationId: t.Union([
      t.String({
        example: '1234567',
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      }),
      t.Null(),
    ]),
    success: t.Boolean({
      example: true,
      description: 'Boolean that indicates if the response is successful or not.',
    }),
  },
  {
    example: {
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
    title: 'Pickup-in-point',
  },
)

export const PickupInPointfranchiseSchema = t.Object(
  {
    accountName: t.String({
      example: 'accountName',
      description: 'String that indicates which account made the request.',
    }),
    code: t.String({
      example: 'SOI001',
      description:
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
    }),
    errors: t.Union([
      t.Array(
        t.Object(
          {
            code: t.String({
              example: 'FMT005',
              title: 'code',
              description:
                'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
            }),
            description: t.String({
              example: 'Message describing the error.',
              title: 'description',
              description:
                'String containing the error message/description returned by the source.',
            }),
            source: t.String({
              example: 'Fulfillment',
              title: 'Checkout',
              description:
                'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
            }),
          },
          {
            example: {
              code: 'FMT005',
              description: 'Message describing the error.',
              source: 'Fulfillment',
            },
            title: 'errors',
          },
        ),
        { description: "List with errors related to the response, if there's any." },
      ),
      t.Null(),
    ]),
    fields: t.Union([
      t.Object(
        {
          fields: t.Optional(
            t.Object(
              {
                franchiseOrderId: t.Optional(
                  t.String({
                    example: '432874921387409182347',
                    title: 'The franchiseOrderId Schema',
                    description:
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                  }),
                ),
                mainOrderId: t.String({
                  example: 'MKP-123456789',
                  title: 'The mainOrderId Schema',
                  description: 'String with the order’s ID inside the main seller account in VTEX.',
                }),
              },
              {
                example: {
                  franchiseOrderId: '432874921387409182347',
                  mainOrderId: 'MKP-123456789',
                },
                title: 'fields',
              },
            ),
          ),
        },
        {
          example: { franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' },
          description:
            "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
        },
      ),
      t.Null(),
    ]),
    flow: t.String({
      example: 'ApproveOrder',
      description:
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
    }),
    marketplaceOrderId: t.Union([
      t.String({
        example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        description: "String that indicates the order's ID in the marketplace.",
      }),
      t.Null(),
    ]),
    message: t.String({
      example: 'The order was integrated into VTEX successfully',
      description: 'String with a message explaining the code returned in the response. ',
    }),
    operationId: t.Union([
      t.String({
        example: '1234567',
        description:
          'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      }),
      t.Null(),
    ]),
    success: t.Boolean({
      example: true,
      description: 'Boolean that indicates if the response is successful or not.',
    }),
  },
  {
    example: {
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
    title: 'Pickup-in-pointfranchise',
  },
)

export const UpdateOrderStatusRequestSchema = t.Object(
  {
    connectorEndpoint: t.String({
      example: 'https://{{externalconnector.com}}/api/vtex',
      title: 'connectorEndpoint',
      description:
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
    }),
    connectorName: t.String({
      example: 'connectorName',
      title: 'connectorName',
      description:
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
    }),
    marketplaceOrderId: t.String({
      example: '7e62fcd3-827b-400d-be8a-f050a79c4976',
      description: "String that indicates the order's ID in the marketplace.",
    }),
    marketplaceOrderStatus: t.String({
      example: 'new',
      title: 'marketplaceOrderStatus',
      description:
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
    }),
  },
  {
    example: {
      connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
      connectorName: 'Skyhub',
      marketplaceOrderId: '{{$guid}}',
      marketplaceOrderStatus: 'APPROVED',
    },
    title: 'UpdateOrderStatusRequest',
  },
)

export const VtexMapperRegistrationSchema = t.Object({
  CategoryTreeProcessingNotificationEndpoint: t.Optional(
    t.String({
      example: 'https://CategoryTreeProcessingNotificationEndpoint.com/api',
      description:
        "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
    }),
  ),
  categoryTreeEndPoint: t.String({
    example: 'http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories',
    description:
      'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
  }),
  displayName: t.String({
    example: 'Marketplace A',
    description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
  }),
  mappingEndPoint: t.String({
    example: 'http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping',
    description: 'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
  }),
  properties: t.Object({}, { description: 'Refers to the `allowsRemap` property.' }),
})

export const BundleItemsItemSchema = t.Object({
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 7436, description: 'Service identifier.' }),
  ),
  name: t.Optional(t.String({ example: 'name', description: 'Service name.' })),
  price: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Service price. The last two digits are the cents.',
    }),
  ),
  type: t.Optional(t.String({ example: 'type', description: 'Service type.' })),
})

export const FulfillmentItemSchema = t.Object({
  id: t.String({ example: '6', description: 'SKU ID.' }),
  quantity: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Quantity of items of the SKU in the cart.',
  }),
  seller: t.String({ example: '01', description: 'ID of the seller registered in VTEX.' }),
})

export const ItemAttachmentSchema = t.Object({
  content: t.Optional(
    t.String({
      example: 'content-example',
      description: 'Content referring to the customization requested by the customer.',
    }),
  ),
  name: t.Optional(t.String({ example: 'name-example', description: 'Attachment name.' })),
})

export const OrderPlacementSchema = t.Object({
  clientProfileData: t.Optional(
    t.Object(
      {
        corporateDocument: t.Optional(
          t.Union([
            t.String({
              example: '12345678000100',
              description: 'Corporate document, if the customer is a legal entity.',
            }),
            t.Null(),
          ]),
        ),
        corporateName: t.Optional(
          t.Union([
            t.String({
              example: 'company-name',
              description: 'Company name, if the customer is a legal entity.',
            }),
            t.Null(),
          ]),
        ),
        corporatePhone: t.Optional(
          t.Union([
            t.String({
              example: '+551100988887777',
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
            t.Null(),
          ]),
        ),
        document: t.String({
          example: '123456789',
          description: 'Document number informed by the customer.',
        }),
        documentType: t.String({
          example: 'cpf',
          description: 'Type of the document informed by the customer.',
        }),
        email: t.String({
          example: 'customer@examplemail.com',
          description: "Customer's email address.",
        }),
        firstName: t.String({ example: 'first-name', description: "Customer's first name." }),
        isCorporate: t.Union([
          t.Boolean({ description: '`true` if the customer is a legal entity.', default: false }),
          t.Null(),
        ]),
        lastName: t.String({ example: 'last-name', description: "Customer's last name." }),
        phone: t.Optional(
          t.String({ example: '+55110988887777', description: "Customer's phone number." }),
        ),
        stateInscription: t.Optional(
          t.Union([
            t.String({
              example: '12345678',
              description: 'State inscription, if the customer is a legal entity.',
            }),
            t.Null(),
          ]),
        ),
        tradeName: t.Optional(
          t.Union([
            t.String({
              example: 'trade-name',
              description: 'Trade name, if the customer is a legal entity.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: "Customer's profile information." },
    ),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        attachments: t.Optional(
          t.Array(t.Unknown(), { description: 'Array containing information on attachments.' }),
        ),
        bundleItems: t.Optional(
          t.Array(BundleItemsItemSchema, {
            description:
              'Information on services sold along with the SKU. Example: a gift package.',
          }),
        ),
        commission: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 0, description: 'Comission.' }),
        ),
        freightCommission: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 0, description: 'Freight comission.' }),
        ),
        id: t.Optional(t.String({ example: '123456789abc', description: 'SKU ID.' })),
        isGift: t.Optional(t.Boolean({ description: '`true` if the item is a gift.' })),
        itemsAttachment: t.Optional(
          t.Array(ItemAttachmentSchema, { description: 'Attachments sold with the SKU.' }),
        ),
        measurementUnit: t.Optional(
          t.String({ example: 'g', description: 'SKU measurement unit.' }),
        ),
        price: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2499,
            description:
              'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
          }),
        ),
        priceTags: t.Optional(
          t.Array(
            t.Object({
              identifier: t.Optional(
                t.String({ example: '1234abc-5678b-1234c', description: 'Price tag identifier.' }),
              ),
              isPercentual: t.Optional(
                t.Boolean({
                  example: false,
                  description: '`true` if price tag value is applied through a percentage.',
                }),
              ),
              name: t.Optional(
                t.String({
                  example: 'discount@name-1234abc-5678b-1234c',
                  description: 'Price tag name.',
                }),
              ),
              rawValue: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: -12,
                  description: 'Price tag value.',
                }),
              ),
              value: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: -1200,
                  description: 'Price tag raw value.',
                }),
              ),
            }),
            {
              description:
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            },
          ),
        ),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of the item.',
          }),
        ),
        seller: t.Optional(
          t.String({
            example: 'seller-example',
            description: 'ID of the seller registered in VTEX.',
          }),
        ),
        unitMultiplier: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU unit multiplier.' }),
        ),
      }),
      { description: 'Array of objects containing data about each SKU in the cart.' },
    ),
  ),
  marketingData: t.Optional(
    t.Object(
      {
        utmCampaign: t.Optional(t.String({ example: 'Black friday', description: 'UTM campaign' })),
        utmMedium: t.Optional(t.String({ example: 'CPC', description: 'UTM medium.' })),
        utmSource: t.Optional(t.String({ example: 'Facebook', description: 'UTM source.' })),
        utmiCampaign: t.Optional(
          t.String({
            example: 'utmi_campaign-exmaple',
            description: 'utmi_campaign (internal utm)',
          }),
        ),
        utmiPage: t.Optional(
          t.String({ example: 'utmi_page-example', description: 'utmi_page (internal utm)' }),
        ),
        utmiPart: t.Optional(
          t.String({ example: 'utmi_part-exmaple', description: 'utmi_part (internal utm)' }),
        ),
      },
      {
        description:
          'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
      },
    ),
  ),
  marketplaceOrderId: t.Optional(
    t.String({
      example: '1138342255777-01',
      description: 'Identifies the order in the marketplace.',
    }),
  ),
  marketplacePaymentValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2499,
      description:
        'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
    }),
  ),
  marketplaceServicesEndpoint: t.Optional(
    t.String({
      example: 'https://marketplaceservicesendpoint.myvtex.com/',
      description:
        'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
    }),
  ),
  openTextField: t.Optional(
    t.String({
      example: 'open-text-example',
      description:
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
    }),
  ),
  paymentData: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          default: null,
        },
      ),
      t.Null(),
    ]),
  ),
  shippingData: t.Optional(
    t.Object(
      {
        address: t.Optional(
          t.Object(
            {
              addressId: t.Optional(t.String({ example: 'Home', description: 'Address ID.' })),
              addressType: t.String({
                example: 'residential',
                description:
                  'Type of address. For example, `Residential` or `Pickup`, among others.',
              }),
              city: t.String({
                example: 'Rio de Janeiro',
                description: 'City of the shipping address.',
              }),
              complement: t.Optional(
                t.String({
                  example: '3rd floor',
                  description: 'Complement to the shipping address in case it applies.',
                }),
              ),
              country: t.String({
                example: 'BRA',
                description: 'Three letter ISO code of the country of the shipping address.',
              }),
              geoCoordinates: t.Optional(
                t.Array(t.String({ example: '00.00000' }), {
                  description:
                    'Array with two strings with geocoordinates, first latitude, then longitude.',
                }),
              ),
              neighborhood: t.String({
                example: 'Botafogo',
                description: 'Neighborhood of the shipping address.',
              }),
              number: t.String({
                example: '300',
                description: 'Number of the building, house or apartment in the shipping address.',
              }),
              postalCode: t.String({ example: '12345-000', description: 'Postal Code.' }),
              receiverName: t.String({
                example: 'receiver-name',
                description: 'Name of the person who is going to receive the order.',
              }),
              reference: t.Optional(
                t.String({
                  example: 'Grey building',
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                }),
              ),
              state: t.String({
                example: 'Rio de Janeiro',
                description: 'State of the shipping address.',
              }),
              street: t.String({
                example: 'Praia de Botafogo',
                description: 'Street of the shipping address.',
              }),
            },
            { description: 'Shipping address.' },
          ),
        ),
        logisticsInfo: t.Optional(
          t.Array(
            t.Object({
              deliveryWindow: t.Optional(
                t.Object(
                  {
                    endDateUtc: t.Optional(
                      t.String({
                        example: '2016-04-20T12:00:00+00:00',
                        description: 'Scheduled delivery window end date in UTC.',
                      }),
                    ),
                    listPrice: t.Optional(
                      t.Number({
                        example: 10,
                        description: 'Scheduled delivery window list price.',
                      }),
                    ),
                    startDateUtc: t.Optional(
                      t.String({
                        example: '2016-04-20T08:00:00+00:00',
                        description: 'Scheduled delivery window start date in UTC.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Scheduled delivery window information, in case it applies to the item.',
                  },
                ),
              ),
              itemIndex: t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'Index of the item in the `items` array, starting from 0.',
              }),
              lockTTL: t.Optional(
                t.String({ example: '8d', description: 'Logistics reservation waiting time.' }),
              ),
              price: t.Integer({
                maximum: 9007199254740991,
                example: 1099,
                description:
                  "Shipping price for the item. Does not account for the whole order's shipping price.",
              }),
              selectedSla: t.String({
                example: 'Express',
                description: 'Selected shipping option',
              }),
              shippingEstimate: t.Optional(
                t.String({
                  example: '7d',
                  description: 'Estimated time until delivery for the item.',
                }),
              ),
            }),
            { description: 'Array of objects containing logistics information of each item.' },
          ),
        ),
        updateStatus: t.Optional(
          t.String({
            example: 'updated',
            description:
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
          }),
        ),
      },
      { description: 'Shipping information.' },
    ),
  ),
})

export const SendCategoryMappingToVtexMapperSchema = t.Object({
  categories: t.Array(
    t.Object(
      {
        children: t.Optional(
          t.Array(
            t.Object({
              children: t.Union([
                t.Array(t.Unknown(), {
                  title: 'children',
                  description:
                    'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                  default: [],
                }),
                t.Null(),
              ]),
              id: t.String({
                title: 'id',
                description: 'ID of the child  category in the marketplace.',
                default: '1a',
              }),
              name: t.String({
                title: 'name',
                description: 'Name of the child  category in the marketplace.',
                default: 'Kitchen',
              }),
              specifications: t.Array(
                t.Object(
                  {
                    attributeName: t.String({
                      title: 'attributeName',
                      description: 'Name of the attribute sent as a specification.',
                      default: 'Color',
                    }),
                    attributeValues: t.Array(
                      t.Object(
                        {
                          valueName: t.String({
                            title: 'valueName',
                            description: 'Name of the value',
                            default: 'Red',
                          }),
                        },
                        {
                          title: 'valueName',
                          description:
                            'Array of the multiple `valueNames` for the attribute specificied.',
                          default: { valueName: 'Red' },
                        },
                      ),
                      {
                        title: 'attributeValues',
                        description: 'Values of the atttribute specified.',
                        default: [{ valueName: 'Red' }],
                      },
                    ),
                    required: t.Boolean({
                      title: 'required',
                      description:
                        'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                      default: false,
                    }),
                  },
                  {
                    example: {
                      attributeName: 'Color',
                      attributeValues: [{ valueName: 'Red' }],
                      required: true,
                    },
                    description: 'Specifications of children categories.',
                  },
                ),
                {
                  title: 'specifications',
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
            }),
            {
              title: 'chidren',
              description:
                'Array with children categories in the marketplace, and their information.',
              default: [],
            },
          ),
        ),
        id: t.Optional(
          t.String({
            title: 'id',
            description: 'ID of the parent category in the marketplace.',
            default: '1',
          }),
        ),
        name: t.Optional(
          t.String({
            title: 'name',
            description: 'Name of the parent category in the marketplace.',
            default: 'Appliances',
          }),
        ),
      },
      { title: '' },
    ),
    {
      title: '',
      description: 'Array with Marketplace parent categories and their information.',
      default: [],
    },
  ),
})
