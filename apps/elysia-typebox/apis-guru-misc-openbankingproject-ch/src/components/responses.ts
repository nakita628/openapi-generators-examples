import { t } from 'elysia'
import {
  AccountDetailsSchema,
  AccountListSchema,
  AuthorisationConfirmationResponseSchema,
  AuthorisationsSchema,
  BulkPaymentInitiationWithStatusResponseSchema,
  CardAccountDetailsSchema,
  CardAccountListSchema,
  CardAccountsTransactionsResponse200Schema,
  ConsentInformationResponse200JsonSchema,
  ConsentStatusResponse200Schema,
  ConsentsResponse201Schema,
  Error400NGAISSchema,
  Error400NGPISSchema,
  Error400NGSBSSchema,
  Error401NGAISSchema,
  Error401NGPIISSchema,
  Error401NGPISSchema,
  Error401NGSBSSchema,
  Error403NGAISSchema,
  Error403NGPIISSchema,
  Error403NGPISSchema,
  Error403NGSBSSchema,
  Error404NGAISSchema,
  Error404NGPIISSchema,
  Error404NGPISSchema,
  Error404NGSBSSchema,
  Error405NGAISSchema,
  Error405NGPIISSchema,
  Error405NGPISCANCSchema,
  Error405NGPISSchema,
  Error405NGSBSSchema,
  Error406NGAISSchema,
  Error409NGAISSchema,
  Error409NGPIISSchema,
  Error409NGPISSchema,
  Error409NGSBSSchema,
  Error429NGAISSchema,
  FundsAvailableSchema,
  PaymentInitationRequestResponse201Schema,
  PaymentInitiationCancelResponse202Schema,
  PaymentInitiationStatusResponse200JsonSchema,
  PaymentInitiationWithStatusResponseSchema,
  PeriodicPaymentInitiationWithStatusResponseSchema,
  ReadAccountBalanceResponse200Schema,
  ReadCardAccountBalanceResponse200Schema,
  ScaStatusResponseSchema,
  SelectPsuAuthenticationMethodResponseSchema,
  SigningBasketResponse200Schema,
  SigningBasketResponse201Schema,
  SigningBasketStatusResponse200Schema,
  StartScaprocessResponseSchema,
  TransactionDetailsBodySchema,
  TransactionsResponse200JsonSchema,
  UpdatePsuAuthenticationResponseSchema,
  UpdatePsuIdenticationResponseSchema,
} from './schemas'

export const BADREQUEST400AISResponseSchema = Error400NGAISSchema

export const BADREQUEST400PIISResponseSchema = Error400NGAISSchema

export const BADREQUEST400PISResponseSchema = Error400NGPISSchema

export const BADREQUEST400SBSResponseSchema = Error400NGSBSSchema

export const CONFLICT409AISResponseSchema = Error409NGAISSchema

export const CONFLICT409PIISResponseSchema = Error409NGPIISSchema

export const CONFLICT409PISResponseSchema = Error409NGPISSchema

export const CONFLICT409SBSResponseSchema = Error409NGSBSSchema

export const CREATED201ConsentsResponseSchema = ConsentsResponse201Schema

export const CREATED201PaymentInitiationResponseSchema = PaymentInitationRequestResponse201Schema

export const CREATED201SigningBasketResponseSchema = SigningBasketResponse201Schema

export const CREATED201StartScaProcessResponseSchema = StartScaprocessResponseSchema

export const FORBIDDEN403AISResponseSchema = Error403NGAISSchema

export const FORBIDDEN403PIISResponseSchema = Error403NGPIISSchema

export const FORBIDDEN403PISResponseSchema = Error403NGPISSchema

export const FORBIDDEN403SBSResponseSchema = Error403NGSBSSchema

export const INTERNALSERVERERROR500AISResponseSchema = t.Void()

export const INTERNALSERVERERROR500PIISResponseSchema = t.Void()

export const INTERNALSERVERERROR500PISResponseSchema = t.Void()

export const INTERNALSERVERERROR500SBSResponseSchema = t.Void()

export const METHODNOTALLOWED405AISResponseSchema = Error405NGAISSchema

export const METHODNOTALLOWED405PIISResponseSchema = Error405NGPIISSchema

export const METHODNOTALLOWED405PISResponseSchema = Error405NGPISSchema

export const METHODNOTALLOWED405PISCANCResponseSchema = Error405NGPISCANCSchema

export const METHODNOTALLOWED405SBSResponseSchema = Error405NGSBSSchema

export const NOTACCEPTABLE406AISResponseSchema = Error406NGAISSchema

export const NOTACCEPTABLE406PIISResponseSchema = t.Void()

export const NOTACCEPTABLE406PISResponseSchema = t.Void()

