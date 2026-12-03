import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  AdditionalClientEmailApiModelSchema,
  ChangeOrderStatusApiModelSchema,
  ChangeStatusApiModelSchema,
  ClientSchema,
  ClientCreateApiModelSchema,
  ClientDeleteApiModelSchema,
  ClientDetailsApiModelSchema,
  ClientUpdateApiModelSchema,
  CountrySchema,
  CountryDetailsApiModelSchema,
  CurrencySchema,
  CurrencyApiModelSchema,
  CurrencyDetailsApiModelSchema,
  EstimationActivityApiModelSchema,
  EstimationAttachmentApiModelSchema,
  EstimationChangeStatusApiModelSchema,
  EstimationCreateApiModelSchema,
  EstimationCreateAttachmentApiModelSchema,
  EstimationCreateItemApiModelSchema,
  EstimationDeleteApiModelSchema,
  EstimationDetailsApiModelSchema,
  EstimationFullDetailsApiModelSchema,
  EstimationGatewayApiModelSchema,
  EstimationItemApiModelSchema,
  EstimationUpdateApiModelSchema,
  EstimationUpdateAttachmentApiModelSchema,
  EstimationUpdateItemApiModelSchema,
  EstimationUriApiModelSchema,
  ExternalConnectionSchema,
  IErrorInfoSchema,
  InvoiceSchema,
  InvoiceActivityApiModelSchema,
  InvoiceAttachmentSchema,
  InvoiceAttachmentApiModelSchema,
  InvoiceCategoryApiModelSchema,
  InvoiceCategoryCreateApiModelSchema,
  InvoiceCategoryDeleteApiModelSchema,
  InvoiceCategoryUpdateApiModelSchema,
  InvoiceCreateApiModelSchema,
  InvoiceCreateAttachmentApiModelSchema,
  InvoiceCreateItemApiModelSchema,
  InvoiceDeleteApiModelSchema,
  InvoiceDetailsApiModelSchema,
  InvoiceFullDetailsApiModelSchema,
  InvoiceGatewayApiModelSchema,
  InvoiceItemSchema,
  InvoiceItemApiModelSchema,
  InvoicePaymentApiModelSchema,
  InvoiceRecurringApiModelSchema,
  InvoiceUpdateApiModelSchema,
  InvoiceUpdateAttachmentApiModelSchema,
  InvoiceUpdateItemApiModelSchema,
  InvoiceUriApiModelSchema,
  ListResultEstimationDetailsApiModelSchema,
  ListResultInvoiceCategoryApiModelSchema,
  ListResultInvoiceDetailsApiModelSchema,
  ListResultOrderDetailsApiModelSchema,
  ListResultPaymentLinkSchema,
  ListResultProductDetailsApiModelSchema,
  OrderAttachmentApiModelSchema,
  OrderBillingDetailsApiModelSchema,
  OrderCreateApiModelSchema,
  OrderDeleteApiModelSchema,
  OrderDetailsApiModelSchema,
  OrderFullDetailsApiModelSchema,
  OrderItemApiModelSchema,
  OrderShippingDetailsApiModelSchema,
  PaymentSchema,
  PaymentGatewayDetailsApiModelSchema,
  PaymentGatewayForInvoiceSchema,
  PaymentLinkSchema,
  PaymentLinkItemSchema,
  PaymentLinkUriApiModelSchema,
  ProductAttachmentApiModelSchema,
  ProductCouponApiModelSchema,
  ProductCreateApiModelSchema,
  ProductDeleteApiModelSchema,
  ProductDetailsApiModelSchema,
  ProductDiscountApiModelSchema,
  ProductFullDetailsApiModelSchema,
  ProductGatewayApiModelSchema,
  ProductItemApiModelSchema,
  ProductUpdateApiModelSchema,
  SendEstimationToClientApiModelSchema,
  SendInvoiceToAccountantApiModelSchema,
  SendInvoiceToClientApiModelSchema,
  SubscriptionPlanSchema,
  TaxSchema,
  TaxCreateApiModelSchema,
  TaxDeleteApiModelSchema,
  TaxDetailsApiModelSchema,
  TaxUpdateApiModelSchema,
  UILanguageDetailsApiModelSchema,
  UiLanguageSchema,
  UserSchema,
  UserSettingsSchema,
  WorkTypeSchema,
  WorkTypeCreateApiModelSchema,
  WorkTypeDeleteApiModelSchema,
  WorkTypeDetailsApiModelSchema,
  WorkTypeUpdateApiModelSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Activity: ActivitySchema,
    AdditionalClientEmailApiModel: AdditionalClientEmailApiModelSchema,
    ChangeOrderStatusApiModel: ChangeOrderStatusApiModelSchema,
    ChangeStatusApiModel: ChangeStatusApiModelSchema,
    Client: ClientSchema,
    ClientCreateApiModel: ClientCreateApiModelSchema,
    ClientDeleteApiModel: ClientDeleteApiModelSchema,
    ClientDetailsApiModel: ClientDetailsApiModelSchema,
    ClientUpdateApiModel: ClientUpdateApiModelSchema,
    Country: CountrySchema,
    CountryDetailsApiModel: CountryDetailsApiModelSchema,
    Currency: CurrencySchema,
    CurrencyApiModel: CurrencyApiModelSchema,
    CurrencyDetailsApiModel: CurrencyDetailsApiModelSchema,
    EstimationActivityApiModel: EstimationActivityApiModelSchema,
    EstimationAttachmentApiModel: EstimationAttachmentApiModelSchema,
    EstimationChangeStatusApiModel: EstimationChangeStatusApiModelSchema,
    EstimationCreateApiModel: EstimationCreateApiModelSchema,
    EstimationCreateAttachmentApiModel: EstimationCreateAttachmentApiModelSchema,
    EstimationCreateItemApiModel: EstimationCreateItemApiModelSchema,
    EstimationDeleteApiModel: EstimationDeleteApiModelSchema,
    EstimationDetailsApiModel: EstimationDetailsApiModelSchema,
    EstimationFullDetailsApiModel: EstimationFullDetailsApiModelSchema,
    EstimationGatewayApiModel: EstimationGatewayApiModelSchema,
    EstimationItemApiModel: EstimationItemApiModelSchema,
    EstimationUpdateApiModel: EstimationUpdateApiModelSchema,
    EstimationUpdateAttachmentApiModel: EstimationUpdateAttachmentApiModelSchema,
    EstimationUpdateItemApiModel: EstimationUpdateItemApiModelSchema,
    EstimationUriApiModel: EstimationUriApiModelSchema,
    ExternalConnection: ExternalConnectionSchema,
    IErrorInfo: IErrorInfoSchema,
    Invoice: InvoiceSchema,
    InvoiceActivityApiModel: InvoiceActivityApiModelSchema,
    InvoiceAttachment: InvoiceAttachmentSchema,
    InvoiceAttachmentApiModel: InvoiceAttachmentApiModelSchema,
    InvoiceCategoryApiModel: InvoiceCategoryApiModelSchema,
    InvoiceCategoryCreateApiModel: InvoiceCategoryCreateApiModelSchema,
    InvoiceCategoryDeleteApiModel: InvoiceCategoryDeleteApiModelSchema,
    InvoiceCategoryUpdateApiModel: InvoiceCategoryUpdateApiModelSchema,
    InvoiceCreateApiModel: InvoiceCreateApiModelSchema,
    InvoiceCreateAttachmentApiModel: InvoiceCreateAttachmentApiModelSchema,
    InvoiceCreateItemApiModel: InvoiceCreateItemApiModelSchema,
    InvoiceDeleteApiModel: InvoiceDeleteApiModelSchema,
    InvoiceDetailsApiModel: InvoiceDetailsApiModelSchema,
    InvoiceFullDetailsApiModel: InvoiceFullDetailsApiModelSchema,
    InvoiceGatewayApiModel: InvoiceGatewayApiModelSchema,
    InvoiceItem: InvoiceItemSchema,
    InvoiceItemApiModel: InvoiceItemApiModelSchema,
    InvoicePaymentApiModel: InvoicePaymentApiModelSchema,
    InvoiceRecurringApiModel: InvoiceRecurringApiModelSchema,
    InvoiceUpdateApiModel: InvoiceUpdateApiModelSchema,
    InvoiceUpdateAttachmentApiModel: InvoiceUpdateAttachmentApiModelSchema,
    InvoiceUpdateItemApiModel: InvoiceUpdateItemApiModelSchema,
    InvoiceUriApiModel: InvoiceUriApiModelSchema,
    ListResultEstimationDetailsApiModel: ListResultEstimationDetailsApiModelSchema,
    ListResultInvoiceCategoryApiModel: ListResultInvoiceCategoryApiModelSchema,
    ListResultInvoiceDetailsApiModel: ListResultInvoiceDetailsApiModelSchema,
    ListResultOrderDetailsApiModel: ListResultOrderDetailsApiModelSchema,
    ListResultPaymentLink: ListResultPaymentLinkSchema,
    ListResultProductDetailsApiModel: ListResultProductDetailsApiModelSchema,
    OrderAttachmentApiModel: OrderAttachmentApiModelSchema,
    OrderBillingDetailsApiModel: OrderBillingDetailsApiModelSchema,
    OrderCreateApiModel: OrderCreateApiModelSchema,
    OrderDeleteApiModel: OrderDeleteApiModelSchema,
    OrderDetailsApiModel: OrderDetailsApiModelSchema,
    OrderFullDetailsApiModel: OrderFullDetailsApiModelSchema,
    OrderItemApiModel: OrderItemApiModelSchema,
    OrderShippingDetailsApiModel: OrderShippingDetailsApiModelSchema,
    Payment: PaymentSchema,
    PaymentGatewayDetailsApiModel: PaymentGatewayDetailsApiModelSchema,
    PaymentGatewayForInvoice: PaymentGatewayForInvoiceSchema,
    PaymentLink: PaymentLinkSchema,
    PaymentLinkItem: PaymentLinkItemSchema,
    PaymentLinkUriApiModel: PaymentLinkUriApiModelSchema,
    ProductAttachmentApiModel: ProductAttachmentApiModelSchema,
    ProductCouponApiModel: ProductCouponApiModelSchema,
    ProductCreateApiModel: ProductCreateApiModelSchema,
    ProductDeleteApiModel: ProductDeleteApiModelSchema,
    ProductDetailsApiModel: ProductDetailsApiModelSchema,
    ProductDiscountApiModel: ProductDiscountApiModelSchema,
    ProductFullDetailsApiModel: ProductFullDetailsApiModelSchema,
    ProductGatewayApiModel: ProductGatewayApiModelSchema,
    ProductItemApiModel: ProductItemApiModelSchema,
    ProductUpdateApiModel: ProductUpdateApiModelSchema,
    SendEstimationToClientApiModel: SendEstimationToClientApiModelSchema,
    SendInvoiceToAccountantApiModel: SendInvoiceToAccountantApiModelSchema,
    SendInvoiceToClientApiModel: SendInvoiceToClientApiModelSchema,
    SubscriptionPlan: SubscriptionPlanSchema,
    Tax: TaxSchema,
    TaxCreateApiModel: TaxCreateApiModelSchema,
    TaxDeleteApiModel: TaxDeleteApiModelSchema,
    TaxDetailsApiModel: TaxDetailsApiModelSchema,
    TaxUpdateApiModel: TaxUpdateApiModelSchema,
    UILanguageDetailsApiModel: UILanguageDetailsApiModelSchema,
    UiLanguage: UiLanguageSchema,
    User: UserSchema,
    UserSettings: UserSettingsSchema,
    WorkType: WorkTypeSchema,
    WorkTypeCreateApiModel: WorkTypeCreateApiModelSchema,
    WorkTypeDeleteApiModel: WorkTypeDeleteApiModelSchema,
    WorkTypeDetailsApiModel: WorkTypeDetailsApiModelSchema,
    WorkTypeUpdateApiModel: WorkTypeUpdateApiModelSchema,
  })
  .get('/api/client/all', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ClientApi_AllHeaders,
    response: { 200: ApiModel.ClientApi_AllResponse200 },
    detail: {
      tags: ['Client'],
      summary: 'Return all clients for the account',
      operationId: 'ClientApi_All',
    },
  })
  .get('/api/client/candelete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ClientApi_CanDeleteQuery,
    headers: ApiModel.ClientApi_CanDeleteHeaders,
    response: { 200: ApiModel.ClientApi_CanDeleteResponse200 },
    detail: {
      tags: ['Client'],
      summary: 'Check if the provided client can be deleted',
      operationId: 'ClientApi_CanDelete',
    },
  })
  .post('/api/client/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ClientApi_DeleteHeaders,
    body: 'ClientDeleteApiModel',
    response: { 200: ApiModel.ClientApi_DeleteResponse200 },
    detail: {
      tags: ['Client'],
      summary: 'Delete an existing client',
      operationId: 'ClientApi_Delete',
    },
  })
  .get('/api/client/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ClientApi_DetailsQuery,
    headers: ApiModel.ClientApi_DetailsHeaders,
    response: { 200: 'ClientDetailsApiModel' },
    detail: {
      tags: ['Client'],
      summary: 'Return client details. Activities and invoices included.',
      operationId: 'ClientApi_Details',
    },
  })
  .post('/api/client/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ClientApi_NewHeaders,
    body: 'ClientCreateApiModel',
    response: { 200: ApiModel.ClientApi_NewResponse200 },
    detail: { tags: ['Client'], summary: 'Create a client', operationId: 'ClientApi_New' },
  })
  .post('/api/client/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ClientApi_UpdateHeaders,
    body: 'ClientUpdateApiModel',
    response: { 204: t.Void() },
    detail: {
      tags: ['Client'],
      summary: 'Update an existing client',
      operationId: 'ClientApi_Update',
    },
  })
  .get('/api/estimation/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EstimationApi_AllQuery,
    headers: ApiModel.EstimationApi_AllHeaders,
    response: { 200: 'ListResultEstimationDetailsApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: 'Return all estimation for the account',
      operationId: 'EstimationApi_All',
    },
  })
  .post('/api/estimation/changestatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_ChangeStatusHeaders,
    body: 'EstimationChangeStatusApiModel',
    response: { 200: ApiModel.EstimationApi_ChangeStatusResponse200 },
    detail: {
      tags: ['Estimation'],
      summary: 'Change estimation status',
      operationId: 'EstimationApi_ChangeStatus',
    },
  })
  .post('/api/estimation/convert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_ConvertHeaders,
    body: ApiModel.EstimationApi_ConvertBody,
    response: { 200: 'InvoiceFullDetailsApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: 'Convert the estimation to an invoice',
      operationId: 'EstimationApi_Convert',
    },
  })
  .post('/api/estimation/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_DeleteHeaders,
    body: 'EstimationDeleteApiModel',
    response: { 200: ApiModel.EstimationApi_DeleteResponse200 },
    detail: {
      tags: ['Estimation'],
      summary: 'Delete an existing estimation',
      operationId: 'EstimationApi_Delete',
    },
  })
  .get('/api/estimation/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EstimationApi_DetailsQuery,
    headers: ApiModel.EstimationApi_DetailsHeaders,
    response: { 200: 'EstimationFullDetailsApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: 'Return estimation data',
      operationId: 'EstimationApi_Details',
    },
  })
  .post('/api/estimation/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_NewHeaders,
    body: 'EstimationCreateApiModel',
    response: { 200: 'EstimationFullDetailsApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: 'Create an estimation',
      operationId: 'EstimationApi_New',
    },
  })
  .post('/api/estimation/sendtoclient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_SendToClientHeaders,
    body: 'SendEstimationToClientApiModel',
    response: { 200: ApiModel.EstimationApi_SendToClientResponse200 },
    detail: {
      tags: ['Estimation'],
      summary: 'Send the provided estimation to the client',
      operationId: 'EstimationApi_SendToClient',
    },
  })
  .get('/api/estimation/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EstimationApi_StatusQuery,
    headers: ApiModel.EstimationApi_StatusHeaders,
    response: { 200: ApiModel.EstimationApi_StatusResponse200 },
    detail: {
      tags: ['Estimation'],
      summary: 'Retrieve the status of the estimation',
      operationId: 'EstimationApi_Status',
    },
  })
  .post('/api/estimation/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EstimationApi_UpdateHeaders,
    body: 'EstimationUpdateApiModel',
    response: { 200: 'EstimationFullDetailsApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: 'Update an existing estimation',
      operationId: 'EstimationApi_Update',
    },
  })
  .get('/api/estimation/uri', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EstimationApi_UriQuery,
    headers: ApiModel.EstimationApi_UriHeaders,
    response: { 200: 'EstimationUriApiModel' },
    detail: {
      tags: ['Estimation'],
      summary: "Return the unique url to the client's invoice",
      operationId: 'EstimationApi_Uri',
    },
  })
  .get('/api/general/countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GeneralApi_CountriesHeaders,
    response: { 200: ApiModel.GeneralApi_CountriesResponse200 },
    detail: {
      tags: ['General'],
      summary: 'Return all of the platform supported countries',
      operationId: 'GeneralApi_Countries',
    },
  })
  .get('/api/general/currencies', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GeneralApi_CurrenciesHeaders,
    response: { 200: ApiModel.GeneralApi_CurrenciesResponse200 },
    detail: {
      tags: ['General'],
      summary: 'Return all of the platform supported currencies',
      operationId: 'GeneralApi_Currencies',
    },
  })
  .get('/api/general/dateformats', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GeneralApi_DateFormatsHeaders,
    response: { 200: ApiModel.GeneralApi_DateFormatsResponse200 },
    detail: {
      tags: ['General'],
      summary: 'Return all of the platform supported Date Formats',
      operationId: 'GeneralApi_DateFormats',
    },
  })
  .get('/api/general/uilanguages', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GeneralApi_UiLanguagesHeaders,
    response: { 200: ApiModel.GeneralApi_UiLanguagesResponse200 },
    detail: {
      tags: ['General'],
      summary: 'Return all of the platform supported UI languages',
      operationId: 'GeneralApi_UiLanguages',
    },
  })
  .get('/api/invoice/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InvoiceApi_AllQuery,
    headers: ApiModel.InvoiceApi_AllHeaders,
    response: { 200: 'ListResultInvoiceDetailsApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Return all invoices for the account',
      operationId: 'InvoiceApi_All',
    },
  })
  .get('/api/invoice/allcategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiInvoiceAllcategoriesQuery,
    headers: ApiModel.getApiInvoiceAllcategoriesHeaders,
    response: { 200: 'ListResultInvoiceCategoryApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Return all invoice categories for the account',
      operationId: 'getApiInvoiceAllcategories',
    },
  })
  .post('/api/invoice/changestatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_ChangeStatusHeaders,
    body: 'ChangeStatusApiModel',
    response: { 200: ApiModel.InvoiceApi_ChangeStatusResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Change invoice status',
      operationId: 'InvoiceApi_ChangeStatus',
    },
  })
  .post('/api/invoice/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_DeleteHeaders,
    body: 'InvoiceDeleteApiModel',
    response: { 200: ApiModel.InvoiceApi_DeleteResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Delete an existing invoice',
      operationId: 'InvoiceApi_Delete',
    },
  })
  .post('/api/invoice/deletecategory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiInvoiceDeletecategoryHeaders,
    body: 'InvoiceCategoryDeleteApiModel',
    response: { 200: ApiModel.postApiInvoiceDeletecategoryResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Delete an existing invoice category',
      operationId: 'postApiInvoiceDeletecategory',
    },
  })
  .get('/api/invoice/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InvoiceApi_DetailsQuery,
    headers: ApiModel.InvoiceApi_DetailsHeaders,
    response: { 200: 'InvoiceFullDetailsApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Return invoice data',
      operationId: 'InvoiceApi_Details',
    },
  })
  .post('/api/invoice/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_NewHeaders,
    body: 'InvoiceCreateApiModel',
    response: { 200: 'InvoiceFullDetailsApiModel' },
    detail: { tags: ['Invoice'], summary: 'Create an invoice', operationId: 'InvoiceApi_New' },
  })
  .post('/api/invoice/newcategory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiInvoiceNewcategoryHeaders,
    body: 'InvoiceCategoryCreateApiModel',
    response: { 200: 'InvoiceCategoryApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Create an invoice category',
      operationId: 'postApiInvoiceNewcategory',
    },
  })
  .get('/api/invoice/pdf', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InvoiceApi_PdfQuery,
    headers: ApiModel.InvoiceApi_PdfHeaders,
    response: { 200: 'InvoiceUriApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Return the PDF for the invoice',
      operationId: 'InvoiceApi_Pdf',
    },
  })
  .post('/api/invoice/sendtoaccountant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_SendToAccountantHeaders,
    body: 'SendInvoiceToAccountantApiModel',
    response: { 200: ApiModel.InvoiceApi_SendToAccountantResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Send the provided invoice to the accountant',
      operationId: 'InvoiceApi_SendToAccountant',
    },
  })
  .post('/api/invoice/sendtoclient', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_SendToClientHeaders,
    body: 'SendInvoiceToClientApiModel',
    response: { 200: ApiModel.InvoiceApi_SendToClientResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Send the provided invoice to the client',
      operationId: 'InvoiceApi_SendToClient',
    },
  })
  .get('/api/invoice/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InvoiceApi_StatusQuery,
    headers: ApiModel.InvoiceApi_StatusHeaders,
    response: { 200: ApiModel.InvoiceApi_StatusResponse200 },
    detail: {
      tags: ['Invoice'],
      summary: 'Retrieve the status of the invoice',
      operationId: 'InvoiceApi_Status',
    },
  })
  .post('/api/invoice/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InvoiceApi_UpdateHeaders,
    body: 'InvoiceUpdateApiModel',
    response: { 200: 'InvoiceFullDetailsApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Update an existing invoice',
      operationId: 'InvoiceApi_Update',
    },
  })
  .post('/api/invoice/updatecategory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiInvoiceUpdatecategoryHeaders,
    body: 'InvoiceCategoryUpdateApiModel',
    response: { 200: 'InvoiceCategoryApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: 'Update an existing invoice category',
      operationId: 'postApiInvoiceUpdatecategory',
    },
  })
  .get('/api/invoice/uri', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InvoiceApi_UriQuery,
    headers: ApiModel.InvoiceApi_UriHeaders,
    response: { 200: 'InvoiceUriApiModel' },
    detail: {
      tags: ['Invoice'],
      summary: "Return the unique url to the client's invoice",
      operationId: 'InvoiceApi_Uri',
    },
  })
  .get('/api/order/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.OrderApi_AllQuery,
    headers: ApiModel.OrderApi_AllHeaders,
    response: { 200: 'ListResultOrderDetailsApiModel' },
    detail: {
      tags: ['Order'],
      summary: 'Return all orders for the account',
      operationId: 'OrderApi_All',
    },
  })
  .post('/api/order/changeshippingdetails', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.OrderApi_ChangeShippingDetailsQuery,
    headers: ApiModel.OrderApi_ChangeShippingDetailsHeaders,
    body: 'OrderShippingDetailsApiModel',
    response: { 204: t.Void() },
    detail: {
      tags: ['Order'],
      summary: 'Change order shipping details',
      operationId: 'OrderApi_ChangeShippingDetails',
    },
  })
  .post('/api/order/changestatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.OrderApi_ChangeStatusHeaders,
    body: 'ChangeOrderStatusApiModel',
    response: { 204: t.Void() },
    detail: {
      tags: ['Order'],
      summary: 'Change order status',
      operationId: 'OrderApi_ChangeStatus',
    },
  })
  .post('/api/order/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.OrderApi_DeleteHeaders,
    body: 'OrderDeleteApiModel',
    response: { 200: ApiModel.OrderApi_DeleteResponse200 },
    detail: {
      tags: ['Order'],
      summary: 'Delete an existing order',
      operationId: 'OrderApi_Delete',
    },
  })
  .get('/api/order/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.OrderApi_DetailsQuery,
    headers: ApiModel.OrderApi_DetailsHeaders,
    response: { 200: 'OrderFullDetailsApiModel' },
    detail: { tags: ['Order'], summary: 'Return order details', operationId: 'OrderApi_Details' },
  })
  .post('/api/order/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.OrderApi_NewHeaders,
    body: 'OrderCreateApiModel',
    response: { 200: ApiModel.OrderApi_NewResponse200 },
    detail: { tags: ['Order'], summary: 'Create an order', operationId: 'OrderApi_New' },
  })
  .get('/api/payment/supported', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.PaymentApi_SupportedHeaders,
    response: { 200: ApiModel.PaymentApi_SupportedResponse200 },
    detail: {
      tags: ['Payment'],
      summary: 'Return all supported payment gateways (no currencies means all are supported)',
      operationId: 'PaymentApi_Supported',
    },
  })
  .get('/api/paymentlink/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PaymentLinkApi_AllQuery,
    headers: ApiModel.PaymentLinkApi_AllHeaders,
    response: { 200: 'ListResultPaymentLink' },
    detail: {
      tags: ['PaymentLink'],
      summary: 'Create a payment link',
      operationId: 'PaymentLinkApi_All',
    },
  })
  .post('/api/paymentlink/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.PaymentLinkApi_DeleteHeaders,
    body: 'PaymentLink',
    response: { 200: ApiModel.PaymentLinkApi_DeleteResponse200 },
    detail: {
      tags: ['PaymentLink'],
      summary: 'Delete an existing payment link',
      operationId: 'PaymentLinkApi_Delete',
    },
  })
  .post('/api/paymentlink/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.PaymentLinkApi_NewHeaders,
    body: 'PaymentLink',
    response: { 200: ApiModel.PaymentLinkApi_NewResponse200 },
    detail: {
      tags: ['PaymentLink'],
      summary: 'Create a payment link',
      operationId: 'PaymentLinkApi_New',
    },
  })
  .get('/api/paymentlink/uri', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PaymentLinkApi_UriQuery,
    headers: ApiModel.PaymentLinkApi_UriHeaders,
    response: { 200: 'PaymentLinkUriApiModel' },
    detail: {
      tags: ['PaymentLink'],
      summary: "Return the unique url to the client's payment link",
      operationId: 'PaymentLinkApi_Uri',
    },
  })
  .get('/api/product/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ProductApi_AllQuery,
    headers: ApiModel.ProductApi_AllHeaders,
    response: { 200: 'ListResultProductDetailsApiModel' },
    detail: {
      tags: ['Product'],
      summary: 'Return all products for the account',
      operationId: 'ProductApi_All',
    },
  })
  .post('/api/product/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ProductApi_DeleteHeaders,
    body: 'ProductDeleteApiModel',
    response: { 200: ApiModel.ProductApi_DeleteResponse200 },
    detail: {
      tags: ['Product'],
      summary: 'Delete an existing product',
      operationId: 'ProductApi_Delete',
    },
  })
  .get('/api/product/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ProductApi_DetailsQuery,
    headers: ApiModel.ProductApi_DetailsHeaders,
    response: { 200: 'ProductFullDetailsApiModel' },
    detail: {
      tags: ['Product'],
      summary: 'Return product details',
      operationId: 'ProductApi_Details',
    },
  })
  .post('/api/product/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ProductApi_NewHeaders,
    body: 'ProductCreateApiModel',
    response: { 200: ApiModel.ProductApi_NewResponse200 },
    detail: { tags: ['Product'], summary: 'Create a product', operationId: 'ProductApi_New' },
  })
  .post('/api/product/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ProductApi_UpdateHeaders,
    body: 'ProductUpdateApiModel',
    response: { 204: t.Void() },
    detail: {
      tags: ['Product'],
      summary: 'Update an existing product',
      operationId: 'ProductApi_Update',
    },
  })
  .get('/api/tax/all', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.TaxApi_AllHeaders,
    response: { 200: ApiModel.TaxApi_AllResponse200 },
    detail: {
      tags: ['Tax'],
      summary: 'Return all taxes for the account',
      operationId: 'TaxApi_All',
    },
  })
  .post('/api/tax/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.TaxApi_DeleteHeaders,
    body: 'TaxDeleteApiModel',
    response: { 200: ApiModel.TaxApi_DeleteResponse200 },
    detail: { tags: ['Tax'], summary: 'Delete an existing tax', operationId: 'TaxApi_Delete' },
  })
  .post('/api/tax/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.TaxApi_NewHeaders,
    body: 'TaxCreateApiModel',
    response: { 200: ApiModel.TaxApi_NewResponse200 },
    detail: { tags: ['Tax'], summary: 'Create a tax', operationId: 'TaxApi_New' },
  })
  .post('/api/tax/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.TaxApi_UpdateHeaders,
    body: 'TaxUpdateApiModel',
    response: { 204: t.Void() },
    detail: { tags: ['Tax'], summary: 'Update an existing tax', operationId: 'TaxApi_Update' },
  })
  .get('/api/worktype/all', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.WorkTypeApi_AllHeaders,
    response: { 200: ApiModel.WorkTypeApi_AllResponse200 },
    detail: {
      tags: ['WorkType'],
      summary: 'Return all work types for the account',
      operationId: 'WorkTypeApi_All',
    },
  })
  .post('/api/worktype/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.WorkTypeApi_DeleteHeaders,
    body: 'WorkTypeDeleteApiModel',
    response: { 200: ApiModel.WorkTypeApi_DeleteResponse200 },
    detail: {
      tags: ['WorkType'],
      summary: 'Delete an existing work type',
      operationId: 'WorkTypeApi_Delete',
    },
  })
  .get('/api/worktype/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.WorkTypeApi_DetailsQuery,
    headers: ApiModel.WorkTypeApi_DetailsHeaders,
    response: { 200: 'WorkTypeDetailsApiModel' },
    detail: {
      tags: ['WorkType'],
      summary: 'Return work type details',
      operationId: 'WorkTypeApi_Details',
    },
  })
  .post('/api/worktype/new', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.WorkTypeApi_NewHeaders,
    body: 'WorkTypeCreateApiModel',
    response: { 200: ApiModel.WorkTypeApi_NewResponse200 },
    detail: { tags: ['WorkType'], summary: 'Create a work type', operationId: 'WorkTypeApi_New' },
  })
  .get('/api/worktype/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.WorkTypeApi_SearchQuery,
    headers: ApiModel.WorkTypeApi_SearchHeaders,
    response: { 200: ApiModel.WorkTypeApi_SearchResponse200 },
    detail: {
      tags: ['WorkType'],
      summary: 'Return all work types for the account that match the query param',
      operationId: 'WorkTypeApi_Search',
    },
  })
  .post('/api/worktype/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.WorkTypeApi_UpdateHeaders,
    body: 'WorkTypeUpdateApiModel',
    response: { 204: t.Void() },
    detail: {
      tags: ['WorkType'],
      summary: 'Update an existing work type',
      operationId: 'WorkTypeApi_Update',
    },
  })
