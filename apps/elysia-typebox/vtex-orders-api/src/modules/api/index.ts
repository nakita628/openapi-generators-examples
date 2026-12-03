import { Elysia, t } from 'elysia'
import {
  AddLogRequestSchema,
  AdditionalInfoSchema,
  AddressSchema,
  ChangesAttachmentSchema,
  ChangesDatumSchema,
  ClientProfileDataSchema,
  CommititemfeedorderstatusRequestSchema,
  ConnectorResponsesSchema,
  CurrencyFormatInfoSchema,
  DeliveryIdSchema,
  DimensionSchema,
  EventSchema,
  FeedConfigurationRequestSchema,
  FeedFilterSchema,
  GetPaymenttransactionSchema,
  GetfeedorderstatusSchema,
  HeadersSchema,
  HookSchema,
  HookConfigurationSchema,
  HookConfigurationRequestSchema,
  HookFilterSchema,
  InvoiceNotificationRequestSchema,
  ItemSchema,
  Item1Schema,
  Item2Schema,
  ItemAttachmentSchema,
  ItemsRemovedSchema,
  List1Schema,
  LogisticsInfoSchema,
  MarketplaceSchema,
  Origin2Schema,
  PackageAttachmentSchema,
  PagingSchema,
  PaymentSchema,
  Payment1Schema,
  PaymentDataSchema,
  PickupStoreInfoSchema,
  QueueSchema,
  RatesAndBenefitsDataSchema,
  ReceiptSchema,
  RegisterChangeSchema,
  RegisterChangeRequestSchema,
  SelectedAddressSchema,
  SellerSchema,
  ShippingDataSchema,
  SlaSchema,
  Stats2Schema,
  Stats3Schema,
  StorePreferencesDataSchema,
  TestJSONataExpressionSchema,
  TotalSchema,
  TotalItems1Schema,
  TotalValue1Schema,
  TransactionSchema,
  UpdateTrackingStatusRequestSchema,
  UpdatepartialinvoiceSendTrackingNumberSchema,
  UpdatepartialinvoiceSendTrackingNumberRequestSchema,
  UserorderdetailsSchema,
  UserorderslistSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddLogRequest: AddLogRequestSchema,
    AdditionalInfo: AdditionalInfoSchema,
    Address: AddressSchema,
    ChangesAttachment: ChangesAttachmentSchema,
    ChangesDatum: ChangesDatumSchema,
    ClientProfileData: ClientProfileDataSchema,
    CommititemfeedorderstatusRequest: CommititemfeedorderstatusRequestSchema,
    ConnectorResponses: ConnectorResponsesSchema,
    CurrencyFormatInfo: CurrencyFormatInfoSchema,
    DeliveryId: DeliveryIdSchema,
    Dimension: DimensionSchema,
    Event: EventSchema,
    FeedConfigurationRequest: FeedConfigurationRequestSchema,
    FeedFilter: FeedFilterSchema,
    GetPaymenttransaction: GetPaymenttransactionSchema,
    Getfeedorderstatus: GetfeedorderstatusSchema,
    Headers: HeadersSchema,
    Hook: HookSchema,
    HookConfiguration: HookConfigurationSchema,
    HookConfigurationRequest: HookConfigurationRequestSchema,
    HookFilter: HookFilterSchema,
    InvoiceNotificationRequest: InvoiceNotificationRequestSchema,
    Item: ItemSchema,
    Item1: Item1Schema,
    Item2: Item2Schema,
    ItemAttachment: ItemAttachmentSchema,
    ItemsRemoved: ItemsRemovedSchema,
    List1: List1Schema,
    LogisticsInfo: LogisticsInfoSchema,
    Marketplace: MarketplaceSchema,
    Origin2: Origin2Schema,
    PackageAttachment: PackageAttachmentSchema,
    Paging: PagingSchema,
    Payment: PaymentSchema,
    Payment1: Payment1Schema,
    PaymentData: PaymentDataSchema,
    PickupStoreInfo: PickupStoreInfoSchema,
    Queue: QueueSchema,
    RatesAndBenefitsData: RatesAndBenefitsDataSchema,
    Receipt: ReceiptSchema,
    RegisterChange: RegisterChangeSchema,
    RegisterChangeRequest: RegisterChangeRequestSchema,
    SelectedAddress: SelectedAddressSchema,
    Seller: SellerSchema,
    ShippingData: ShippingDataSchema,
    Sla: SlaSchema,
    Stats2: Stats2Schema,
    Stats3: Stats3Schema,
    StorePreferencesData: StorePreferencesDataSchema,
    TestJSONataExpression: TestJSONataExpressionSchema,
    Total: TotalSchema,
    TotalItems1: TotalItems1Schema,
    TotalValue1: TotalValue1Schema,
    Transaction: TransactionSchema,
    UpdateTrackingStatusRequest: UpdateTrackingStatusRequestSchema,
    UpdatepartialinvoiceSendTrackingNumber: UpdatepartialinvoiceSendTrackingNumberSchema,
    UpdatepartialinvoiceSendTrackingNumberRequest:
      UpdatepartialinvoiceSendTrackingNumberRequestSchema,
    Userorderdetails: UserorderdetailsSchema,
    Userorderslist: UserorderslistSchema,
  })
  .get('/api/checkout/pvt/configuration/window-to-change-seller', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetWindowToChangeSellerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Change seller'],
      summary: 'Get window to change seller',
      description:
        'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
      operationId: 'GetWindowToChangeSeller',
    },
  })
  .post('/api/checkout/pvt/configuration/window-to-change-seller', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.UpdateWindowToChangeSellerHeaders,
    body: ApiModel.UpdateWindowToChangeSellerBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Change seller'],
      summary: 'Update window to change seller',
      description:
        'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
      operationId: 'UpdateWindowToChangeSeller',
    },
  })
  .get('/api/oms/pvt/admin/reports/completed', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.StatusCompletedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export order report'],
      summary: "Export order report with status 'Completed'",
      description:
        'Retrieves a list of all order reports that are `completed`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
      operationId: 'StatusCompleted',
    },
  })
  .get('/api/oms/pvt/admin/reports/inprogress', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.StatusInProgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export order report'],
      summary: "Export order report with status 'In Progress'",
      description:
        'Retrieves a list of all order reports that are `in progress`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
      operationId: 'StatusInProgress',
    },
  })
  .get('/api/oms/pvt/feed/orders/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetfeedorderstatusQuery,
    headers: ApiModel.GetfeedorderstatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Feed v2 (deprecated)'],
      summary: 'Get feed order status',
      description: 'Get feed order status (deprecated)',
      operationId: 'Getfeedorderstatus',
    },
  })
  .get('/api/oms/pvt/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOrdersQuery,
    headers: ApiModel.ListOrdersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List orders',
      description:
        "Retrieves a list of orders according to the filters described below. \r\n\r\nThe limit of information retrieval is 30 pages, the default number of orders per page is 15 and it is possible to configure it up to 100 using the  `per_page` parameter. \r\n\r\n Be aware that as of October 3rd, 2018, this endpoint will not return the `items` property. \n\r\n\r> This should **not** be used for integrations. Use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed) for this purpose.\n\r\n\rThis endpoint returns only orders that already have been indexed, which takes approximately four minutes. Because of this, the data retrieved may present inconsistencies. To get live up-to-date information and [build order integrations](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration) use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'ListOrders',
    },
  })
  .get('/api/oms/pvt/orders/:orderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetOrderParams,
    headers: ApiModel.GetOrderHeaders,
    response: { 200: ApiModel.GetOrderResponse200 },
    detail: {
      tags: ['Orders'],
      summary: 'Get order',
      description:
        'This endpoint retrieves order details by searching a specific order ID or sequence number.\n\r\n\r> The `View order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).\r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer\'s journey.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "orderId": "1244730712239-01",\r\n    "sequence": "502790",\r\n    "marketplaceOrderId": "",\r\n    "marketplaceServicesEndpoint": null,\r\n    "sellerOrderId": "SLR-1244730712239-01",\r\n    "origin": "Marketplace",\r\n    "affiliateId": "",\r\n    "salesChannel": "1",\r\n    "merchantName": null,\r\n    "status": "payment-approved",\r\n    "statusDescription": "Pagamento Aprovado",\r\n    "value": 2012,\r\n    "creationDate": "2022-07-06T09:11:51.4597231+00:00",\r\n    "lastChange": "2022-07-06T09:12:00.2849749+00:00",\r\n    "orderGroup": "1244730712239",\r\n    "totals": [\r\n        {\r\n            "id": "Items",\r\n            "name": "Total dos Itens",\r\n            "value": 2265\r\n        },\r\n        {\r\n            "id": "Discounts",\r\n            "name": "Total dos Descontos",\r\n            "value": -453\r\n        },\r\n        {\r\n            "id": "Shipping",\r\n            "name": "Total do Frete",\r\n            "value": 200\r\n        },\r\n        {\r\n            "id": "Tax",\r\n            "name": "Total da Taxa",\r\n            "value": 0\r\n        }\r\n    ],\r\n    "items": [\r\n        {\r\n            "uniqueId": "A14AD652AC5D40FBB0137D3ADA3CB800",\r\n            "id": "12",\r\n            "productId": "8",\r\n            "ean": null,\r\n            "lockId": null,\r\n            "itemAttachment": {\r\n                "content": {},\r\n                "name": null\r\n            },\r\n            "attachments": [],\r\n            "quantity": 1,\r\n            "seller": "ppxpssp",\r\n            "name": "Camiseta P Azul",\r\n            "refId": "COP01_P-A",\r\n            "price": 2265,\r\n            "listPrice": 2265,\r\n            "manualPrice": null,\r\n            "priceTags": [\r\n                {\r\n                    "name": "discount@price-d0231eb3-e9a4-47b2-9c74-bc346df11ce4#e9bb430d-30b3-4461-a86e-f66f35b2915d",\r\n                    "value": -453,\r\n                    "isPercentual": false,\r\n                    "identifier": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                    "rawValue": -4.53,\r\n                    "rate": null,\r\n                    "jurisCode": null,\r\n                    "jurisType": null,\r\n                    "jurisName": null\r\n                }\r\n            ],\r\n            "imageUrl": "https://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n            "detailUrl": "/camiseta/p",\r\n            "components": [],\r\n            "bundleItems": [],\r\n            "params": [],\r\n            "offerings": [],\r\n            "sellerSku": "12",\r\n            "priceValidUntil": "2023-07-06T09:11:04.0000000+00:00",\r\n            "commission": 0,\r\n            "tax": 0,\r\n            "preSaleDate": null,\r\n            "additionalInfo": {\r\n                "brandName": "Marca TOP",\r\n                "brandId": "2000001",\r\n                "categoriesIds": "/7/",\r\n                "categories": [\r\n                    {\r\n                        "id": 7,\r\n                        "name": "Roupas"\r\n                    }\r\n                ],\r\n                "productClusterId": "",\r\n                "commercialConditionId": "1",\r\n                "dimension": {\r\n                    "cubicweight": 1.0000,\r\n                    "height": 6.0000,\r\n                    "length": 10.0000,\r\n                    "weight": 4.0000,\r\n                    "width": 8.0000\r\n                },\r\n                "offeringInfo": null,\r\n                "offeringType": null,\r\n                "offeringTypeId": null\r\n            },\r\n            "measurementUnit": "un",\r\n            "unitMultiplier": 1.0000,\r\n            "sellingPrice": 1812,\r\n            "isGift": false,\r\n            "shippingPrice": null,\r\n            "rewardValue": 0,\r\n            "freightCommission": 0,\r\n            "priceDefinition": {\r\n                "sellingPrices": [\r\n                    {\r\n                        "value": 1812,\r\n                        "quantity": 1\r\n                    }\r\n                ],\r\n                "calculatedSellingPrice": 1812,\r\n                "total": 1812\r\n            },\r\n            "taxCode": "1122",\r\n            "parentItemIndex": null,\r\n            "parentAssemblyBinding": null,\r\n            "callCenterOperator": null,\r\n            "serialNumbers": null,\r\n            "assemblies": [],\r\n            "costPrice": null\r\n        }\r\n    ],\r\n    "marketplaceItems": [],\r\n    "clientProfileData": {\r\n        "id": "clientProfileData",\r\n        "email": "0bf94cbf23ff410aaaf7c707dd8a808c@ct.vtex.com.br",\r\n        "firstName": "Paulo",\r\n        "lastName": "Filho",\r\n        "documentType": "cpf",\r\n        "document": "11156703794",\r\n        "phone": "+5521971126360",\r\n        "corporateName": null,\r\n        "tradeName": null,\r\n        "corporateDocument": null,\r\n        "stateInscription": null,\r\n        "corporatePhone": null,\r\n        "isCorporate": false,\r\n        "userProfileId": "ca0695a8-df34-4076-8663-725041930c75",\r\n        "customerClass": null\r\n    },\r\n    "giftRegistryData": null,\r\n    "marketingData": {\r\n        "id": "marketingData",\r\n        "utmSource": null,\r\n        "utmPartner": null,\r\n        "utmMedium": null,\r\n        "utmCampaign": null,\r\n        "coupon": null,\r\n        "utmiCampaign": null,\r\n        "utmipage": null,\r\n        "utmiPart": null,\r\n        "marketingTags": [\r\n            "vtex-subscription"\r\n        ]\r\n    },\r\n    "ratesAndBenefitsData": {\r\n        "id": "ratesAndBenefitsData",\r\n        "rateAndBenefitsIdentifiers": [\r\n            {\r\n                "description": "Desconto de 20% no pedido para assinatura",\r\n                "featured": true,\r\n                "id": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                "name": "Desconto 20% assinante",\r\n                "matchedParameters": {},\r\n                "additionalInfo": null\r\n            }\r\n        ]\r\n    },\r\n    "shippingData": {\r\n        "id": "shippingData",\r\n        "address": {\r\n            "addressType": "residential",\r\n            "receiverName": "Paulo Filho",\r\n            "addressId": "1651158093975",\r\n            "postalCode": "21341-270",\r\n            "city": "Rio de Janeiro",\r\n            "state": "RJ",\r\n            "country": "BRA",\r\n            "street": "Rua Pinto Teles",\r\n            "number": "1",\r\n            "neighborhood": "Praça Seca",\r\n            "complement": null,\r\n            "reference": null,\r\n            "geoCoordinates": [\r\n                -43.350608825683594,\r\n                -22.886520385742188\r\n            ]\r\n        },\r\n        "logisticsInfo": [\r\n            {\r\n                "itemIndex": 0,\r\n                "selectedSla": "Normal",\r\n                "lockTTL": "12d",\r\n                "price": 200,\r\n                "listPrice": 200,\r\n                "sellingPrice": 200,\r\n                "deliveryWindow": null,\r\n                "deliveryCompany": "Transportadora",\r\n                "shippingEstimate": "2bd",\r\n                "shippingEstimateDate": "2022-07-08T09:11:57.8421126+00:00",\r\n                "slas": [\r\n                    {\r\n                        "id": "Normal",\r\n                        "name": "Normal",\r\n                        "shippingEstimate": "2bd",\r\n                        "deliveryWindow": null,\r\n                        "price": 200,\r\n                        "deliveryChannel": "delivery",\r\n                        "pickupStoreInfo": {\r\n                            "additionalInfo": null,\r\n                            "address": null,\r\n                            "dockId": null,\r\n                            "friendlyName": null,\r\n                            "isPickupStore": false\r\n                        },\r\n                        "polygonName": "",\r\n                        "lockTTL": "12d",\r\n                        "pickupPointId": null,\r\n                        "transitTime": "2bd"\r\n                    }\r\n                ],\r\n                "shipsTo": [\r\n                    "BRA"\r\n                ],\r\n                "deliveryIds": [\r\n                    {\r\n                        "courierId": "1",\r\n                        "courierName": "Transportadora",\r\n                        "dockId": "169fe66",\r\n                        "quantity": 1,\r\n                        "warehouseId": "166cb0c",\r\n                        "accountCarrierName": null\r\n                    }\r\n                ],\r\n                "deliveryChannel": "delivery",\r\n                "pickupStoreInfo": {\r\n                    "additionalInfo": null,\r\n                    "address": null,\r\n                    "dockId": null,\r\n                    "friendlyName": null,\r\n                    "isPickupStore": false\r\n                },\r\n                "addressId": "1651158093975",\r\n                "polygonName": "",\r\n                "pickupPointId": null,\r\n                "transitTime": "2bd"\r\n            }\r\n        ],\r\n        "trackingHints": null,\r\n        "selectedAddresses": [\r\n            {\r\n                "addressId": "1651158093975",\r\n                "addressType": "residential",\r\n                "receiverName": "Paulo Filho",\r\n                "street": "Rua Pinto Teles",\r\n                "number": "1",\r\n                "complement": null,\r\n                "neighborhood": "Praça Seca",\r\n                "postalCode": "21341-270",\r\n                "city": "Rio de Janeiro",\r\n                "state": "RJ",\r\n                "country": "BRA",\r\n                "reference": null,\r\n                "geoCoordinates": [\r\n                    -43.350608825683594,\r\n                    -22.886520385742188\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "paymentData": {\r\n        "giftCards": [],\r\n        "transactions": [\r\n            {\r\n                "isActive": true,\r\n                "transactionId": "A5BF0F884F314F788F4778B464EE1648",\r\n                "merchantName": "PPXPS",\r\n                "payments": [\r\n                    {\r\n                        "id": "06D8D76D4BD549EF9CC209D969ACBA84",\r\n                        "paymentSystem": "47",\r\n                        "paymentSystemName": "Cash",\r\n                        "value": 2012,\r\n                        "installments": 1,\r\n                        "referenceValue": 2012,\r\n                        "cardHolder": null,\r\n                        "cardNumber": null,\r\n                        "firstDigits": null,\r\n                        "lastDigits": null,\r\n                        "cvv2": null,\r\n                        "expireMonth": null,\r\n                        "expireYear": null,\r\n                        "url": null,\r\n                        "giftCardId": null,\r\n                        "giftCardName": null,\r\n                        "giftCardCaption": null,\r\n                        "redemptionCode": null,\r\n                        "group": "cash",\r\n                        "tid": null,\r\n                        "dueDate": null,\r\n                        "connectorResponses": {},\r\n                        "giftCardProvider": null,\r\n                        "giftCardAsDiscount": null,\r\n                        "koinUrl": null,\r\n                        "accountId": null,\r\n                        "parentAccountId": null,\r\n                        "bankIssuedInvoiceIdentificationNumber": null,\r\n                        "bankIssuedInvoiceIdentificationNumberFormatted": null,\r\n                        "bankIssuedInvoiceBarCodeNumber": null,\r\n                        "bankIssuedInvoiceBarCodeType": null,\r\n                        "billingAddress": null\r\n                    }\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "packageAttachment": {\r\n        "packages": []\r\n    },\r\n    "sellers": [\r\n        {\r\n            "id": "ppxpssp",\r\n            "name": "ppxpssp",\r\n            "logo": "",\r\n            "fulfillmentEndpoint": "http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=ppxpssp&affiliateId=SLR&sc=1"\r\n        }\r\n    ],\r\n    "callCenterOperatorData": null,\r\n    "followUpEmail": "0a902f64ba1443c3b26ab5cb0b2aad9e@ct.vtex.com.br",\r\n    "lastMessage": null,\r\n    "hostname": "ppxps",\r\n    "invoiceData": null,\r\n    "changesAttachment": null,\r\n    "openTextField": {\r\n        "value": "Order Created By VTEX Subscription System"\r\n    },\r\n    "roundingError": 0,\r\n    "orderFormId": "3d59650b4e9a447d80ecfac4830926d9",\r\n    "commercialConditionData": null,\r\n    "isCompleted": true,\r\n    "customData": null,\r\n    "storePreferencesData": {\r\n        "countryCode": "BRA",\r\n        "currencyCode": "BRL",\r\n        "currencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 2,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "currencyLocale": 1046,\r\n        "currencySymbol": "R$",\r\n        "timeZone": "E. South America Standard Time"\r\n    },\r\n    "allowCancellation": true,\r\n    "allowEdition": false,\r\n    "isCheckedIn": false,\r\n    "marketplace": null,\r\n    "authorizedDate": "2022-07-06T09:11:56.0006230+00:00",\r\n    "invoicedDate": null,\r\n    "cancelReason": null,\r\n    "itemMetadata": {\r\n        "Items": [\r\n            {\r\n                "Id": "12",\r\n                "Seller": "1",\r\n                "Name": "Camiseta P Azul",\r\n                "SkuName": "P Azul",\r\n                "ProductId": "8",\r\n                "RefId": "COP01_P-A",\r\n                "Ean": null,\r\n                "ImageUrl": "http://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n                "DetailUrl": "/camiseta/p",\r\n                "AssemblyOptions": []\r\n            }\r\n        ]\r\n    },\r\n    "subscriptionData": {\r\n        "SubscriptionGroupId": "C191822AF072C7508F9BBBC655FE8E60",\r\n        "Subscriptions": [\r\n            {\r\n                "ExecutionCount": 274,\r\n                "PriceAtSubscriptionDate": 2265.0,\r\n                "ItemIndex": 0,\r\n                "Plan": {\r\n                    "type": "RECURRING_PAYMENT",\r\n                    "frequency": {\r\n                        "periodicity": "DAILY",\r\n                        "interval": 1\r\n                    },\r\n                    "validity": {\r\n                        "begin": "2021-10-05T00:00:00.0000000+00:00",\r\n                        "end": null\r\n                    }\r\n                }\r\n            }\r\n        ]\r\n    },\r\n    "taxData": null,\r\n    "checkedInPickupPointId": null,\r\n    "cancellationData": null\r\n}\r\n```',
      operationId: 'GetOrder',
    },
  })
  .post('/api/oms/pvt/orders/:orderId/cancel', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CancelOrderParams,
    headers: ApiModel.CancelOrderHeaders,
    body: ApiModel.CancelOrderBody,
    response: { 200: ApiModel.CancelOrderResponse200, 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel order',
      description:
        'You should use this endpoint to cancel an order by its order identification number (the `orderId`).\n\nA common scenario is one where the seller has a problem with the order fulfillment and needs to request the order cancellation to the marketplace. To do this, the seller would need to make this request, passing the `orderId` in the URL.\n\nYou should expect a response with the date when the notification was received, the orderId, and a receipt protocol code.\n\nBe aware that if the order status is already `Invoiced`, the order can only be canceled if—before using this request—you send a return invoice through the [Order Invoice Notification endpoint](https://developers.vtex.com/reference/invoice#invoicenotification).\n\r\n\r> The `Cancel order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
      operationId: 'CancelOrder',
    },
  })
  .post('/api/oms/pvt/orders/:orderId/changes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RegisterChangeParams,
    headers: ApiModel.RegisterChangeHeaders,
    body: 'RegisterChangeRequest',
    response: { 200: 'RegisterChange' },
    detail: {
      tags: ['Orders'],
      summary: 'Register change on order',
      description:
        "\r\n> Timeout settings\r\n>\r\n> This is a synchronous API, which means the application requests data and waits until a value is returned. This behavior can cause timeout errors; to avoid them, we recommend setting the timeout in 20 seconds.\r\n\r\n This request allows [changing an order](https://help.vtex.com/en/tutorial/changing-items-from-a-completed-order--tutorials_190) by:\n\r- Adding items to an order\n\r- Removing items from an order\n\r- Applying discounts to the total value of the order\n\r- Incrementing the total value of the order. \n\nIn those scenarios of order changes, it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a partial invoice scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\r\n\rThis action can only be done for orders in these status:\n\r- `handling`\n\r- `waiting-for-fulfillment` \n\r\n\r> The `Change order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
      operationId: 'RegisterChange',
    },
  })
  .get('/api/oms/pvt/orders/:orderId/conversation-message', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetConversationParams,
    query: ApiModel.GetConversationQuery,
    headers: ApiModel.GetConversationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Conversation'],
      summary: 'Retrieve order conversation',
      description: 'List all order conversations of an order by its order ID.',
      operationId: 'GetConversation',
    },
  })
  .post('/api/oms/pvt/orders/:orderId/interactions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AddLogParams,
    headers: ApiModel.AddLogHeaders,
    body: 'AddLogRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Add log in orders',
      description: 'Add a Log in Interactions Order Array.',
      operationId: 'AddLog',
    },
  })
  .post('/api/oms/pvt/orders/:orderId/invoice', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.InvoiceNotificationParams,
    headers: ApiModel.InvoiceNotificationHeaders,
    body: 'InvoiceNotificationRequest',
    response: { 200: ApiModel.InvoiceNotificationResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Order invoice notification',
      description:
        "Entering the [invoice in the order](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/2WgQrlHTyVo4hLjhUs1LMT) is a required step for its [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196#order-status-details) to change to Invoiced - a sign that the order has been successfully completed. Remember that once an order is read as invoiced by the system, this status cannot be changed. \n\nThe total value of the order will be updated after the insertion of the invoice, even when there's a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\nWe strongly recommend that you always send the object of the invoiced items. With this practice, rounding errors will be avoided. \n\nWhen returning items, an input invoice must be sent through this call. For that, the `type` field should be filled in with `input`. \n\nIt is not allowed to use the same `invoiceNumber` in more than one request to the Order Invoice Notification endpoint.\n\nFor marketplace integrations: once the order is invoiced, the seller should use this request to send the invoice information to the marketplace. Be aware that this endpoint is also used by the seller to send the order tracking information. This, however, should be done in a separate moment, once the seller has the tracking information.  \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).\n\r\n\r> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'InvoiceNotification',
    },
  })
  .patch('/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdatepartialinvoiceSendTrackingNumberParams,
    headers: ApiModel.UpdatepartialinvoiceSendTrackingNumberHeaders,
    body: 'UpdatepartialinvoiceSendTrackingNumberRequest',
    response: { 200: 'UpdatepartialinvoiceSendTrackingNumber' },
    detail: {
      tags: ['Invoice'],
      summary: "Update order's partial invoice (send tracking number)",
      description:
        'Update a given order, adding its tracking number to its [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe).\n\r\n\rAfter using this call to add a tracking number to an order, you can use the [Update order tracking status](https://developers.vtex.com/vtex-rest-api/reference/tracking#updatetrackingstatus) API request to add tracking events.\n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).',
      operationId: 'Updatepartialinvoice.SendTrackingNumber',
    },
  })
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateTrackingStatusParams,
      headers: ApiModel.UpdateTrackingStatusHeaders,
      body: 'UpdateTrackingStatusRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Tracking'],
        summary: 'Update order tracking status',
        description:
          "This endpoint sends a tracking event to an order that already has a tracking number registered to its invoice.\n\r\n\rThis request is not meant to send tracking number and URL to the invoice. If you wish to send tracking number and URL to an order, use the [Update order's partial invoice API request](https://developers.vtex.com/docs/api-reference/orders-api#patch-/api/oms/pvt/orders/-orderId-/invoice/-invoiceNumber-). You can also learn more about [Partial invoice](https://help.vtex.com/en/tracks/partial-invoices--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenarios. \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).",
        operationId: 'UpdateTrackingStatus',
      },
    },
  )
  .get('/api/oms/pvt/orders/:orderId/payment-transaction', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetPaymenttransactionParams,
    headers: ApiModel.GetPaymenttransactionHeaders,
    response: { 200: 'GetPaymenttransaction' },
    detail: {
      tags: ['Payment'],
      summary: 'Retrieve payment transaction',
      description:
        "Retrieves transaction details by order ID. All events in the transaction will be registered in this call's response body. \n\nIn scenarios of [order changes](https://developers.vtex.com/vtex-rest-api/reference/registerchange), it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic.",
      operationId: 'GetPaymenttransaction',
    },
  })
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SendPaymentNotificationParams,
      headers: ApiModel.SendPaymentNotificationHeaders,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Payment'],
        summary: 'Send payment notification',
        description:
          'Send a payment notification of a given order, by order ID.\n\r\n\r> The `Notify payment` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
        operationId: 'SendPaymentNotification',
      },
    },
  )
  .post('/api/oms/pvt/orders/:orderId/start-handling', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartHandlingParams,
    headers: ApiModel.StartHandlingHeaders,
    response: {
      204: t.Void(),
      401: ApiModel.StartHandlingResponse401,
      403: t.Void(),
      404: t.Void(),
      409: ApiModel.StartHandlingResponse409,
      429: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Start handling order',
      description:
        "Changes the status of an order to indicate that it is in `handling`.\n\r\n\r> Expect a `status 204` response with no content in case of a successful request. The store must validate this response to retry the call if the response differs from the `204` code, making this flow the store's responsibility. This endpoint can also respond with `status 500`. \n\r\n\r> The `Change order workflow status` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
      operationId: 'StartHandling',
    },
  })
  .get('/api/oms/user/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserorderslistQuery,
    headers: ApiModel.UserorderslistHeaders,
    response: { 200: 'Userorderslist' },
    detail: {
      tags: ['User orders'],
      summary: "Retrieve user's orders",
      description:
        'Lists all orders from a given client, filtering by their email. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.',
      operationId: 'Userorderslist',
    },
  })
  .get('/api/oms/user/orders/:orderId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserorderdetailsParams,
    query: ApiModel.UserorderdetailsQuery,
    headers: ApiModel.UserorderdetailsHeaders,
    response: { 200: 'Userorderdetails' },
    detail: {
      tags: ['User orders'],
      summary: 'Retrieve user order details',
      description:
        "Lists all details from a user's order, through client's perspective. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.",
      operationId: 'Userorderdetails',
    },
  })
  .post('/api/orders/expressions/jsonata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.TestJSONataExpressionHeaders,
    body: 'TestJSONataExpression',
    response: { 200: t.Void() },
    detail: {
      tags: ['Feed v3'],
      summary: 'Test JSONata expression',
      description:
        "This endpoint allows you to test a JSON document with a JSONata expression, returning `true` if the document meets the criteria posed in the expression, or `false` if it does not.\n\r\n\rSince JSONata expressions can be used to filter order updates in the [Orders API feed and hook](https://developers.vtex.com/docs/guides/orders-feed), this endpoint can be used to test an expression's results before configuring the [feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n\rLearn more about how to use JSONata expressions, in the [JSONata documentation](https://docs.jsonata.org/overview.html).",
      operationId: 'TestJSONataExpression',
    },
  })
  .get('/api/orders/feed', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Getfeedorderstatus1Query,
    headers: ApiModel.Getfeedorderstatus1Headers,
    response: { 200: ApiModel.Getfeedorderstatus1Response200 },
    detail: {
      tags: ['Feed v3'],
      summary: 'Retrieve feed items',
      description:
        'Retrieve items from [feed](https://developers.vtex.com/docs/guides/orders-feed) queue. \n\r\nThe event will be removed if the message `send retry` is equal to, or greater than the maximum retention period.\r\n\r\n> This API will return `404 Not Found` if there is no [Feed Configuration](https://developers.vtex.com/docs/guides/orders-feed) available for the given X-VTEX-API-AppKey.',
      operationId: 'Getfeedorderstatus1',
    },
  })
  .post('/api/orders/feed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CommititemfeedorderstatusHeaders,
    body: 'CommititemfeedorderstatusRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Feed v3'],
      summary: 'Commit feed items',
      description:
        'Commit items in the [feed](https://developers.vtex.com/docs/guides/orders-feed) queue.',
      operationId: 'Commititemfeedorderstatus',
    },
  })
  .get('/api/orders/feed/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetFeedConfigurationHeaders,
    response: { 200: ApiModel.GetFeedConfigurationResponse200 },
    detail: {
      tags: ['Feed v3'],
      summary: 'Get feed configuration',
      description:
        "The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetFeedConfiguration',
    },
  })
  .post('/api/orders/feed/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.FeedConfigurationHeaders,
    body: 'FeedConfigurationRequest',
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feed v3'],
      summary: 'Create or update feed configuration',
      description:
        'The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration)\n\r\n\rThere are two types of filtering that can be used. The `FromWorkflow` type filters orders by status, whereas the `FromOrders` type uses JSONata expressions to filter orders according to any property in the orders JSON document. This enables stores to filter delivered orders and orders in which products have been added or removed, for example. To learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [Test JSONata expression](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata) endpoint.',
      operationId: 'FeedConfiguration',
    },
  })
  .delete('/api/orders/feed/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.FeedConfigurationDeleteHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feed v3'],
      summary: 'Delete feed configuration',
      description:
        'Deletes the configuration set up in [Feed v3](https://developers.vtex.com/docs/guides/orders-feed).',
      operationId: 'FeedConfigurationDelete',
    },
  })
  .get('/api/orders/hook/config', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetHookConfigurationQuery,
    headers: ApiModel.GetHookConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Order hook'],
      summary: 'Get hook configuration',
      description:
        "Retrieves a given hook's configuration details. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook). \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetHookConfiguration',
    },
  })
  .post('/api/orders/hook/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.HookConfigurationHeaders,
    body: 'HookConfigurationRequest',
    response: { 200: 'HookConfiguration' },
    detail: {
      tags: ['Order hook'],
      summary: 'Create or update hook configuration',
      description:
        'Configures filtering rules applied to orders hook. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).\n\r\n\rThere are two types of filtering that can be used: \n\r\n\r - `FromWorkflow`: filters orders by status.\n\r\n\r - `FromOrders`: uses JSONata expressions to filter orders according to any property in the orders JSON document.\n\r\n\r This enables stores to filter delivered orders and orders in which products have been added or removed, for example.\n\r\n\rTo learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [expressions API](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata).',
      operationId: 'HookConfiguration',
    },
  })
  .delete('/api/orders/hook/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.DeleteHookConfigurationHeaders,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Order hook'],
      summary: 'Delete hook configuration',
      description:
        'Deletes a given hook configuration.\n\r\n\rLearn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).',
      operationId: 'DeleteHookConfiguration',
    },
  })
