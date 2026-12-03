import { t } from 'elysia'
import {
  FileSchema,
  OBErrorResponse1Schema,
  OBReadAccount6Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadConsentResponse1Schema,
  OBReadDirectDebit2Schema,
  OBReadOffer1Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadProduct2Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from './schemas'

export const _200AccountAccessConsentsConsentIdReadResponseSchema = OBReadConsentResponse1Schema

export const _200AccountsAccountIdBalancesReadResponseSchema = OBReadBalance1Schema

export const _200AccountsAccountIdBeneficiariesReadResponseSchema = OBReadBeneficiary5Schema

export const _200AccountsAccountIdDirectDebitsReadResponseSchema = OBReadDirectDebit2Schema

export const _200AccountsAccountIdOffersReadResponseSchema = OBReadOffer1Schema

export const _200AccountsAccountIdPartiesReadResponseSchema = OBReadParty3Schema

export const _200AccountsAccountIdPartyReadResponseSchema = OBReadParty2Schema

export const _200AccountsAccountIdProductReadResponseSchema = OBReadProduct2Schema

export const _200AccountsAccountIdReadResponseSchema = OBReadAccount6Schema

export const _200AccountsAccountIdScheduledPaymentsReadResponseSchema =
  OBReadScheduledPayment3Schema

export const _200AccountsAccountIdStandingOrdersReadResponseSchema = OBReadStandingOrder6Schema

export const _200AccountsAccountIdStatementsReadResponseSchema = OBReadStatement2Schema

export const _200AccountsAccountIdStatementsStatementIdFileReadResponseSchema = FileSchema

export const _200AccountsAccountIdStatementsStatementIdReadResponseSchema = OBReadStatement2Schema

export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponseSchema =
  OBReadTransaction6Schema

export const _200AccountsAccountIdTransactionsReadResponseSchema = OBReadTransaction6Schema

export const _200AccountsReadResponseSchema = OBReadAccount6Schema

export const _200BalancesReadResponseSchema = OBReadBalance1Schema

export const _200BeneficiariesReadResponseSchema = OBReadBeneficiary5Schema

export const _200DirectDebitsReadResponseSchema = OBReadDirectDebit2Schema

export const _200OffersReadResponseSchema = OBReadOffer1Schema

export const _200PartyReadResponseSchema = OBReadParty2Schema

export const _200ProductsReadResponseSchema = OBReadProduct2Schema

export const _200ScheduledPaymentsReadResponseSchema = OBReadScheduledPayment3Schema

export const _200StandingOrdersReadResponseSchema = OBReadStandingOrder6Schema

export const _200StatementsReadResponseSchema = OBReadStatement2Schema

export const _200TransactionsReadResponseSchema = OBReadTransaction6Schema

export const _201AccountAccessConsentsCreatedResponseSchema = OBReadConsentResponse1Schema

export const _204AccountAccessConsentsConsentIdDeletedResponseSchema = t.Void()

export const _400ErrorResponseSchema = OBErrorResponse1Schema

export const _401ErrorResponseSchema = t.Void()

export const _403ErrorResponseSchema = OBErrorResponse1Schema

export const _404ErrorResponseSchema = t.Void()

export const _405ErrorResponseSchema = t.Void()

export const _406ErrorResponseSchema = t.Void()

export const _415ErrorResponseSchema = t.Void()

export const _429ErrorResponseSchema = t.Void()

export const _500ErrorResponseSchema = OBErrorResponse1Schema
