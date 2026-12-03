import { t } from 'elysia'
import {
  AccountIdSchema,
  AuthorisationIdSchema,
  AuthorizationSchema,
  BasketIdSchema,
  ConsentIdSchema,
  PaymentIdSchema,
  TransactionIdSchema,
} from './schemas'

export const AuthorizationParamsSchema = AuthorizationSchema

export const DigestParamsSchema = t.String()

export const PSUAcceptParamsSchema = t.String()

export const PSUAcceptCharsetParamsSchema = t.String()

export const PSUAcceptEncodingParamsSchema = t.String()

export const PSUAcceptLanguageParamsSchema = t.String()

export const PSUCorporateIDParamsSchema = t.String()

export const PSUCorporateIDTypeParamsSchema = t.String()

export const PSUDeviceIDParamsSchema = t.String()

export const PSUGeoLocationParamsSchema = t.String({
  pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}',
})

export const PSUHttpMethodParamsSchema = t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], {
  default: undefined,
})

export const PSUIDParamsSchema = t.String()

export const PSUIDTypeParamsSchema = t.String()

export const PSUIPAddressConditionalForAisParamsSchema = t.String({ format: 'ipv4' })

export const PSUIPAddressMandatoryParamsSchema = t.String({ format: 'ipv4' })

export const PSUIPAddressOptionalParamsSchema = t.String({ format: 'ipv4' })

export const PSUIPPortParamsSchema = t.String()

export const PSUUserAgentParamsSchema = t.String()

export const SignatureParamsSchema = t.String()

export const TPPBrandLoggingInformationParamsSchema = t.String()

export const TPPExplicitAuthorisationPreferredParamsSchema = t.Boolean()

export const TPPNokRedirectURIParamsSchema = t.String({ format: 'uri' })

export const TPPNotificationContentPreferredParamsSchema = t.String()

export const TPPNotificationURIParamsSchema = t.String()

export const TPPRedirectPreferredParamsSchema = t.Boolean()

export const TPPRedirectURIParamsSchema = t.String({ format: 'uri' })

export const TPPRejectionNoFundsPreferredParamsSchema = t.Boolean()

export const TPPSignatureCertificateParamsSchema = t.String({ format: 'byte' })

export const XRequestIDParamsSchema = t.String()

export const AccountIdParamsSchema = AccountIdSchema

export const AuthorisationIdParamsSchema = AuthorisationIdSchema

export const BasketIdPATHParamsSchema = BasketIdSchema

export const BookingStatusParamsSchema = t.UnionEnum(['information', 'booked', 'pending', 'both'], {
  default: undefined,
})

export const ConsentIdHEADERMandatoryParamsSchema = ConsentIdSchema

export const ConsentIdHEADEROptionalParamsSchema = ConsentIdSchema

export const ConsentIdPATHParamsSchema = ConsentIdSchema

export const DateFromParamsSchema = t.Date()

export const DateToParamsSchema = t.Date()

export const DeltaListParamsSchema = t.Boolean()

export const EntryReferenceFromParamsSchema = t.String()

export const PaymentIdParamsSchema = PaymentIdSchema

export const PaymentProductParamsSchema = t.UnionEnum(
  [
    'domestic-swiss-credit-transfers-isr',
    'domestic-swiss-credit-transfers',
    'domestic-swiss-credit-transfers-qr',
    'domestic-swiss-foreign-credit-transfers',
    'swiss-sepa-credit-transfers',
    'swiss-cross-border-credit-transfers',
    'pain.001-sepa-credit-transfers',
    'pain.001-cross-border-credit-transfers',
    'pain.001-swiss-six-credit-transfers',
  ],
  { default: undefined },
)

export const PaymentServiceParamsSchema = t.UnionEnum(
  ['payments', 'bulk-payments', 'periodic-payments'],
  { default: undefined },
)

export const TransactionIdParamsSchema = TransactionIdSchema

export const WithBalanceQueryParamsSchema = t.Boolean()
