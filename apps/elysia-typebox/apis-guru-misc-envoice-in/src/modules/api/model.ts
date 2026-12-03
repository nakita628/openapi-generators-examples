import { t, type UnwrapSchema } from 'elysia'
import {
  ClientDetailsApiModelSchema,
  CountryDetailsApiModelSchema,
  CurrencyDetailsApiModelSchema,
  PaymentGatewayDetailsApiModelSchema,
  TaxDetailsApiModelSchema,
  UILanguageDetailsApiModelSchema,
  WorkTypeDetailsApiModelSchema,
} from '../../components/schemas'

export const ApiModel = {
  ClientApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ClientApi_AllResponse200: t.Array(ClientDetailsApiModelSchema),
  ClientApi_CanDeleteQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ClientApi_CanDeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ClientApi_CanDeleteResponse200: t.Boolean(),
  ClientApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ClientApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ClientApi_DetailsQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ClientApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ClientApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ClientApi_NewResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ClientApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_AllQuery: t.Object({
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  EstimationApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_ChangeStatusHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_ChangeStatusResponse200: t.Boolean(),
  EstimationApi_ConvertHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_ConvertBody: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  EstimationApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  EstimationApi_DetailsQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  EstimationApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_SendToClientHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_SendToClientResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  EstimationApi_StatusQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  EstimationApi_StatusHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_StatusResponse200: t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
    default: undefined,
  }),
  EstimationApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  EstimationApi_UriQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  EstimationApi_UriHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  GeneralApi_CountriesHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  GeneralApi_CountriesResponse200: t.Array(CountryDetailsApiModelSchema),
  GeneralApi_CurrenciesHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  GeneralApi_CurrenciesResponse200: t.Array(CurrencyDetailsApiModelSchema),
  GeneralApi_DateFormatsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  GeneralApi_DateFormatsResponse200: t.Array(t.String()),
  GeneralApi_UiLanguagesHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  GeneralApi_UiLanguagesResponse200: t.Array(UILanguageDetailsApiModelSchema),
  InvoiceApi_AllQuery: t.Object({
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  InvoiceApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  getApiInvoiceAllcategoriesQuery: t.Object({ query: t.Optional(t.String()) }),
  getApiInvoiceAllcategoriesHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_ChangeStatusHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_ChangeStatusResponse200: t.Boolean(),
  InvoiceApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  postApiInvoiceDeletecategoryHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  postApiInvoiceDeletecategoryResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  InvoiceApi_DetailsQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  InvoiceApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  postApiInvoiceNewcategoryHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_PdfQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    signedVersion: t.Optional(t.Boolean()),
  }),
  InvoiceApi_PdfHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_SendToAccountantHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_SendToAccountantResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  InvoiceApi_SendToClientHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_SendToClientResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  InvoiceApi_StatusQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  InvoiceApi_StatusHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_StatusResponse200: t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
    default: undefined,
  }),
  InvoiceApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  postApiInvoiceUpdatecategoryHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  InvoiceApi_UriQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  InvoiceApi_UriHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_AllQuery: t.Object({
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  OrderApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_ChangeShippingDetailsQuery: t.Object({
    orderId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  OrderApi_ChangeShippingDetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_ChangeStatusHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  OrderApi_DetailsQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  OrderApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  OrderApi_NewResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  PaymentApi_SupportedHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  PaymentApi_SupportedResponse200: t.Array(PaymentGatewayDetailsApiModelSchema),
  PaymentLinkApi_AllQuery: t.Object({
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  PaymentLinkApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  PaymentLinkApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  PaymentLinkApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  PaymentLinkApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  PaymentLinkApi_NewResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  PaymentLinkApi_UriQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PaymentLinkApi_UriHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ProductApi_AllQuery: t.Object({
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  ProductApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ProductApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ProductApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ProductApi_DetailsQuery: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ProductApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ProductApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  ProductApi_NewResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  ProductApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  TaxApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  TaxApi_AllResponse200: t.Array(TaxDetailsApiModelSchema),
  TaxApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  TaxApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  TaxApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  TaxApi_NewResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  TaxApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_AllHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_AllResponse200: t.Array(WorkTypeDetailsApiModelSchema),
  WorkTypeApi_DeleteHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_DeleteResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  WorkTypeApi_DetailsQuery: t.Object({
    workTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  WorkTypeApi_DetailsHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_NewHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_NewResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  WorkTypeApi_SearchQuery: t.Object({
    'queryOptions.query': t.Optional(t.String()),
    'queryOptions.orderBy': t.Optional(t.String()),
    'queryOptions.order': t.Optional(t.UnionEnum(['None', 'Asc', 'Desc'], { default: undefined })),
    'queryOptions.page': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'queryOptions.pageSize': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  WorkTypeApi_SearchHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
  WorkTypeApi_SearchResponse200: t.Array(WorkTypeDetailsApiModelSchema),
  WorkTypeApi_UpdateHeaders: t.Object({
    'x-auth-key': t.String({ default: '[authentication key]' }),
    'x-auth-secret': t.String({ default: '[authentication secret]' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
