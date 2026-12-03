import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApproveorderSchema = type({
  accountName: type('string | null').describe(
    'String that indicates which account made the request.',
  ),
  code: type('string').describe(
    'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
  ),
  errors: type(
    type(
      type({
        code: type('string').describe(
          'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
        ),
        description: type('string').describe(
          'String containing the error message/description returned by the source.',
        ),
        source: type('string').describe(
          'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe('List with errors related to the response, if there is any.'),
  fields: type(
    type({
      'fields?': type({
        'franchiseOrderId?': type('string').describe(
          "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
        ),
        mainOrderId: type('string').describe(
          'String with the order’s ID inside the main seller account in VTEX.',
        ),
      }),
    }),
  )
    .or('null')
    .describe(
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    ),
  flow: type('string').describe(
    'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
  ),
  marketplaceOrderId: type('string | null').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  message: type('string').describe(
    'String with a message explaining the code returned in the response.',
  ),
  operationId: type('string | null').describe(
    'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
  ),
  success: type('boolean').describe('Boolean that indicates if the response is successful or not.'),
})

export type Approveorder = typeof ApproveorderSchema.infer

export const ClientProfileDataSchema = type({
  corporateDocument: type('string | null').describe(
    'String with the company’s document number, in case of corporate orders.',
  ),
  corporateName: type('string | null').describe(
    'String with the company’s name, in case of corporate orders.',
  ),
  corporatePhone: type('string | null').describe(
    'String with the company’s phone number, in case of corporate orders.',
  ),
  document: type('string').describe('String with the customer’s document number.'),
  email: type('string').describe("String with the customer's email."),
  firstName: type('string').describe("String with the customer's first name."),
  lastName: type('string').describe('String with the customer’s surname.'),
  phone: type('string').describe('String with the customer’s phone number.'),
  stateInscription: type('string | null').describe(
    'String with the company’s state registration, in case of corporate orders.',
  ),
  tradeName: type('string | null').describe(
    'String with the company’s fantasy name, in case of corporate orders.',
  ),
}).describe(
  "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
)

export type ClientProfileData = typeof ClientProfileDataSchema.infer

export const FieldsSchema = type({
  marketplacePaymentMethod: type('string').describe("String with field's key and value."),
}).describe(
  'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
)

export type Fields = typeof FieldsSchema.infer

export const CustomAppSchema = type({
  fields: FieldsSchema,
  id: type('string').describe("App's ID."),
  major: type('number.integer').describe(
    'Integer with the major version of the app. Optional, defaulting to one.',
  ),
})

export type CustomApp = typeof CustomAppSchema.infer

export const CustomDataSchema = type({
  customApps: type(CustomAppSchema).array().describe(''),
}).describe(
  "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
)

export type CustomData = typeof CustomDataSchema.infer

export const DeliveryIdsSchema = type({
  warehouseId: type('string').describe(
    'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
  ),
}).describe(
  'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
)

export type DeliveryIds = typeof DeliveryIdsSchema.infer

export const DeliverybyfranchisesellerSchema = type({
  accountName: type('string').describe('String that indicates which account made the request.'),
  code: type('string').describe(
    'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
  ),
  errors: type(
    type(
      type({
        code: type('string').describe(
          'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
        ),
        description: type('string').describe(
          'String containing the error message/description returned by the source.',
        ),
        source: type('string').describe(
          'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe("List with errors related to the response, if there's any."),
  fields: type(
    type({
      'fields?': type({
        'franchiseOrderId?': type('string').describe(
          "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
        ),
        mainOrderId: type('string').describe(
          'String with the order’s ID inside the main seller account in VTEX.',
        ),
      }),
    }),
  )
    .or('null')
    .describe(
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    ),
  flow: type('string').describe(
    'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
  ),
  marketplaceOrderId: type('string | null').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  message: type('string | null').describe(
    'String with a message explaining the code returned in the response. ',
  ),
  operationId: type('string | null').describe(
    'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
  ),
  success: type('boolean').describe('Boolean that indicates if the response is successful or not.'),
})

export type Deliverybyfranchiseseller = typeof DeliverybyfranchisesellerSchema.infer

export const DeliverybysellerSchema = type({
  accountName: type('string').describe('String that indicates which account made the request.'),
  code: type('string').describe(
    'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
  ),
  errors: type(
    type(
      type({
        code: type('string').describe(
          'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
        ),
        description: type('string').describe(
          'String containing the error message/description returned by the source.',
        ),
        source: type('string').describe(
          'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe("List with errors related to the response, if there's any."),
  fields: type(
    type({
      'fields?': type({
        'franchiseOrderId?': type('string').describe(
          "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
        ),
        mainOrderId: type('string').describe(
          'String with the order’s ID inside the main seller account in VTEX.',
        ),
      }),
    }),
  )
    .or('null')
    .describe(
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    ),
  flow: type('string').describe(
    'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
  ),
  marketplaceOrderId: type('string | null').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  message: type('string').describe(
    'String with a message explaining the code returned in the response. ',
  ),
  operationId: type('string | null').describe(
    'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
  ),
  success: type('boolean').describe('Boolean that indicates if the response is successful or not.'),
})

export type Deliverybyseller = typeof DeliverybysellerSchema.infer

export const UserPaymentInfoSchema = type({
  paymentMethods: type('string[]').describe(
    'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
  ),
}).describe('Structure with the order’s payment data. Required only if `invoiceData` is defined.')

export type UserPaymentInfo = typeof UserPaymentInfoSchema.infer

export const InvoiceDataSchema = type({ userPaymentInfo: UserPaymentInfoSchema }).describe(
  "Object with the order's billing data.",
)

export type InvoiceData = typeof InvoiceDataSchema.infer

export const ItemSchema = type({
  id: type('string').describe('String with the SKU ID in VTEX’s catalog.'),
  price: type('number.integer').describe(
    'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
  ),
  quantity: type('number.integer').describe(
    'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
  ),
})

export type Item = typeof ItemSchema.infer

export const LogisticsInfoSchema = type({
  deliveryIds: DeliveryIdsSchema,
  lockTTL: type('string').describe(
    "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
  ),
  price: type('number.integer').describe(
    'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
  ),
  selectedDeliveryChannel: type('string').describe(
    'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
  ),
  selectedSla: type('string').describe('String with the selected delivery SLA.'),
  shippingEstimate: type('string').describe(
    "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
  ),
}).describe(
  'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
)

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const GeoCoordinatesSchema = type({
  latitude: type('string').describe(
    'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
  ),
  longitude: type('string').describe(
    'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
  ),
}).describe(
  'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
)

export type GeoCoordinates = typeof GeoCoordinatesSchema.infer

export const SelectedAddressSchema = type({
  addressId: type('string').describe(
    'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
  ),
  addressType: type('string').describe(
    'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
  ),
  'city?': type('string').describe('String with the city’s name.'),
  'complement?': type('string').describe(
    "String with the address' complement, like building name, or extra number.",
  ),
  country: type('string').describe(
    "String with the state's name, filled in with three letter code.",
  ),
  'geoCoordinates?': GeoCoordinatesSchema,
  'neighborhood?': type('string').describe("String with the neighborhood's name."),
  'number?': type('string').describe("String with the street's number."),
  postalCode: type('string').describe("String with the address' postal code."),
  receiverName: type('string').describe(
    'String with the name of the person responsible for receiving the order.',
  ),
  'state?': type('string').describe(
    "String with the state's name, filled in with two letter code.",
  ),
  'street?': type('string').describe("String with the street's name."),
}).describe(
  'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
)

export type SelectedAddress = typeof SelectedAddressSchema.infer

export const ShippingDataSchema = type({
  isFob: type('boolean').describe(
    "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
  ),
  isMarketplaceFulfillment: type('boolean').describe(
    "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
  ),
  logisticsInfo: type(LogisticsInfoSchema)
    .array()
    .describe(
      'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
    ),
  selectedAddresses: type(SelectedAddressSchema).array().describe(''),
})

export type ShippingData = typeof ShippingDataSchema.infer

export const EnqueueNewOrderRequestSchema = type({
  allowFranchises: type('boolean').describe(
    'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
  ),
  clientProfileData: ClientProfileDataSchema,
  'connectorEndpoint?': type('string').describe(
    "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
  ),
  'connectorName?': type('string').describe(
    'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
  ),
  'customData?': CustomDataSchema,
  invoiceData: InvoiceDataSchema,
  items: type(ItemSchema).array(),
  marketplaceOrderId: type('string').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  marketplaceOrderStatus: type('string').describe(
    'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
  ),
  marketplacePaymentValue: type('number.integer').describe(
    'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
  ),
  'pickupAccountName?': type('string').describe(
    'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
  ),
  shippingData: ShippingDataSchema,
})

export type EnqueueNewOrderRequest = typeof EnqueueNewOrderRequestSchema.infer

export const PickupInPointSchema = type({
  accountName: type('string').describe('String that indicates which account made the request.'),
  code: type('string').describe(
    'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
  ),
  errors: type(
    type(
      type({
        code: type('string').describe(
          'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
        ),
        description: type('string').describe(
          'String containing the error message/description returned by the source.',
        ),
        source: type('string').describe(
          'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe("List with errors related to the response, if there's any."),
  fields: type(
    type({
      'fields?': type({
        'franchiseOrderId?': type('string').describe(
          "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
        ),
        mainOrderId: type('string').describe(
          "String with the order's ID inside the main seller account in VTEX.",
        ),
      }),
    }),
  )
    .or('null')
    .describe(
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    ),
  flow: type('string').describe(
    'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
  ),
  marketplaceOrderId: type('string | null').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  message: type('string').describe(
    'String with a message explaining the code returned in the response. ',
  ),
  operationId: type('string | null').describe(
    'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
  ),
  success: type('boolean').describe('Boolean that indicates if the response is successful or not.'),
})

export type PickupInPoint = typeof PickupInPointSchema.infer

export const PickupInPointfranchiseSchema = type({
  accountName: type('string').describe('String that indicates which account made the request.'),
  code: type('string').describe(
    'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
  ),
  errors: type(
    type(
      type({
        code: type('string').describe(
          'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
        ),
        description: type('string').describe(
          'String containing the error message/description returned by the source.',
        ),
        source: type('string').describe(
          'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe("List with errors related to the response, if there's any."),
  fields: type(
    type({
      'fields?': type({
        'franchiseOrderId?': type('string').describe(
          "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
        ),
        mainOrderId: type('string').describe(
          'String with the order’s ID inside the main seller account in VTEX.',
        ),
      }),
    }),
  )
    .or('null')
    .describe(
      "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
    ),
  flow: type('string').describe(
    'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
  ),
  marketplaceOrderId: type('string | null').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  message: type('string').describe(
    'String with a message explaining the code returned in the response. ',
  ),
  operationId: type('string | null').describe(
    'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
  ),
  success: type('boolean').describe('Boolean that indicates if the response is successful or not.'),
})

export type PickupInPointfranchise = typeof PickupInPointfranchiseSchema.infer

export const UpdateOrderStatusRequestSchema = type({
  connectorEndpoint: type('string').describe(
    "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
  ),
  connectorName: type('string').describe(
    'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
  ),
  marketplaceOrderId: type('string').describe(
    "String that indicates the order's ID in the marketplace.",
  ),
  marketplaceOrderStatus: type('string').describe(
    'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
  ),
})

export type UpdateOrderStatusRequest = typeof UpdateOrderStatusRequestSchema.infer

export const VtexMapperRegistrationSchema = type({
  'CategoryTreeProcessingNotificationEndpoint?': type('string').describe(
    "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
  ),
  categoryTreeEndPoint: type('string').describe(
    'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
  ),
  displayName: type('string').describe('Marketplace Name, that will be displayed in VTEX Mapper.'),
  mappingEndPoint: type('string').describe(
    'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
  ),
  properties: type({ allowsRemap: 'unknown' }).describe('Refers to the `allowsRemap` property.'),
})

export type VtexMapperRegistration = typeof VtexMapperRegistrationSchema.infer

export const BundleItemsItemSchema = type({
  'id?': type('number.integer').describe('Service identifier.'),
  'name?': type('string').describe('Service name.'),
  'price?': type('number.integer').describe('Service price. The last two digits are the cents.'),
  'type?': type('string').describe('Service type.'),
})

export type BundleItemsItem = typeof BundleItemsItemSchema.infer

export const FulfillmentItemSchema = type({
  id: type('string').describe('SKU ID.'),
  quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
  seller: type('string').describe('ID of the seller registered in VTEX.'),
})

export type FulfillmentItem = typeof FulfillmentItemSchema.infer

export const ItemAttachmentSchema = type({
  'content?': type('string').describe(
    'Content referring to the customization requested by the customer.',
  ),
  'name?': type('string').describe('Attachment name.'),
})

export type ItemAttachment = typeof ItemAttachmentSchema.infer

export const OrderPlacementSchema = type({
  'clientProfileData?': type({
    'corporateDocument?': type('string | null').describe(
      'Corporate document, if the customer is a legal entity.',
    ),
    'corporateName?': type('string | null').describe(
      'Company name, if the customer is a legal entity.',
    ),
    'corporatePhone?': type('string | null').describe(
      'Corporate phone number, if the customer is a legal entity.',
    ),
    document: type('string').describe('Document number informed by the customer.'),
    documentType: type('string').describe('Type of the document informed by the customer.'),
    email: type('string').describe("Customer's email address."),
    firstName: type('string').describe("Customer's first name."),
    isCorporate: type('boolean | null').describe('`true` if the customer is a legal entity.'),
    lastName: type('string').describe("Customer's last name."),
    'phone?': type('string').describe("Customer's phone number."),
    'stateInscription?': type('string | null').describe(
      'State inscription, if the customer is a legal entity.',
    ),
    'tradeName?': type('string | null').describe('Trade name, if the customer is a legal entity.'),
  }).describe("Customer's profile information."),
  'items?': type(
    type({
      'attachments?': type('unknown[]').describe('Array containing information on attachments.'),
      'bundleItems?': type(BundleItemsItemSchema)
        .array()
        .describe('Information on services sold along with the SKU. Example: a gift package.'),
      'commission?': type('number.integer').describe('Comission.'),
      'freightCommission?': type('number.integer').describe('Freight comission.'),
      'id?': type('string').describe('SKU ID.'),
      'isGift?': type('boolean').describe('`true` if the item is a gift.'),
      'itemsAttachment?': type(ItemAttachmentSchema)
        .array()
        .describe('Attachments sold with the SKU.'),
      'measurementUnit?': type('string').describe('SKU measurement unit.'),
      'price?': type('number.integer').describe(
        'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
      ),
      'priceTags?': type(
        type({
          'identifier?': type('string').describe('Price tag identifier.'),
          'isPercentual?': type('boolean').describe(
            '`true` if price tag value is applied through a percentage.',
          ),
          'name?': type('string').describe('Price tag name.'),
          'rawValue?': type('number.integer').describe('Price tag value.'),
          'value?': type('number.integer').describe('Price tag raw value.'),
        }),
      )
        .array()
        .describe(
          'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
        ),
      'quantity?': type('number.integer').describe('Quantity of the item.'),
      'seller?': type('string').describe('ID of the seller registered in VTEX.'),
      'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
    }),
  )
    .array()
    .describe('Array of objects containing data about each SKU in the cart.'),
  'marketingData?': type({
    'utmCampaign?': type('string').describe('UTM campaign'),
    'utmMedium?': type('string').describe('UTM medium.'),
    'utmSource?': type('string').describe('UTM source.'),
    'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
    'utmiPage?': type('string').describe('utmi_page (internal utm)'),
    'utmiPart?': type('string').describe('utmi_part (internal utm)'),
  }).describe(
    'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
  ),
  'marketplaceOrderId?': type('string').describe('Identifies the order in the marketplace.'),
  'marketplacePaymentValue?': type('number.integer').describe(
    'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
  ),
  'marketplaceServicesEndpoint?': type('string').describe(
    'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
  ),
  'openTextField?': type('string').describe(
    'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
  ),
  'paymentData?': type(type({}))
    .or('null')
    .describe(
      'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
    ),
  'shippingData?': type({
    'address?': type({
      'addressId?': type('string').describe('Address ID.'),
      addressType: type('string').describe(
        'Type of address. For example, `Residential` or `Pickup`, among others.',
      ),
      city: type('string').describe('City of the shipping address.'),
      'complement?': type('string').describe(
        'Complement to the shipping address in case it applies.',
      ),
      country: type('string').describe(
        'Three letter ISO code of the country of the shipping address.',
      ),
      'geoCoordinates?': type('string[]').describe(
        'Array with two strings with geocoordinates, first latitude, then longitude.',
      ),
      neighborhood: type('string').describe('Neighborhood of the shipping address.'),
      number: type('string').describe(
        'Number of the building, house or apartment in the shipping address.',
      ),
      postalCode: type('string').describe('Postal Code.'),
      receiverName: type('string').describe(
        'Name of the person who is going to receive the order.',
      ),
      'reference?': type('string').describe(
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      ),
      state: type('string').describe('State of the shipping address.'),
      street: type('string').describe('Street of the shipping address.'),
    }).describe('Shipping address.'),
    'logisticsInfo?': type(
      type({
        'deliveryWindow?': type({
          'endDateUtc?': type('string').describe('Scheduled delivery window end date in UTC.'),
          'listPrice?': type('number').describe('Scheduled delivery window list price.'),
          'startDateUtc?': type('string').describe('Scheduled delivery window start date in UTC.'),
        }).describe('Scheduled delivery window information, in case it applies to the item.'),
        itemIndex: type('number.integer').describe(
          'Index of the item in the `items` array, starting from 0.',
        ),
        'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
        price: type('number.integer').describe(
          "Shipping price for the item. Does not account for the whole order's shipping price.",
        ),
        selectedSla: type('string').describe('Selected shipping option'),
        'shippingEstimate?': type('string').describe('Estimated time until delivery for the item.'),
      }),
    )
      .array()
      .describe('Array of objects containing logistics information of each item.'),
    'updateStatus?': type('string').describe(
      'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
    ),
  }).describe('Shipping information.'),
})

export type OrderPlacement = typeof OrderPlacementSchema.infer

export const SendCategoryMappingToVtexMapperSchema = type({
  categories: type(
    type({
      'children?': type(
        type({
          children: type('unknown[] | null').describe(
            'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
          ),
          id: type('string').describe('ID of the child  category in the marketplace.'),
          name: type('string').describe('Name of the child  category in the marketplace.'),
          specifications: type(
            type({
              attributeName: type('string').describe(
                'Name of the attribute sent as a specification.',
              ),
              attributeValues: type(
                type({ valueName: type('string').describe('Name of the value') }).describe(
                  'Array of the multiple `valueNames` for the attribute specificied.',
                ),
              )
                .array()
                .describe('Values of the atttribute specified.'),
              required: type('boolean').describe(
                'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
              ),
            }).describe('Specifications of children categories.'),
          )
            .array()
            .describe('Specifications for the Product or SKU'),
        }),
      )
        .array()
        .describe('Array with children categories in the marketplace, and their information.'),
      'id?': type('string').describe('ID of the parent category in the marketplace.'),
      'name?': type('string').describe('Name of the parent category in the marketplace.'),
    }),
  )
    .array()
    .describe('Array with Marketplace parent categories and their information.'),
  id: 'unknown',
  name: 'unknown',
})

export type SendCategoryMappingToVtexMapper = typeof SendCategoryMappingToVtexMapperSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: {
    '~standard': type({
      'affiliateId?': 'string',
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'clientProfileData?': type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        'customerClass?': type('string | null').describe('Customer class.'),
        'document?': type('string').describe('Document informed by the customer.'),
        'documentType?': type('string').describe('Type of the document informed by the customer.'),
        'email?': type('string').describe('Email address.'),
        'firstName?': type('string').describe('First name.'),
        'isCorporate?': type('boolean').describe(
          'Indicates whether the customer is a legal entity.',
        ),
        'lastName?': type('string').describe('Last name.'),
        'phone?': type('string').describe('Phone number.'),
        'profileCompleteOnLoading?': type('boolean').describe(
          'Indicates whether profile is complete on loading.',
        ),
        'profileErrorOnLoading?': type('boolean | null').describe(
          'Indicates whether profile presents error on loading.',
        ),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
      ),
      'geoCoordinates?': type('number[]').describe(
        'Array containing two floats with geocoordinates, first longitude, then latitude.',
      ),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'items?': type(
        type({
          'id?': type('string').describe('The SKU ID.'),
          'quantity?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The quantity of items of this specific SKU in the cart to be simulated.'),
          'seller?': type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
        }),
      )
        .array()
        .describe('Array containing information about the SKUs inside the cart to be simulated.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'postalCode?': type('string').describe('Postal code.'),
      'selectedSla?': type('string').describe('SLA selected by the customer.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      id: 'unknown',
      quantity: 'unknown',
      seller: 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address.',
      ),
      'items?': type(
        type({
          'availability?': type('string').describe('Availability.'),
          'id?': type('string').describe('ID of the item.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'measurementUnit?': type('string').describe('Measurement unit.'),
          'offerings?': type('unknown[]').describe('Array containing offering information.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'price?': type('number.integer').describe('Price in cents.'),
          'priceDefinition?': type({
            'calculatedSellingPrice?': type('number.integer').describe(
              "Item's calculated unitary selling price in cents.",
            ),
            'sellingPrices?': type(
              type({
                'quantity?': type('number.integer').describe(
                  'Rounding quantity, meaning how many items are rounded to this value.',
                ),
                'value?': type('number.integer').describe(
                  'Value in cents for that specific rounding.',
                ),
              }),
            )
              .array()
              .describe(
                'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
              ),
            'total?': type('number.integer').describe(
              'Total value for all units of the item in cents.',
            ),
          }).describe('Price information for all units of a specific item.'),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                'Indicates whether price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Price tag name.'),
              'owner?': type('string').describe(
                'Identification of the responsible for the price tag.',
              ),
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'quantity?': type('number.integer').describe('The quantity of the item the cart.'),
          'requestIndex?': type('number.integer').describe('Request index information.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('The seller responsible for the SKU.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
        }),
      )
        .array()
        .describe('Information on each item in the cart.'),
      'logisticsInfo?': type(
        type({
          'addressId?': type('string | null').describe('Address ID.'),
          'deliveryChannels?': type(
            type({ 'id?': type('string').describe('Delivery channel ID.') }),
          )
            .array()
            .describe('List of available delivery channels.'),
          'itemIndex?': type('number.integer').describe('Index of item in items array.'),
          'itemMetadata?': type({
            'items?': type(
              type({
                'assemblyOptions?': type({
                  'composition?': type('string | null').describe('Composition information.'),
                  'id?': type('string').describe('Item ID.'),
                  'inputValues?': type({}).describe('Input values information.'),
                  'name?': type('string').describe('Item name.'),
                  'required?': type('boolean').describe('Indicates whether the item is required.'),
                }).describe('Assembly options information.'),
                'id?': type('string').describe('Item ID.'),
                'seller?': type('string').describe('Seller.'),
              }),
            )
              .array()
              .describe('List of objects containing metadata on each item in the order.'),
          }).describe('Item metadata.'),
          'messages?': type('unknown[]').describe(
            'Array containing an object for each message generated by our servers while processing the request.',
          ),
          'pickupPoints?': type('unknown[]').describe(
            'Array containing pickup points information.',
          ),
          'purchaseConditions?': type({
            'itemPurchaseConditions?': type(
              type({
                'id?': type('string').describe('Item ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'price?': type('number.integer').describe('Price in cents.'),
                'seller?': type('string').describe('Seller.'),
                'sellerChain?': type('unknown[]').describe(
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                ),
                'slas?': type(
                  type({
                    'availableDeliveryWindows?': type({
                      'endDateUtc?': type('string').describe(
                        'Delivery window ending day and time in UTC.',
                      ),
                      'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                      'price?': type('number.integer').describe('Delivery window price.'),
                      'startDateUtc?': type('string').describe(
                        'Delivery window starting day and time in UTC.',
                      ),
                      'tax?': type('number.integer').describe('Delivery window tax.'),
                    }).describe(
                      'This object contains information about the delivery window available to the shopper.',
                    ),
                    'deliveryChannel?': type('string').describe('Delivery channel.'),
                    'deliveryIds?': type(
                      type({
                        'courierId?': type('string').describe('Courier ID.'),
                        'courierName?': type('string').describe('Courier name.'),
                        'dockId?': type('string').describe('Warehouse ID.'),
                        'quantity?': type('number.integer').describe('Quantity.'),
                        'warehouseId?': type('string').describe('Warehouse ID.'),
                      }),
                    )
                      .array()
                      .describe('Information on each delivery ID.'),
                    'deliveryWindow?': type({
                      'endDateUtc?': type('string').describe(
                        'Delivery window ending day and time in UTC.',
                      ),
                      'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                      'price?': type('number.integer').describe('Delivery window price.'),
                      'startDateUtc?': type('string').describe(
                        'Delivery window starting day and time in UTC.',
                      ),
                      'tax?': type('number.integer').describe('Delivery window tax.'),
                    }).describe(
                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    ),
                    'id?': type('string').describe('SLA ID.'),
                    'listPrice?': type('number.integer').describe('List price in cents.'),
                    'lockTTL?': type('string').describe('Estimate date of delivery.'),
                    'name?': type('string').describe('SLA name.'),
                    'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                    'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                    'pickupStoreInfo?': type({
                      'additionalInfo?': type('string | null').describe('Additional information.'),
                      'address?': type(type({})).or('null').describe('Address information.'),
                      'dockId?': type('string | null').describe('Corresponding dock ID.'),
                      'friendlyName?': type('string | null').describe('Friendly name.'),
                      'isPickupStore?': type('boolean').describe(
                        'Indicates whether it is the pickup store.',
                      ),
                    }).describe('Information on the pickup store.'),
                    'polygonName?': type('string | null').describe('Polygon name.'),
                    'price?': type('number.integer').describe('Price in cents.'),
                    'shippingEstimate?': type('string').describe(
                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                    ),
                    'shippingEstimateDate?':
                      type('string | null').describe('Shipping estimate date.'),
                    'tax?': type('number.integer').describe('Tax in cents.'),
                    'transitTime?': type('string').describe(
                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                    ),
                  }),
                )
                  .array()
                  .describe('Information on available SLAs.'),
              }),
            )
              .array()
              .describe(
                'List of objects containing purchase condition information on each item in the order.',
              ),
          }).describe('Purchase conditions information.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'selectedDeliveryChannel?': type('string | null').describe(
            'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
          ),
          'selectedSla?': type('string | null').describe(
            'Selected SLA. For example, `"normal"` or `"express"`.',
          ),
          'shipsTo?': type('unknown[]').describe(
            'List of countries that the item may be shipped to.',
          ),
          'slas?': type(
            type({
              'availableDeliveryWindows?': type({
                'endDateUtc?': type('string').describe(
                  'Delivery window ending day and time in UTC.',
                ),
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                'price?': type('number.integer').describe('Delivery window price.'),
                'startDateUtc?': type('string').describe(
                  'Delivery window starting day and time in UTC.',
                ),
                'tax?': type('number.integer').describe('Delivery window tax.'),
              }).describe(
                'This object contains information about the delivery window available to the shopper.',
              ),
              'deliveryChannel?': type('string').describe('Delivery channel.'),
              'deliveryIds?': type(
                type({
                  'courierId?': type('string').describe('Courier ID.'),
                  'courierName?': type('string').describe('Courier name.'),
                  'dockId?': type('string').describe('Warehouse ID.'),
                  'quantity?': type('number.integer').describe('Quantity.'),
                  'warehouseId?': type('string').describe('Warehouse ID.'),
                }),
              )
                .array()
                .describe('Information on each delivery ID.'),
              'deliveryWindow?': type({
                'endDateUtc?': type('string').describe(
                  'Delivery window ending day and time in UTC.',
                ),
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                'price?': type('number.integer').describe('Delivery window price.'),
                'startDateUtc?': type('string').describe(
                  'Delivery window starting day and time in UTC.',
                ),
                'tax?': type('number.integer').describe('Delivery window tax.'),
              }).describe(
                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
              ),
              'id?': type('string').describe('SLA ID.'),
              'listPrice?': type('number.integer').describe('List price in cents.'),
              'lockTTL?': type('string').describe('Estimate date of delivery.'),
              'name?': type('string').describe('SLA name.'),
              'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
              'pickupPointId?': type('string | null').describe('Pickup point ID.'),
              'pickupStoreInfo?': type({
                'additionalInfo?': type('string | null').describe('Additional information.'),
                'address?': type(type({})).or('null').describe('Address information.'),
                'dockId?': type('string | null').describe('Corresponding dock ID.'),
                'friendlyName?': type('string | null').describe('Friendly name.'),
                'isPickupStore?': type('boolean').describe(
                  'Indicates whether it is the pickup store.',
                ),
              }).describe('Information on the pickup store.'),
              'polygonName?': type('string | null').describe('Polygon name.'),
              'price?': type('number.integer').describe('Price in cents.'),
              'shippingEstimate?': type('string').describe(
                'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
              ),
              'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
              'tax?': type('number.integer').describe('Tax in cents.'),
              'transitTime?': type('string').describe(
                'Transit time. For instance, "three business days" is represented as `3bd`.',
              ),
            }),
          )
            .array()
            .describe('Information on available SLAs.'),
          'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
          'totals?': type(
            type({
              'id?': type('string').describe('Total ID.'),
              'name?': type('string').describe('Total name.'),
              'value?': type('number.integer').describe('Total value.'),
            }),
          )
            .array()
            .describe('Information on order totals.'),
        }),
      )
        .array()
        .describe(
          'Array with logistics information on each item of the `items` array in the `orderForm`.',
        ),
      'marketingData?': type(type({}))
        .or('null')
        .describe(
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        ),
      'paymentData?': type({
        'availableAccounts?': type('unknown[]').describe('Available accounts.'),
        'availableAssociations?': type({}).describe('Available associations.'),
        'availableTokens?': type('unknown[]').describe('Available tokens.'),
        'giftCardMessages?': type('unknown[]').describe('Array of gift card messages.'),
        'giftCards?': type('unknown[]').describe(
          'Gift card information, if it applies to the order.',
        ),
        'installmentOptions?': type({
          'bin?': type('string | null').describe('Bin.'),
          'installments?': type({
            'count?': type('number.integer').describe('Count information.'),
            'hasInterestRate?': type('boolean').describe(
              'Indicates whether the payment has interest.',
            ),
            'interestRate?': type('number.integer').describe('Interest rate value.'),
            'sellerMerchantInstallments?': type('unknown[]').describe(
              'Seller merchant installments information.',
            ),
            'total?': type('number.integer').describe(
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
            ),
            'value?': type('number.integer').describe(
              'Value of the order without the interest rate. The value is shown without separating cents.',
            ),
          }).describe('Installments information.'),
          'paymentGroupName?': type('string').describe('Payment group name.'),
          'paymentName?': type('string').describe('Payment name.'),
          'paymentSystem?': type('number.integer').describe('Payment system identification.'),
          'value?': type('number.integer').describe('Total value assigned to this payment.'),
        }).describe('Installment options information.'),
        'paymentSystems?': type(
          type({
            'availablePayments?': type('string | null').describe('Availability of payment.'),
            'description?': type('string').describe('Description.'),
            'displayDocument?': type('boolean').describe('Indicates whether a document is shown.'),
            'dueDate?': type('string').describe('Payment due date.'),
            'groupName?': type('string').describe('Payment group name.'),
            'id?': type('number.integer').describe('Payment system ID.'),
            'isCustom?': type('boolean').describe('Indicates whether it is custom.'),
            'name?': type('string').describe('Payment system name.'),
            'requiresAuthentication?': type('boolean').describe(
              'Indicates whether a authentication is required.',
            ),
            'requiresDocument?': type('boolean').describe(
              'Indicates whether a document is required.',
            ),
            'stringId?': type('string').describe('String ID.'),
            'template?': type('string').describe('Template.'),
            'validator?': type(type({})).or('null').describe('Payment system validator.'),
          }),
        )
          .array()
          .describe('Information on payment systems.'),
        'payments?': type('unknown[]').describe('Information on each payment.'),
      }).describe('Payment data information.'),
      'postalCode?': type('string | null').describe('Postal Code.'),
      'ratesAndBenefitsData?': type({
        'rateAndBenefitsIdentifiers?': type('unknown[]').describe(
          'List with rates and benefits identifiers.',
        ),
        'teaser?': type('unknown[]').describe('List with rates and benefits teasers.'),
      }).describe('Information on rates and benefits that apply to the order.'),
      'selectableGifts?': type('unknown[]').describe(
        'Array containing the data of the item selected as a gift.',
      ),
    })['~standard'],
  },
})

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler =
  defineHandler({
    param: { '~standard': type({ id: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: { '~standard': SendCategoryMappingToVtexMapperSchema['~standard'] },
  })

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler =
  defineHandler({
    query: { '~standard': type({ an: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: { '~standard': VtexMapperRegistrationSchema['~standard'] },
  })

export const postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler = defineHandler(
  {
    param: { '~standard': type({ accountName: 'string' })['~standard'] },
    query: { '~standard': type({ 'an?': 'string', affiliateId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: { '~standard': EnqueueNewOrderRequestSchema['~standard'] },
    response: { '~standard': DeliverybysellerSchema['~standard'] },
  },
)

export const putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler =
  defineHandler({
    param: { '~standard': type({ accountName: 'string' })['~standard'] },
    query: { '~standard': type({ 'an?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: { '~standard': UpdateOrderStatusRequestSchema['~standard'] },
    response: { '~standard': ApproveorderSchema['~standard'] },
  })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler = defineHandler({
  param: { '~standard': type({ accountName: 'string', environment: 'string' })['~standard'] },
  query: { '~standard': type({ 'sc?': 'string', affiliateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      clientProfileData: type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        document: type('string').describe(
          'Document informed by the customer. Validation depends on the country.',
        ),
        documentType: type('string').describe('Type of the document informed by the customer.'),
        email: type('string').describe("Customer's email address."),
        firstName: type('string').describe("Customer's first name."),
        'isCorporate?': type('boolean | null').describe(
          '`true` if the customer is a legal entity.',
        ),
        lastName: type('string').describe("Customer's last name."),
        'phone?': type('string').describe("Customer's phone number."),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'isCreatedAsync?': type('boolean').describe(
        'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
      ),
      items: type(
        type({
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe(
                'Service price. The last two digits are the cents.',
              ),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'commission?': type('number.integer').describe('Comission.'),
          'freightCommission?': type('number.integer').describe('Freight comission'),
          id: type('string').describe('The SKU ID.'),
          'isGift?': type('boolean').describe('Indicates whether the order is a gift.'),
          'itemAttachment?': type({
            'content?': type('string').describe(
              'Content referring to the customization requested by the customer.',
            ),
            'name?': type('string').describe('Attachment name.'),
          }).describe('Item attachment.'),
          'measurementUnit?': type('string').describe('SKU measurement unit.'),
          'price?': type('number.integer').describe(
            'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
          ),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                '`true` if price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Price tag name.'),
              'rawValue?': type('number.integer').describe('Price tag value.'),
              'value?': type('number.integer').describe('Price tag raw value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The quantity of items of this specific SKU in the cart to be simulated.',
          ),
          seller: type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
          'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
        }),
      )
        .array()
        .describe("Array of objects containing information on each of the order's items."),
      'marketingData?': type({
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
        'utmiPage?': type('string').describe('utmi_page (internal utm)'),
        'utmiPart?': type('string').describe('utmi_part (internal utm)'),
      }),
      marketplaceOrderId: type('string').describe('ID of the order in the marketplace.'),
      marketplacePaymentValue: type('number.integer').describe(
        'Value of the payment made to the marketplace.',
      ),
      marketplaceServicesEndpoint: type('string').describe(
        'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
      ),
      'openTextField?': type('string').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      'paymentData?': type(type({}))
        .or('null')
        .describe(
          'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
        ),
      shippingData: type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          addressType: type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`, among others.',
          ),
          city: type('string').describe('City of the shipping address.'),
          'complement?': type('string').describe(
            'Complement to the shipping address in case it applies.',
          ),
          country: type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('string[]').describe(
            'Array with two strings with geocoordinates, first latitude, then longitude.',
          ),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          number: type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          postalCode: type('string').describe('Postal Code. Validation depends on the country.'),
          receiverName: type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          state: type('string').describe('State of the shipping address.'),
          street: type('string').describe('Street of the shipping address.'),
        }).describe('Shipping address.'),
        'logisticsInfo?': type(
          type({
            'deliveryWindow?': type({
              'endDateUtc?': type('string').describe('Delivery window ending day and time in UTC.'),
              'lisPrice?': type('number.integer').describe('Delivery window list price.'),
              'price?': type('number.integer').describe('Delivery window price.'),
              'startDateUtc?': type('string').describe(
                'Delivery window starting day and time in UTC.',
              ),
              'tax?': type('number.integer').describe('Delivery window tax.'),
            }).describe(
              'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
            ),
            itemIndex: type('number.integer').describe(
              'Index of the item in the `items` array, starting from 0.',
            ),
            'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
            price: type('number.integer').describe(
              "Shipping price for the item. Does not account for the whole order's shipping price.",
            ),
            selectedSla: type('string').describe('Selected shipping option'),
            'shippingEstimate?': type('string').describe(
              'Estimated time until delivery for the item.',
            ),
          }),
        )
          .array()
          .describe('Array of objects containing logistics information of each item.'),
        'updateStatus?': type('string').describe(
          'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
        ),
      }).describe('Shipping information.'),
    })['~standard'],
  },
})

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler =
  defineHandler({
    param: {
      '~standard': type({ accountName: 'string', environment: 'string', orderId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'sc?': 'string', affiliateId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'marketplaceOrderId?': type('string').describe(
          'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        ),
      })['~standard'],
    },
  })

export const postFulfillmentEndpointPvtOrderFormsSimulationHandler = defineHandler({
  param: { '~standard': type({ fulfillmentEndpoint: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'country?': type('string').describe(
        'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
      'geoCoordinates?': type('string[]').describe(
        'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
      ),
      'items?': type(FulfillmentItemSchema).array().describe('Array containing the cart items.'),
      postalCode: type('string').describe(
        'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
      'sc?': type('string').describe(
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      country: type('string').describe(
        'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
      ),
      items: type(
        type({
          id: type('string').describe('SKU ID'),
          listPrice: type('number.integer').describe(
            'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
          ),
          measurementUnit: type('string').describe('SKU’s measurement unit.'),
          merchantName: type('string').describe(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
          ),
          offerings: type(
            type({
              id: type('string').describe('Service ID.'),
              name: type('string').describe('Service name.'),
              price: type('number.integer').describe(
                'Service price. The last two digits are the cents.',
              ),
              type: type('string').describe('Type of the service.'),
            }).describe(
              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            ),
          )
            .array()
            .describe(
              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            ),
          price: type('number.integer').describe(
            'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
          ),
          priceTags: type(type('string').describe('Promotions applied to the SKU.'))
            .array()
            .describe('List with the promotions applied to the SKU.'),
          priceValidUntil: type('string | null').describe(
            'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
          ),
          quantity: type('number.integer').describe(
            'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
          ),
          requestIndex: type('number.integer').describe(
            'Position of this item in the original array (request).',
          ),
          seller: type('string').describe(
            'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
          ),
          unitMultiplier: type('number.integer').describe(
            'SKU unit multiplier. The default value is 1.',
          ),
        }).describe('Contains the data about each SKU in the cart.'),
      )
        .array()
        .describe('Contains the data about each SKU in the cart.'),
      logisticsInfo: type(
        type({
          deliveryChannels: type(
            type({
              id: type('string').describe(
                'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
              ),
              stockBalance: type('number.integer').describe(
                'Stock balance for the channel type selected in the previous field.',
              ),
            }).describe('Object containing ID and stockbalance of each delivery channel.'),
          )
            .array()
            .describe('Array contains the stock balance for each channel.'),
          itemIndex: type('number.integer').describe(
            'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
          ),
          quantity: type('number.integer').describe(
            'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
          ),
          shipsTo: type(type('string').describe('Array of country codes'))
            .array()
            .describe('ISO 3-digit code of the countries to where the SKU is delivered.'),
          slas: type(
            type({
              availableDeliveryWindows: type(
                type({
                  endDateUtc: type('string').describe('End date of the delivery window.'),
                  price: type('number.integer').describe(
                    'Extra price for scheduled delivery. The last two digits are the cents.',
                  ),
                  startDateUtc: type('string').describe('Start date of the delivery window.'),
                }).describe('Object with delivery windows information.'),
              )
                .array()
                .describe('Contains the delivery windows available for the SLA.'),
              deliveryChannel: type('string').describe(
                'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
              ),
              id: type('string').describe('Identifier of the delivery method.'),
              name: type('string').describe('Name of the delivery method.'),
              pickupStoreInfo: type(
                type({
                  additionalInfo: type('string').describe(
                    'Description or extra information about the pickup point.',
                  ),
                  address: type({
                    addressId: type('string').describe('Identifies the pickup point.'),
                    addressType: type('string').describe('The possible value is pickup.'),
                    city: type('string').describe("Pickup point's city."),
                    complement: type('string').describe('Complement of the pickup point address.'),
                    country: type('string').describe(
                      '3-digit ISO code of the country where the pickup point is located.',
                    ),
                    geoCoordinates: type(
                      type('number').describe(
                        'Contains the geographic coordinates of the pickup point.',
                      ),
                    )
                      .array()
                      .describe('Contains the geographic coordinates of the pickup point.'),
                    neighborhood: type('string').describe(
                      'Neighborhood where the pickup point is located.',
                    ),
                    number: type('string').describe('Address number of the pickup point.'),
                    postalCode: type('string').describe(
                      'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                    ),
                    receiverName: type('string | null').describe(
                      'Name of the person who will receive the product. May be sent as `null`.',
                    ),
                    reference: type('string | null').describe(
                      'A reference for the pickup point address. ',
                    ),
                    state: type('string').describe("Pickup point's state."),
                    street: type('string').describe('Street where the pickup point is located.'),
                  }).describe('Address data of the pickup point.'),
                  friendlyName: type('string').describe('Friendly name of the pickup point.'),
                  isPickupStore: type('boolean').describe('`true` if it is a pickup point.'),
                }),
              )
                .or('null')
                .describe(
                  'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                ),
              price: type('number.integer').describe(
                'Delivery price. The two last digits are the cents.',
              ),
              shippingEstimate: type('string').describe(
                'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
              ),
            }).describe('Object with delivery methods information.'),
          )
            .array()
            .describe('Contains the available delivery methods.'),
          stockBalance: type('number.integer').describe('Stock balance of the SKU.'),
        }).describe('An explanation about the purpose of this instance.'),
      )
        .array()
        .describe(
          'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
        ),
      postalCode: type('string').describe(
        'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
    }).describe('Expected response body of fulfillment simulation')['~standard'],
  },
})

export const postFulfillmentEndpointPvtOrdersHandler = defineHandler({
  param: { '~standard': type({ fulfillmentEndpoint: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'content-length': 'string',
      authorization: 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
      accept: 'string',
      'accept-enconding': 'string',
      'x-vtex-operation-id': 'string',
      'x-forwarded-proto': 'string',
      'x-forwarded-for': 'string',
      'x-vtex-cache-client-bypass': 'string',
      'content-type': 'string',
      traceparent: 'string',
    })['~standard'],
  },
  json: { '~standard': OrderPlacementSchema['~standard'] },
})

export const postFulfillmentEndpointPvtOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ fulfillmentEndpoint: 'string', orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      marketplaceOrderId: type('string').describe(
        'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      ),
    })['~standard'],
  },
})

export const postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler = defineHandler({
  param: {
    '~standard': type({ fulfillmentEndpoint: 'string', sellerOrderId: 'string' })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      marketplaceOrderId: type('string').describe(
        'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
      ),
    })['~standard'],
  },
})

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelHandler =
  defineHandler({
    param: {
      '~standard': type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: {
      '~standard': type({
        reason: type('string').describe("Insert here the reason for the order's cancellation."),
      })['~standard'],
    },
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceHandler =
  defineHandler({
    param: {
      '~standard': type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: {
      '~standard': type({
        'courier?': type('string').describe('Courier, if available on invoice.'),
        invoiceNumber: type('string').describe('Invoice number'),
        'invoiceValue?': type('number.integer').describe('Invoice value.'),
        'issuanceDate?': type('string').describe('Issuance date.'),
        items: type(
          type({
            id: type('string').describe('SKU ID.'),
            price: type('number.integer').describe('Price of the item.'),
            quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
          }).describe(''),
        )
          .array()
          .describe('Array containing the order items.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
        type: type('string').describe(
          'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
        ),
      })['~standard'],
    },
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: {
      '~standard': type({
        'courier?': type('string').describe('Courier.'),
        'dispatchedDate?': type('string').describe('Date of order dispatch.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
      })['~standard'],
    },
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingHandler =
  defineHandler({
    param: {
      '~standard': type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: {
      '~standard': type({
        'events?': type(
          type({
            'city?': type('string').describe('City where the event ocurred.'),
            'date?': type('string').describe('Date when event ocurred.'),
            'description?': type('string').describe('Description of the event.'),
            'state?': type('string').describe('State where the event ocurred.'),
          }),
        )
          .array()
          .describe('Array containing information on each tracking event received.'),
        isDelivered: type('boolean').describe(
          'Indicates if order has been delivered. `false` if it is in transit.',
        ),
      })['~standard'],
    },
  })
