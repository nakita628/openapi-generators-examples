import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Approveorder' })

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
})
  .describe(
    "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  )
  .configure({ ref: 'ClientProfileData' })

export type ClientProfileData = typeof ClientProfileDataSchema.infer

export const FieldsSchema = type({
  marketplacePaymentMethod: type('string').describe("String with field's key and value."),
})
  .describe(
    'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
  )
  .configure({ ref: 'Fields' })

export type Fields = typeof FieldsSchema.infer

export const CustomAppSchema = type({
  fields: FieldsSchema,
  id: type('string').describe("App's ID."),
  major: type('number.integer').describe(
    'Integer with the major version of the app. Optional, defaulting to one.',
  ),
}).configure({ ref: 'CustomApp' })

export type CustomApp = typeof CustomAppSchema.infer

export const CustomDataSchema = type({ customApps: type(CustomAppSchema).array().describe('') })
  .describe(
    "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
  )
  .configure({ ref: 'CustomData' })

export type CustomData = typeof CustomDataSchema.infer

export const DeliveryIdsSchema = type({
  warehouseId: type('string').describe(
    'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
  ),
})
  .describe(
    'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
  )
  .configure({ ref: 'DeliveryIds' })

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
}).configure({ ref: 'Deliverybyfranchiseseller' })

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
}).configure({ ref: 'Deliverybyseller' })

export type Deliverybyseller = typeof DeliverybysellerSchema.infer

export const UserPaymentInfoSchema = type({
  paymentMethods: type('string[]').describe(
    'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
  ),
})
  .describe('Structure with the order’s payment data. Required only if `invoiceData` is defined.')
  .configure({ ref: 'UserPaymentInfo' })

export type UserPaymentInfo = typeof UserPaymentInfoSchema.infer

export const InvoiceDataSchema = type({ userPaymentInfo: UserPaymentInfoSchema })
  .describe("Object with the order's billing data.")
  .configure({ ref: 'InvoiceData' })

export type InvoiceData = typeof InvoiceDataSchema.infer

export const ItemSchema = type({
  id: type('string').describe('String with the SKU ID in VTEX’s catalog.'),
  price: type('number.integer').describe(
    'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
  ),
  quantity: type('number.integer').describe(
    'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
  ),
}).configure({ ref: 'Item' })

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
})
  .describe(
    'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
  )
  .configure({ ref: 'LogisticsInfo' })

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const GeoCoordinatesSchema = type({
  latitude: type('string').describe(
    'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
  ),
  longitude: type('string').describe(
    'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
  ),
})
  .describe(
    'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  )
  .configure({ ref: 'GeoCoordinates' })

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
})
  .describe(
    'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  )
  .configure({ ref: 'SelectedAddress' })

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
}).configure({ ref: 'ShippingData' })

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
}).configure({ ref: 'EnqueueNewOrderRequest' })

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
}).configure({ ref: 'Pickup-in-point' })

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
}).configure({ ref: 'Pickup-in-pointfranchise' })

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
}).configure({ ref: 'UpdateOrderStatusRequest' })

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
}).configure({ ref: 'VtexMapperRegistration' })

export type VtexMapperRegistration = typeof VtexMapperRegistrationSchema.infer

export const BundleItemsItemSchema = type({
  'id?': type('number.integer').describe('Service identifier.'),
  'name?': type('string').describe('Service name.'),
  'price?': type('number.integer').describe('Service price. The last two digits are the cents.'),
  'type?': type('string').describe('Service type.'),
}).configure({ ref: 'bundleItemsItem' })

export type BundleItemsItem = typeof BundleItemsItemSchema.infer

export const FulfillmentItemSchema = type({
  id: type('string').describe('SKU ID.'),
  quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
  seller: type('string').describe('ID of the seller registered in VTEX.'),
}).configure({ ref: 'fulfillmentItem' })

export type FulfillmentItem = typeof FulfillmentItemSchema.infer

export const ItemAttachmentSchema = type({
  'content?': type('string').describe(
    'Content referring to the customization requested by the customer.',
  ),
  'name?': type('string').describe('Attachment name.'),
}).configure({ ref: 'itemAttachment' })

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
}).configure({ ref: 'orderPlacement' })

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
}).configure({ ref: 'sendCategoryMappingToVtexMapper' })

export type SendCategoryMappingToVtexMapper = typeof SendCategoryMappingToVtexMapperSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