export const NOTACCEPTABLE406SBSResponseSchema = t.Void()

export const NOTFOUND404AISResponseSchema = Error404NGAISSchema

export const NOTFOUND404PIISResponseSchema = Error404NGPIISSchema

export const NOTFOUND404PISResponseSchema = Error404NGPISSchema

export const NOTFOUND404SBSResponseSchema = Error404NGSBSSchema

export const NOCONTENT204ConsentsResponseSchema = t.Void()

export const NOCONTENT204PaymentInitiationCancelResponseSchema = t.Void()

export const NOCONTENT204SigningBasketResponseSchema = t.Void()

export const OK200AccountDetailsResponseSchema = t.Object({ account: AccountDetailsSchema })

export const OK200AccountListResponseSchema = AccountListSchema

export const OK200AccountsTransactionsResponseSchema = TransactionsResponse200JsonSchema

export const OK200AuthorisationsResponseSchema = AuthorisationsSchema

export const OK200BalancesResponseSchema = ReadAccountBalanceResponse200Schema

export const OK200CardAccountBalancesResponseSchema = ReadCardAccountBalanceResponse200Schema

export const OK200CardAccountDetailsResponseSchema = t.Object({
  cardAccount: CardAccountDetailsSchema,
})

export const OK200CardAccountListResponseSchema = CardAccountListSchema

export const OK200CardAccountsTransactionsResponseSchema = CardAccountsTransactionsResponse200Schema

export const OK200ConfirmationOfFundsResponseSchema = t.Object(
  { fundsAvailable: FundsAvailableSchema },
  {
    description:
      'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
  },
)

export const OK200ConsentInformationResponseSchema = ConsentInformationResponse200JsonSchema

export const OK200ConsentStatusResponseSchema = ConsentStatusResponse200Schema

export const OK200GetSigningBasketResponseSchema = SigningBasketResponse200Schema

export const OK200PaymentInitiationInformationResponseSchema = t.Union([
  PaymentInitiationWithStatusResponseSchema,
  PeriodicPaymentInitiationWithStatusResponseSchema,
  BulkPaymentInitiationWithStatusResponseSchema,
])

export const OK200PaymentInitiationStatusResponseSchema =
  PaymentInitiationStatusResponse200JsonSchema

export const OK200ScaStatusResponseSchema = ScaStatusResponseSchema

export const OK200SigningBasketStatusResponseSchema = SigningBasketStatusResponse200Schema

export const OK200TransactionDetailsResponseSchema = t.Object({
  transactionsDetails: TransactionDetailsBodySchema,
})

export const OK200UpdatePsuDataResponseSchema = t.Union([
  UpdatePsuIdenticationResponseSchema,
  UpdatePsuAuthenticationResponseSchema,
  SelectPsuAuthenticationMethodResponseSchema,
  ScaStatusResponseSchema,
  AuthorisationConfirmationResponseSchema,
])

export const RECEIVED202PaymentInitiationCancelResponseSchema =
  PaymentInitiationCancelResponse202Schema

export const REQUESTTIMEOUT408AISResponseSchema = t.Void()

export const REQUESTTIMEOUT408PIISResponseSchema = t.Void()

export const REQUESTTIMEOUT408PISResponseSchema = t.Void()

export const REQUESTTIMEOUT408SBSResponseSchema = t.Void()

export const SERVICEUNAVAILABLE503AISResponseSchema = t.Void()

export const SERVICEUNAVAILABLE503PIISResponseSchema = t.Void()

export const SERVICEUNAVAILABLE503PISResponseSchema = t.Void()

export const SERVICEUNAVAILABLE503SBSResponseSchema = t.Void()

export const TOOMANYREQUESTS429AISResponseSchema = Error429NGAISSchema

export const TOOMANYREQUESTS429PIISResponseSchema = t.Void()

export const TOOMANYREQUESTS429PISResponseSchema = t.Void()

export const TOOMANYREQUESTS429SBSResponseSchema = t.Void()

export const UNAUTHORIZED401AISResponseSchema = Error401NGAISSchema

export const UNAUTHORIZED401PIISResponseSchema = Error401NGPIISSchema

export const UNAUTHORIZED401PISResponseSchema = Error401NGPISSchema

export const UNAUTHORIZED401SBSResponseSchema = Error401NGSBSSchema

export const UNSUPPORTEDMEDIATYPE415AISResponseSchema = t.Void()

export const UNSUPPORTEDMEDIATYPE415PIISResponseSchema = t.Void()

export const UNSUPPORTEDMEDIATYPE415PISResponseSchema = t.Void()

export const UNSUPPORTEDMEDIATYPE415SBSResponseSchema = t.Void()
