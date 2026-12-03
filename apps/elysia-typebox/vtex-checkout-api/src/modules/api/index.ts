import { Elysia, t } from 'elysia'
import {
  PaymentConfigurationSchema,
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    PaymentConfiguration: PaymentConfigurationSchema,
    PriceChangeRequest: PriceChangeRequestSchema,
    SetsinglecustomfieldvalueRequest: SetsinglecustomfieldvalueRequestSchema,
    UpdateorderFormconfigurationRequest: UpdateorderFormconfigurationRequestSchema,
    WaitingTime: WaitingTimeSchema,
  })
  .post('/api/checkout/pub/gatewayCallback/:orderGroup', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProcessOrderParams,
    headers: ApiModel.ProcessOrderHeaders,
    response: { 200: t.Void(), 500: ApiModel.ProcessOrderResponse500 },
    detail: {
      tags: ['Order placement'],
      summary: 'Process order',
      description:
        "Order processing callback request, which is made after an order's payment is approved.\n\r\n\r> This request has to be made until five minutes after the [Place order](https://developers.vtex.com/docs/api-reference/checkout-api#put-/api/checkout/pub/orders) or [Place order from existing cart](https://developers.vtex.com/docs/api-reference/checkout-api#post-/api/checkout/pub/orderForm/-orderFormId-/transaction) request has been made, or else, the order will not be processed.",
      operationId: 'ProcessOrder',
    },
  })
  .get('/api/checkout/pub/orderForm', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CreateANewCartQuery,
    headers: ApiModel.CreateANewCartHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Get current or create a new cart',
      description:
        'You can use this request to get your current shopping cart information (`orderFormId`) or to create a new cart.\r\n\r\n**Important**: To create a new empty shopping cart you need to send this request with the query param `forceNewCart=true`.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` obtained in response is the identification code of the newly created cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'CreateANewCart',
    },
  })
  .get('/api/checkout/pub/orderForm/:orderFormId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetCartInformationByIdParams,
    query: ApiModel.GetCartInformationByIdQuery,
    headers: ApiModel.GetCartInformationByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Get cart information by ID',
      description:
        'Use this request to get all information associated to a given shopping  cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'GetCartInformationById',
    },
  })
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddClientPreferencesParams,
      headers: ApiModel.AddClientPreferencesHeaders,
      body: ApiModel.AddClientPreferencesBody,
      response: { 200: ApiModel.AddClientPreferencesResponse200 },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add client preferences',
        description:
          'Use this request to include client preferences information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
        operationId: 'AddClientPreferences',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddClientProfileParams,
      headers: ApiModel.AddClientProfileHeaders,
      body: ApiModel.AddClientProfileBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add client profile',
        description:
          "Use this request to include client profile information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
        operationId: 'AddClientProfile',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddMarketingDataParams,
      headers: ApiModel.AddMarketingDataHeaders,
      body: ApiModel.AddMarketingDataBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add marketing data',
        description:
          'Use this request to include marketing information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
        operationId: 'AddMarketingData',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddMerchantContextDataParams,
      headers: ApiModel.AddMerchantContextDataHeaders,
      body: ApiModel.AddMerchantContextDataBody,
      response: { 200: ApiModel.AddMerchantContextDataResponse200 },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add merchant context data',
        description:
          'This endpoint is used for the merchant to add to the cart any relevant information that is related to the context of a specific order.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
        operationId: 'AddMerchantContextData',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddPaymentDataParams,
      headers: ApiModel.AddPaymentDataHeaders,
      body: ApiModel.AddPaymentDataBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add payment data',
        description:
          'Use this request to include payment information to a given shopping cart. The payment information attachment in the shopping cart does not determine the final order payment method in itself. However, it allows tha platform to update any relevant information that may be impacted by the payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
        operationId: 'AddPaymentData',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddShippingAddressParams,
      headers: ApiModel.AddShippingAddressHeaders,
      body: ApiModel.AddShippingAddressBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Cart attachments'],
        summary: 'Add shipping address and select delivery option',
        description:
          "Use this request to include shipping information and/or selected delivery option to a given shopping cart.\r\n\r\nTo add shipping addresses send the `selectedAddresses` array. For delivery option use the `logisticsInfo` array.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
        operationId: 'AddShippingAddress',
      },
    },
  )
  .post('/api/checkout/pub/orderForm/:orderFormId/coupons', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AddCouponsParams,
    headers: ApiModel.AddCouponsHeaders,
    body: ApiModel.AddCouponsBody,
    response: { 200: ApiModel.AddCouponsResponse200 },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Add coupons to the cart',
      description: 'Use this request to add coupons to a given shopping cart.',
      operationId: 'AddCoupons',
    },
  })
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetMultipleCustomFieldValuesParams,
      headers: ApiModel.SetMultipleCustomFieldValuesHeaders,
      body: ApiModel.SetMultipleCustomFieldValuesBody,
      response: { 200: ApiModel.SetMultipleCustomFieldValuesResponse200 },
      detail: {
        tags: ['Custom data'],
        summary: 'Set multiple custom field values',
        description:
          'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration) request. The values of these custom fields can then be updated by this request.\n\r\n\rTo do that, you need to inform the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, for each field created in this app (`appFieldName`) you will inform a value (`appFieldValue`).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
        operationId: 'SetMultipleCustomFieldValues',
      },
    },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetSingleCustomFieldValueParams,
      headers: ApiModel.SetSingleCustomFieldValueHeaders,
      body: 'SetsinglecustomfieldvalueRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Custom data'],
        summary: 'Set single custom field value',
        description:
          'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can then be updated by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, you will inform the new value (`appFieldValue`, passed through the body) of the specific field created in this app (identified by the `appFieldName` parameter, passed through the URL).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
        operationId: 'SetSingleCustomFieldValue',
      },
    },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RemovesinglecustomfieldvalueParams,
      headers: ApiModel.RemovesinglecustomfieldvalueHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Custom data'],
        summary: 'Remove single custom field value',
        description:
          'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can be removed by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rYou also need to iform the specific field created in this app (identified by the `appFieldName` parameter, also passed through the URL) whose value you want to remove.',
        operationId: 'Removesinglecustomfieldvalue',
      },
    },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetCartInstallmentsParams,
      query: ApiModel.GetCartInstallmentsQuery,
      headers: ApiModel.GetCartInstallmentsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Shopping cart'],
        summary: 'Cart installments',
        description:
          'Retrieves possible amount of installments and respective values for a given cart with a given payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rThis endpoint can be used to get the installment options for only one payment method at a time.\n\r\n\rThis endpoint should be called only after the selected `orderForm` already has a `paymentData`.',
        operationId: 'GetCartInstallments',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ItemsParams,
      query: ApiModel.ItemsQuery,
      headers: ApiModel.ItemsHeaders,
      body: ApiModel.ItemsBody,
      response: { 200: ApiModel.ItemsResponse200 },
      detail: {
        tags: ['Shopping cart'],
        summary: 'Add cart items',
        description:
          'Use this request to add a new item to the shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
        operationId: 'Items',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RemoveAllItemsParams,
      headers: ApiModel.RemoveAllItemsHeaders,
      body: ApiModel.RemoveAllItemsBody,
      response: { 200: ApiModel.RemoveAllItemsResponse200 },
      detail: {
        tags: ['Shopping cart'],
        summary: 'Remove all items',
        description:
          'This request removes all items from a given cart, leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
        operationId: 'RemoveAllItems',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ItemsUpdateParams,
      query: ApiModel.ItemsUpdateQuery,
      headers: ApiModel.ItemsUpdateHeaders,
      body: ApiModel.ItemsUpdateBody,
      response: { 200: ApiModel.ItemsUpdateResponse200 },
      detail: {
        tags: ['Shopping cart'],
        summary: 'Update cart items',
        description:
          'You can use this request to:\n\r\n\r1. Change the quantity of one or more items in a specific cart.\n\r2. Remove an item from the cart (by sending the `quantity` value = `0` in the request body).\r\n\r\n**Important**: To remove all items from the cart at the same time, use the [Remove all items](https://developers.vtex.com/vtex-rest-api/reference/removeallitems) endpoint.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
        operationId: 'ItemsUpdate',
      },
    },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PriceChangeParams,
      headers: ApiModel.PriceChangeHeaders,
      body: 'PriceChangeRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Shopping cart'],
        summary: 'Change price',
        description:
          "This request changes the price of an SKU in a cart. You can also perform type of bulk price change with the [Update cart items request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#itemsupdate)\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rYou need to inform which cart you are referring to, by sending its `orderFormId`; and what is the item whose price you want to change, by sending its `itemIndex`.\n\r\n\rYou also need to pass the new price value in the body.\n\r\n\rRemember that, to use this endpoint, the feature of *manual price* must be active. To check if it's active, use the [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration) endpoint. To make it active, use the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) endpoint, making the `allowManualPrice` field `true`.\n\r\n\r> Whenever you use this request to change the price of an item, all items in that cart with the same SKU are affected by this change. This applies even to items that share the SKU but have been separated into different objects in the `items` array due to customizations or attachments, for example.",
        operationId: 'PriceChange',
      },
    },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ClearorderFormMessagesParams,
      headers: ApiModel.ClearorderFormMessagesHeaders,
      body: ApiModel.ClearorderFormMessagesBody,
      response: { 200: ApiModel.ClearorderFormMessagesResponse200 },
      detail: {
        tags: ['Configuration'],
        summary: 'Clear orderForm messages',
        description:
          'This request removes all messages from the `messages` field of the orderForm , leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
        operationId: 'ClearorderFormMessages',
      },
    },
  )
  .patch('/api/checkout/pub/orderForm/:orderFormId/profile', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IgnoreProfileDataParams,
    headers: ApiModel.IgnoreProfileDataHeaders,
    body: ApiModel.IgnoreProfileDataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Ignore profile data',
      description:
        'When a shopper provides an email address at Checkout, the platform tries to retrieve existing profile information for that email and add it to the shopping cart information. Use this request if you want to change this behavior for a given cart, meaning profile information will not be included in the order automattically.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nNote that this request will only work if you have not sent the `clientProfileData` to the cart yet. Sending it to a cart that already has a `clientProfileData` should return a status `403 Forbidden` error, with an `Access denied` message.',
      operationId: 'IgnoreProfileData',
    },
  })
  .post('/api/checkout/pub/orderForm/:orderFormId/transaction', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PlaceOrderFromExistingOrderFormParams,
    headers: ApiModel.PlaceOrderFromExistingOrderFormHeaders,
    body: ApiModel.PlaceOrderFromExistingOrderFormBody,
    response: { 200: ApiModel.PlaceOrderFromExistingOrderFormResponse200 },
    detail: {
      tags: ['Order placement'],
      summary: 'Place order from an existing cart',
      description:
        'This endpoint places an order from an existing `orderForm` object, meaning an existing cart.\n\r\n\rAfter the creation of an order with this request, you have five minutes to send payment information and then request payment processing.',
      operationId: 'PlaceOrderFromExistingOrderForm',
    },
  })
  .post('/api/checkout/pub/orderForms/simulation', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CartSimulationQuery,
    headers: ApiModel.CartSimulationHeaders,
    body: ApiModel.CartSimulationBody,
    response: { 200: ApiModel.CartSimulationResponse200 },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Cart simulation',
      description:
        'This endpoint is used to simulate a cart in VTEX Checkout.\r\n\r\nIt receives an **SKU ID**, the **quantity** of items in the cart and the ID of the **Seller**.\r\n\r\nIt sends back all information about the cart, such as the selling price of each item, rates and benefits data, payment and logistics info.\r\n\r\nThis is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.\r\n\r\n**Important**: The fields (`sku id`, `quantity`, `seller`, `country`, `postalCode` and `geoCoordinates`) are just examples of content that you can simulate in your cart. You can add more fields to the request as per your need. Access the [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) guide to check the available fields.',
      operationId: 'CartSimulation',
    },
  })
  .put('/api/checkout/pub/orders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PlaceOrderQuery,
    headers: ApiModel.PlaceOrderHeaders,
    body: ApiModel.PlaceOrderBody,
    response: { 200: ApiModel.PlaceOrderResponse200 },
    detail: {
      tags: ['Order placement'],
      summary: 'Place order',
      description:
        'Places order without having any prior cart information. This means all information on items, client, payment and shipping must be sent in the body.\r\n\r\n>⚠️ The authentication of this endpoint is required if you are creating an order with an item that has an attachment that creates a Subscription. For more information, access [Subscriptions API](https://developers.vtex.com/docs/api-reference/subscriptions-api-v3).',
      operationId: 'PlaceOrder',
    },
  })
  .get('/api/checkout/pub/pickup-points', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListPickupPpointsByLocationQuery,
    headers: ApiModel.ListPickupPpointsByLocationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fulfillment'],
      summary: 'List pickup points by location',
      description:
        'Retrieves information on pickup points close to a given location determined by geocoordinates or postal code.\n\r\n\rThe pickup points returned are not necessarily all active ones. Make sure to validate the information consumed by integrations.',
      operationId: 'ListPickupPpointsByLocation',
    },
  })
  .get('/api/checkout/pub/postal-code/:countryCode/:postalCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetAddressByPostalCodeParams,
    headers: ApiModel.GetAddressByPostalCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fulfillment'],
      summary: 'Get address by postal code',
      description:
        'Retrieves address information for a given postal code and country.\r\n\r\nThis request can be used to implement auto complete functionality when a customer needs to fill in an address.',
      operationId: 'GetAddressByPostalCode',
    },
  })
  .get('/api/checkout/pub/profiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetClientProfileByEmailQuery,
    headers: ApiModel.GetClientProfileByEmailHeaders,
    response: { 200: ApiModel.GetClientProfileByEmailResponse200 },
    detail: {
      tags: ['Cart attachments'],
      summary: 'Get client profile by email',
      description:
        "Retrieve a client's profile information by providing an email address.\n\r\n\rIf the response body fields are empty, the following situations may have occurred:\n\r\n\r1. There is no client registered with the email address provided in your store, or;\n\r2. Client profile is invalid or incomplete. For more information, see [SmartCheckout - Customer information automatic fill-in](https://help.vtex.com/en/tutorial/smartcheckout-customer-information-automatic-fill-in--2Nuu3xAFzdhIzJIldAdtan).\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are consulting information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
      operationId: 'GetClientProfileByEmail',
    },
  })
  .get('/api/checkout/pub/regions/:regionId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSellersByRegionParams,
    query: ApiModel.GetSellersByRegionQuery,
    headers: ApiModel.GetSellersByRegionHeaders,
    response: { 200: ApiModel.GetSellersByRegionResponse200 },
    detail: {
      tags: ['Region'],
      summary: 'Get sellers by region or address',
      description:
        'Retrieve a list of sellers that cater to a specific region or address, according to your set up of our [regionalization feature](https://help.vtex.com/en/tutorial/setting-up-price-and-availability-of-skus-by-region--12ne58BmvYsYuGsimmugoc#). Learn more about [Region v2](https://developers.vtex.com/vtex-developer-docs/changelog/region-v2).\n\r\n\rTo access the list of sellers, you must choose one of the following methods:\n\r\n\r1. Send the identification of the list of sellers (`regionId`) as a path parameter through the URL. Or;\n\r2. Send the `country` (3-digit ISO code) and at least one of the two values (`postal Code` or `geo Coordinates`) as query parameters through the URL. For this method, it is also allowed to send both values (`postalCode` or `geoCoordinates`) in the same request.',
      operationId: 'GetSellersByRegion',
    },
  })
  .get('/api/checkout/pvt/configuration/orderForm', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetorderFormconfigurationHeaders,
    response: { 200: ApiModel.GetorderFormconfigurationResponse200 },
    detail: {
      tags: ['Configuration'],
      summary: 'Get orderForm configuration',
      description:
        'Retrieves the settings that are currently applied to every orderForm in the account.\n\r\n\rThese settings are defined by the request [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration).\n\r\n\rAlways use this request to retrieve the current configuration before performing an update. By doing so you ensure that you are modifying only the properties you want.',
      operationId: 'GetorderFormconfiguration',
    },
  })
  .post('/api/checkout/pvt/configuration/orderForm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.UpdateorderFormconfigurationHeaders,
    body: 'UpdateorderFormconfigurationRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Update orderForm configuration',
      description:
        'Determines settings that will apply to every orderForm in the account.\n\r\n\rFor example, if you create an app using this request, every orderForm of this account will have the custom fields created though it.\n\r\n\r**Important**: always retrieve the current configuration before performing an update to ensure that you are modifying only the properties you want. Otherwise, old values can be overwritten. To retrieve the current configuration, use the request [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration).',
      operationId: 'UpdateorderFormconfiguration',
    },
  })
  .get('/api/checkout/pvt/configuration/window-to-change-seller', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetWindowToChangeSellerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Get window to change seller',
      description:
        'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
      operationId: 'GetWindowToChangeSeller',
    },
  })
  .post('/api/checkout/pvt/configuration/window-to-change-seller', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.UpdateWindowToChangeSellerHeaders,
    body: 'WaitingTime',
    response: { 201: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Update window to change seller',
      description:
        'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
      operationId: 'UpdateWindowToChangeSeller',
    },
  })
