import { t, type UnwrapSchema } from 'elysia'
import { CreditorAccountSchema, IntegrationSchema } from '../../components/schemas'

export const ApiModel = {
  retrieveAccountTransactionsV2Params: t.Object({
    id: t.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
  }),
  retrieveAccountTransactionsV2Query: t.Object({
    country: t.Optional(t.String()),
    date_from: t.Optional(t.Date()),
    date_to: t.Optional(t.Date()),
  }),
  retrieveAccountTransactionsV2Response400: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response401: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response403: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response404: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response409: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response429: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response500: t.Record(t.String(), t.Unknown()),
  retrieveAccountTransactionsV2Response503: t.Record(t.String(), t.Unknown()),
  retrieveAccountMetadataParams: t.Object({
    id: t.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
  }),
  retrieveAccountMetadataResponse401: t.Record(t.String(), t.Unknown()),
  retrieveAccountMetadataResponse403: t.Record(t.String(), t.Unknown()),
  retrieveAccountMetadataResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveParams: t.Object({
    id: t.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
  }),
  accounts_balances_retrieveResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse409: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse429: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse500: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_balances_retrieveResponse503: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveParams: t.Object({
    id: t.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
  }),
  accounts_details_retrieveResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse409: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse429: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse500: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_details_retrieveResponse503: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveParams: t.Object({
    id: t.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
  }),
  accounts_transactions_retrieveQuery: t.Object({
    date_from: t.Optional(t.Date()),
    date_to: t.Optional(t.Date()),
  }),
  accounts_transactions_retrieveResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse409: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse429: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse500: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  accounts_transactions_retrieveResponse503: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllEUAsForAnEndUserV2Query: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  retrieveAllEUAsForAnEndUserV2Response401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllEUAsForAnEndUserV2Response403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllEUAsForAnEndUserV2Response404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createEUAV2Response400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createEUAV2Response401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createEUAV2Response403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveEUAByIdV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveEUAByIdV2Response400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveEUAByIdV2Response401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveEUAByIdV2Response403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveEUAByIdV2Response404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteEUAByIdV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteEUAByIdV2Response400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteEUAByIdV2Response401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteEUAByIdV2Response403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteEUAByIdV2Response404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  acceptEUAParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  acceptEUAResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  acceptEUAResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  acceptEUAResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  acceptEUAResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  acceptEUAResponse405: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllSupportedInstitutionsInAGivenCountryQuery: t.Object({
    country: t.Optional(t.String()),
    payments_enabled: t.Optional(t.String()),
  }),
  retrieveAllSupportedInstitutionsInAGivenCountryResponse200: t.Array(IntegrationSchema),
  retrieveAllSupportedInstitutionsInAGivenCountryResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllSupportedInstitutionsInAGivenCountryResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllSupportedInstitutionsInAGivenCountryResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllSupportedInstitutionsInAGivenCountryResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveInstitutionParams: t.Object({ id: t.String() }),
  retrieveInstitutionResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveInstitutionResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveInstitutionResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listPaymentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  listPaymentsResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listPaymentsResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listPaymentsResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createPaymentResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createPaymentResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  createPaymentResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllPaymentCreditorAccountsResponse200: t.Array(CreditorAccountSchema),
  retrieveAllPaymentCreditorAccountsResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllPaymentCreditorAccountsResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllPaymentCreditorAccountsResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  payments_creditors_listQuery: t.Object({
    account: t.Optional(t.String()),
    address_country: t.Optional(t.String()),
    agent: t.Optional(t.String()),
    currency: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    type: t.Optional(t.String()),
  }),
  payments_creditors_retrieveParams: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique entry ID' }),
  }),
  payments_creditors_destroyParams: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique entry ID' }),
  }),
  listMinimumRequiredFieldsForInstitutionParams: t.Object({ institution_id: t.String() }),
  listMinimumRequiredFieldsForInstitutionResponse200: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listMinimumRequiredFieldsForInstitutionResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listMinimumRequiredFieldsForInstitutionResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  listMinimumRequiredFieldsForInstitutionResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrievePaymentParams: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique entry ID' }),
  }),
  retrievePaymentResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrievePaymentResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrievePaymentResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrievePaymentResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentParams: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique entry ID' }),
  }),
  deletePeriodicPaymentResponse200: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deletePeriodicPaymentResponse409: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllRequisitionsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  retrieveAllRequisitionsResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllRequisitionsResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllRequisitionsResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  retrieveAllRequisitionsResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionCreatedResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionCreatedResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionCreatedResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionCreatedResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  requisitionByIdResponse400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionByIdResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionByIdResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  requisitionByIdResponse404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteRequisitionByIdV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteRequisitionByIdV2Response400: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteRequisitionByIdV2Response401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteRequisitionByIdV2Response403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  deleteRequisitionByIdV2Response404: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  JWTObtainResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  JWTObtainResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  JWTRefreshResponse401: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
  JWTRefreshResponse403: t.Record(t.String(), t.Unknown(), {
    description: 'Unspecified response body',
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
