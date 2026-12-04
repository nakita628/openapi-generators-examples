import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountV2Schema,
  CreditorAccountSchema,
  CreditorAccountWriteRequestSchema,
  CreditorAccountWriteSchema,
  EndUserAgreementRequestSchema,
  EndUserAgreementSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentReadSchema,
  PaymentWriteRequestSchema,
  PaymentWriteSchema,
  RequisitionV2RequestSchema,
  RequisitionV2Schema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2AccountsPremiumIdTransactions: t.procedure
    .input(
      type({
        'country?': 'string',
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        id: type('string.uuid').describe('A UUID string identifying this account.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsId: t.procedure
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') }))
    .output(AccountV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdBalances: t.procedure
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdDetails: t.procedure
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdTransactions: t.procedure
    .input(
      type({
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        id: type('string.uuid').describe('A UUID string identifying this account.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduser: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'offset?': 'number.integer >= 1' }))
    .output(PaginatedEndUserAgreementListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AgreementsEnduser: t.procedure
    .input(EndUserAgreementRequestSchema)
    .output(EndUserAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduserId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EndUserAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgreementsEnduserId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AgreementsEnduserIdAccept: t.procedure
    .input(type({ id: 'string.uuid', ip_address: 'string', user_agent: 'string' }))
    .output(EndUserAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Institutions: t.procedure
    .input(type({ 'country?': 'string', 'payments_enabled?': 'string' }))
    .output(type(IntegrationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2InstitutionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Payments: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'offset?': 'number.integer >= 1' }))
    .output(PaginatedPaymentReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Payments: t.procedure
    .input(PaymentWriteRequestSchema)
    .output(PaymentWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsAccount: t.procedure.output(type(CreditorAccountSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PaymentsCreditors: t.procedure
    .input(
      type({
        'account?': 'string',
        'address_country?': 'string',
        'agent?': 'string',
        'currency?': 'string',
        'limit?': 'number.integer >= 1',
        'name?': 'string',
        'offset?': 'number.integer >= 1',
        'type?': 'string',
      }),
    )
    .output(PaginatedCreditorAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PaymentsCreditors: t.procedure
    .input(CreditorAccountWriteRequestSchema)
    .output(CreditorAccountWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsCreditorsId: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(CreditorAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsCreditorsId: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsFieldsInstitutionId: t.procedure
    .input(type({ institution_id: 'string' }))
    .output(type({ '[string]': 'unknown' }).describe('Unspecified response body'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsId: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(PaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsId: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(type({ '[string]': 'unknown' }).describe('Unspecified response body'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requisitions: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'offset?': 'number.integer >= 1' }))
    .output(PaginatedRequisitionV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requisitions: t.procedure
    .input(RequisitionV2RequestSchema)
    .output(SpectacularRequisitionV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequisitionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(RequisitionV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RequisitionsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2TokenNew: t.procedure
    .input(JWTObtainPairRequestSchema)
    .output(SpectacularJWTObtainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokenRefresh: t.procedure
    .input(JWTRefreshRequestSchema)
    .output(SpectacularJWTRefreshSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
