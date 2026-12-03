import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ACHRelationshipSchema,
  AccountCashInterestPatchSchema,
  AccountConfigurationsSchema,
  AccountCreationRequestSchema,
  AccountDRIPRequestSchema,
  AccountDocumentSchema,
  AccountExtendedSchema,
  AccountFPSLPatchSchema,
  AccountLimitSchema,
  AccountSchema,
  AccountTradingLimitSchema,
  ActivitySchema,
  ActivityTypeFilterSchema,
  AdvancedInstructionsSchema,
  AggregatePositionResponseSchema,
  AgreementSchema,
  AnnouncementSchema,
  AssetEntryRequirementsSchema,
  AssetSchema,
  AuthorizeOAuthTokenResponseSchema,
  BankAdditionalFieldsSchema,
  BankSchema,
  BatchJournalRequestSchema,
  BatchJournalResponseSchema,
  BeneficiarySchema,
  BondStatusSchema,
  CIPDocumentSchema,
  CIPIdentitySchema,
  CIPInfoSchema,
  CIPKYCSchema,
  CIPPhotoSchema,
  CIPProviderSchema,
  CIPWatchlistSchema,
  CommissionTypeSchema,
  ContactSchema,
  CorrespondentLimitSchema,
  CountryInfosSchema,
  CreateAgreementRequestSchema,
  CreateIFTransferRequestSchema,
  CreateJITSettlementRequestSchema,
  CreateJournalRequestSchema,
  CreateSettlementRequestSchema,
  CreateSimulatedIncomingWireRequestSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  DailyTradingLimitSchema,
  DisclosuresSchema,
  DoNotExerciseRequestSchema,
  DoNotExerciseResponseSchema,
  EnabledAssetClassSchema,
  EoDCashInterestReportResponseSchema,
  ExerciseResponseSchema,
  FPSLAnalyticsLoansResponseSchema,
  FPSLTierSchema,
  FeePaymentMethodSchema,
  IPOOfferingListResponseSchema,
  IPOOfferingResponseSchema,
  IdentitySchema,
  InstantFundingSchema,
  InstantFundingStatusSchema,
  IssueOAuthTokenResponseSchema,
  JITLedgerAccountSchema,
  JITReportDownloadURLSchema,
  JITReportTypeSchema,
  JNLCSchema,
  JournalSchema,
  JournalStatusSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  ListAPRTiersResponseSchema,
  ListFPSLLoansResponseSchema,
  ListSortBySchema,
  MLegOrderLegSchema,
  NextPageTokenSchema,
  OAuthTokenRequestSchema,
  OathClientResponseSchema,
  OnfidoSDKOutcomeSchema,
  OptionContractSchema,
  OptionsApprovalResponseSchema,
  OptionsApprovalStatusSchema,
  OptionsApprovalsListSchema,
  OrderClassSchema,
  OrderClosedResponseSchema,
  OrderSchema,
  OrderSideSchema,
  OrderTypeSchema,
  OvercontributedIRAAccountSchema,
  OwnerDocumentUploadRequestSchema,
  PortfolioHistorySchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioRunSchema,
  PortfolioSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightRequestSchema,
  PositionClosedResponseSchema,
  PositionIntentSchema,
  PositionSchema,
  RebalancingConditionsSchema,
  ReportsResponseSchema,
  ReverseBatchJournalRequestSchema,
  SearchVASPsResponseSchema,
  SettlementResponseSchema,
  SettlementsResponseSchema,
  SignedAgreementSchema,
  SimulatedIncomingWireSchema,
  SortOrderSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRedeemResponseSchema,
  TokenizationRequestSchema,
  TradeAccountSchema,
  TradeMarkerSchema,
  TransactionSchema,
  TransferDirectionSchema,
  TransferIRASchema,
  TransferSchema,
  TransferTypeSchema,
  TravelRuleInfoSchema,
  TreasurySubtypeSchema,
  TrustedContactSchema,
  UsCorporatesRespSchema,
  UsTreasuriesRespSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accounts: t.procedure
    .input(
      type({
        'query?': 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': 'string',
        'sort?': "'asc' | 'desc'",
        'entities?':
          "'agreements' | 'contact' | 'disclosures' | 'documents' | 'identity' | 'trading_configurations' | 'trusted_contact'",
      }),
    )
    .output(type(AccountExtendedSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(AccountCreationRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(AccountExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'agreements?': type(AgreementSchema)
          .array()
          .describe(
            'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
          ),
        'allow_instant_ach?': type('boolean').describe(
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
        ),
        'beneficiaries?': type(BeneficiarySchema).array(),
        'cash_interest?': AccountCashInterestPatchSchema,
        'contact?': ContactSchema,
        'disclosures?': DisclosuresSchema,
        'drip?': AccountDRIPRequestSchema,
        'enabled_assets?': type(EnabledAssetClassSchema)
          .array()
          .describe(
            'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
          ),
        'fpsl?': AccountFPSLPatchSchema,
        'identity?': IdentitySchema,
        'primary_account_holder_id?': type('string.uuid').describe(
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
        ),
        'trusted_contact?': TrustedContactSchema,
      }),
    )
    .output(AccountExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdAchRelationships: t.procedure
    .input(type({ account_id: 'string.uuid', 'statuses?': 'string' }))
    .output(type(ACHRelationshipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        account_owner_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bank_account_number: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('In sandbox, this still must be a valid format'),
        bank_account_type: type("'CHECKING' | 'SAVINGS'").describe(
          'Must be `CHECKING` or `SAVINGS`',
        ),
        bank_routing_number: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('In sandbox, this still must be a valid format'),
        'instant?': 'boolean',
        'nickname?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'processor_token?': type('string').describe(
          'If using Plaid, you can specify a Plaid processor token here ',
        ),
      }),
    )
    .output(ACHRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId: t.procedure
    .input(type({ account_id: 'string.uuid', ach_relationship_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdActionsClose: t.procedure
    .input(type({ account_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCip: t.procedure
    .input(type({ account_id: 'string' }))
    .output(CIPInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCip: t.procedure
    .input(
      type({
        account_id: 'string',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document?': CIPDocumentSchema,
        'id?': type('string.uuid').describe('ID of this CIPInfo'),
        'identity?': CIPIdentitySchema,
        'kyc?': CIPKYCSchema,
        'photo?': CIPPhotoSchema,
        'provider_name?': type(CIPProviderSchema)
          .array()
          .describe('List of KYC providers this information came from'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'watchlist?': CIPWatchlistSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocuments: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?':
          "'account_application' | 'account_statement' | 'crypto_account_statement' | 'options_application' | 'tax_statement' | 'trade_confirmation_json' | 'trade_confirmation'",
      }),
    )
    .output(type(AccountDocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsDocumentIdDownload: t.procedure
    .input(type({ account_id: 'string.uuid', document_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdDocumentsUpload: t.procedure
    .input(
      type({ account_id: 'string.uuid', body: type(OwnerDocumentUploadRequestSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownload: t.procedure
    .input(type({ account_id: 'string', document_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdOnfidoSdk: t.procedure
    .input(
      type({
        account_id: 'string',
        outcome: OnfidoSDKOutcomeSchema,
        'reason?': type('string').describe('Any additional information related to the outcome'),
        token: type('string').describe(
          'The SDK token associated with the SDK flow you are updating the outcome for',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdOnfidoSdkTokens: t.procedure
    .input(type({ account_id: 'string.uuid', 'referrer?': 'string', 'platform?': 'string' }))
    .output(type({ 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdOptionsApproval: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'level?': type('1 | 2 | 3').describe(
          'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
      }),
    )
    .output(OptionsApprovalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'status?': "'ACTIVE' | 'INACTIVE'",
        'bank_name?': 'string',
      }),
    )
    .output(type(BankSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        account_number: 'string',
        bank_code: type('string').describe('9-Digit ABA RTN (Routing Number) or BIC'),
        bank_code_type: type("'ABA' | 'BIC'").describe('ABA (Domestic) or BIC (International)'),
        'city?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'country?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'extra_fields?': BankAdditionalFieldsSchema,
        name: type('string').describe('Name of recipient bank'),
        'postal_code?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
        ),
        'state_province?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'street_address?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
      }),
    )
    .output(BankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdRecipientBanksBankId: t.procedure
    .input(type({ account_id: 'string.uuid', bank_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackMint: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'client_account_id?': type('string.uuid').describe(
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
        ),
        'client_external_account_id?': type('string').describe(
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
        ),
        'client_id?': type('string').describe(
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        ),
        'network?': TokenizationNetworkSchema,
        tokenization_request_id: type('string.uuid').describe(
          'Unique identifier of the tokenization request',
        ),
        tx_hash: type('string').describe(
          'Transaction hash of the completed request on the blockchain',
        ),
        'wallet_address?': type('string').describe(
          'The wallet address to receive the tokenized asset',
        ),
      }),
    )
    .output(TokenizationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackRedeem: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'client_account_id?': type('string.uuid').describe(
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
        ),
        'client_external_account_id?': type('string').describe(
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
        ),
        'client_id?': type('string').describe(
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        ),
        issuer_request_id: type('string').describe(
          'Unique identifier of the redemption request set by the issuer',
        ),
        network: TokenizationNetworkSchema,
        qty: type('string').describe(
          'The quantity to convert into the underlying asset. It can be fractional.',
        ),
        token_symbol: type('string').describe('The tokenized asset symbol'),
        tx_hash: type('string').describe(
          'Transaction hash of the completed request on the blockchain',
        ),
        underlying_symbol: type('string').describe('The underlying asset symbol'),
        wallet_address: type('string').describe(
          'The address where the redeemed tokens were originally held',
        ),
      }),
    )
    .output(TokenizationRedeemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationMint: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'client_request_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
          ),
        issuer: TokenizationIssuerSchema,
        network: TokenizationNetworkSchema,
        qty: type('string').describe(
          'The underlying quantity to convert into the tokenized asset. It can be fractional.',
        ),
        underlying_symbol: type('string').describe('The underlying asset symbol'),
        wallet_address: type('string').describe(
          'The wallet address to receive the tokenized asset',
        ),
      }),
    )
    .output(TokenizationMintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequests: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'type?': "'mint' | 'redeem'",
        'status?': "'pending' | 'rejected' | 'completed'",
        'underlying_symbol?': 'string',
        'issuer?': TokenizationIssuerSchema,
        'network?': TokenizationNetworkSchema,
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TokenizationRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId: t.procedure
    .input(type({ account_id: 'string.uuid', tokenization_request_id: 'string.uuid' }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByClientRequestId: t.procedure
    .input(type({ account_id: 'string.uuid', client_request_id: 'string' }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId: t.procedure
    .input(type({ account_id: 'string.uuid', issuer_request_id: 'string' }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransfers: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'direction?': "'INCOMING' | 'OUTGOING'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(TransferSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTransfers: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'additional_information?': type('string | null').describe(
          'Additional details for when type = `wire`',
        ),
        amount: type('string').describe('Must be > 0.00'),
        'bank_id?': type('string.uuid').describe(
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
        ),
        direction: TransferDirectionSchema,
        'fee_payment_method?': FeePaymentMethodSchema,
        'ira?': TransferIRASchema,
        'relationship_id?': type('string.uuid').describe(
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
        ),
        transfer_type: TransferTypeSchema,
      }),
    )
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTransfersTransferId: t.procedure
    .input(type({ account_id: 'string.uuid', transfer_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWallets: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'asset?': 'string',
        'chain?': "'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'",
        'network?': "'ethereum' | 'solana'",
      }),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        address: type('string').describe('The destination wallet address'),
        amount: type('string').describe(
          "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
        ),
        asset: 'string',
        'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
          'Optional chain identifier. The blockchain network used for the withdrawal.',
        ),
      }),
    )
    .output(CryptoTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfersTransferId: t.procedure
    .input(type({ account_id: 'string.uuid', transfer_id: 'string' }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(WhitelistedAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'address?': type('string').describe('The address to be whitelisted'),
        'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
        'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
          'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
        ),
        'travel_rule_info?': TravelRuleInfoSchema,
      }),
    )
    .output(WhitelistedAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(type({ account_id: 'string.uuid', whitelisted_address_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        whitelisted_address_id: 'string.uuid',
        travel_rule_info: TravelRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivities: t.procedure
    .input(
      type({
        'account_id?': 'string.uuid',
        'activity_types?': type(ActivityTypeFilterSchema).array(),
        'category?': "'trade_activity' | 'non_trade_activity'",
        'order_id?': 'string.uuid',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivitiesActivityType: t.procedure
    .input(
      type({
        activity_type: ActivityTypeFilterSchema,
        'account_id?': 'string.uuid',
        'order_id?': 'string.uuid',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIraExcessContributions: t.procedure
    .output(type(OvercontributedIRAAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsOptionsApprovals: t.procedure
    .input(
      type({
        'account_id?': 'string.uuid',
        'requested_level?': type('0 | 1 | 2 | 3').describe(
          'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        'approved_level?': type('0 | 1 | 2 | 3').describe(
          'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        'status?': OptionsApprovalStatusSchema,
        'page_size?': 'number.integer >= 1 & number.integer <= 1000',
        'page_token?': 'string',
      }),
    )
    .output(OptionsApprovalsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsPositions: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(
      type({
        'as_of?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'positions?': type({}),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agreements: t.procedure
    .input(CreateAgreementRequestSchema)
    .output(SignedAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      type({
        'status?': "'active' | 'inactive' | 'all'",
        'asset_class?': "'us_equity' | 'crypto'",
        'attributes?': type(
          "'ptp_no_exception' | 'ptp_with_exception' | 'ipo' | 'has_options' | 'options_late_close' | 'fractional_eh_enabled' | 'overnight_tradable' | 'overnight_halted'",
        ).array(),
      }),
    )
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsSymbolOrAssetId: t.procedure
    .input(type({ symbol_or_asset_id: 'string' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsEntryRequirements: t.procedure
    .input(type({ symbols: 'string' }))
    .output(type(AssetEntryRequirementsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsCorporates: t.procedure
    .input(
      type({
        'bond_status?': BondStatusSchema,
        'isins?': 'string',
        'cusips?': 'string',
        'tickers?': 'string',
      }),
    )
    .output(UsCorporatesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsTreasuries: t.procedure
    .input(
      type({
        'subtype?': TreasurySubtypeSchema,
        'bond_status?': BondStatusSchema,
        'cusips?': 'string',
        'isins?': 'string',
      }),
    )
    .output(UsTreasuriesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Calendar: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_type?': "'TRADING' | 'SETTLEMENT'",
      }),
    )
    .output(LegacyPublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashInterestAprTiers: t.procedure.output(ListAPRTiersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Clock: t.procedure.output(LegacyClockSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CorporateActionsAnnouncements: t.procedure
    .input(
      type({
        ca_types: 'string',
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'symbol?': 'string',
        'cusip?': 'string',
        'date_type?': "'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'",
      }),
    )
    .output(type(AnnouncementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CorporateActionsAnnouncementsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CountryInfo: t.procedure.output(CountryInfosSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EventsAccountsStatus: t.procedure
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': 'number.integer',
        'until_id?': 'number.integer',
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsJournalsStatus: t.procedure
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': 'number.integer',
        'until_id?': 'number.integer',
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsNta: t.procedure
    .input(
      type({
        'id?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': 'number.integer',
        'until_id?': 'number.integer',
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'include_preprocessing?': 'boolean',
        'group_id?': 'string.uuid',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsTransfersStatus: t.procedure
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': 'number.integer',
        'until_id?': 'number.integer',
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslAnalyticsAccountIdLoans: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(FPSLAnalyticsLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslLoans: t.procedure
    .input(
      type({
        'account_id?': 'string.uuid',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_token?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(ListFPSLLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslTiers: t.procedure.output(type(FPSLTierSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFunding: t.procedure
    .input(
      type({
        'sort_by?': ListSortBySchema,
        'sort_order?': SortOrderSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 1',
        'system_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deadline?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': InstantFundingStatusSchema,
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(InstantFundingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFunding: t.procedure
    .input(CreateIFTransferRequestSchema)
    .output(InstantFundingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingInstantFundingId: t.procedure
    .input(type({ instant_funding_id: 'string' }))
    .output(InstantFundingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InstantFundingInstantFundingId: t.procedure
    .input(type({ instant_funding_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingLimits: t.procedure.output(CorrespondentLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFundingLimitsAccounts: t.procedure
    .input(type({ account_numbers: 'string[]' }))
    .output(type(AccountLimitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingReports: t.procedure
    .input(
      type({
        'report_type?': "'summary' | 'detail'",
        'system_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(type(ReportsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlements: t.procedure
    .input(type({ 'statuses?': 'string' }))
    .output(SettlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFundingSettlements: t.procedure
    .input(CreateSettlementRequestSchema)
    .output(SettlementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlementsSettlementId: t.procedure
    .input(type({ settlement_id: 'string.uuid' }))
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Ipos: t.procedure
    .input(
      type({
        'availability?': "'available' | 'not_available' | 'closed'",
        'ticker?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'page_token?': 'string',
      }),
    )
    .output(IPOOfferingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IposOfferingReference: t.procedure
    .input(type({ offering_reference: 'string' }))
    .output(IPOOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlements: t.procedure
    .input(type({ 'statuses?': 'string' }))
    .output(SettlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JitSettlements: t.procedure
    .input(CreateJITSettlementRequestSchema)
    .output(SettlementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlementsSettlementId: t.procedure
    .input(type({ settlement_id: 'string.uuid' }))
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Journals: t.procedure
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': JournalStatusSchema,
        'entry_type?': "'JNLC' | 'JNLS'",
        'to_account?': 'string.uuid',
        'from_account?': 'string.uuid',
        'limit?': 'number.integer',
      }),
    )
    .output(type(JournalSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Journals: t.procedure
    .input(CreateJournalRequestSchema)
    .output(JournalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalsJournalId: t.procedure
    .input(type({ journal_id: 'string.uuid' }))
    .output(JournalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalsJournalId: t.procedure.input(type({ journal_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JournalsBatch: t.procedure
    .input(BatchJournalRequestSchema)
    .output(type(BatchJournalResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsReverseBatch: t.procedure
    .input(ReverseBatchJournalRequestSchema)
    .output(type(JNLCSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthAuthorize: t.procedure
    .input(OAuthTokenRequestSchema)
    .output(AuthorizeOAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OauthClientsClientId: t.procedure
    .input(
      type({
        client_id: 'string.uuid',
        'response_type?': "'code' | 'token'",
        'redirect_uri?': 'string',
        'scope?': 'string',
      }),
    )
    .output(OathClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure
    .input(OAuthTokenRequestSchema)
    .output(IssueOAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContracts: t.procedure
    .input(
      type({
        'underlying_symbols?': 'string',
        'show_deliverables?': 'boolean',
        'status?': "'active' | 'inactive'",
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'root_symbol?': 'string',
        'type?': "'call' | 'put'",
        'style?': "'american' | 'european'",
        'strike_price_gte?': 'number',
        'strike_price_lte?': 'number',
        'page_token?': 'string',
        'limit?': 'number.integer',
        'ppind?': 'boolean',
      }),
    )
    .output(
      type({
        'next_page_token?': NextPageTokenSchema,
        option_contracts: type(OptionContractSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContractsSymbolOrId: t.procedure
    .input(type({ symbol_or_id: 'string' }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfolios: t.procedure
    .input(
      type({
        'name?': 'string',
        'description?': 'string',
        'symbol?': 'string',
        'portfolio_id?': 'string',
        'status?': "'active' | 'inactive' | 'needs_adjustment'",
      }),
    )
    .output(type(PortfolioSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingPortfolios: t.procedure
    .input(
      type({
        'cooldown_days?': type('number.integer').describe(
          'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
        ),
        'description?': type('string').describe('Text to describe portfolio'),
        'name?': type('string').describe('Name of portfolio'),
        'rebalance_conditions?': type(RebalancingConditionsSchema)
          .array()
          .describe('Rebalancing conditions for portfolio'),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe(
            'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
          ),
      }),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(type({ portfolio_id: 'string' }))
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(type({ portfolio_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(
      type({
        portfolio_id: 'string',
        'cooldown_days?': type('number.integer').describe(
          'Used to update portfolio cooldown days.',
        ),
        'description?': type('string').describe('Used to update portfolio description.'),
        'name?': type('string').describe('Used to update portfolio name.'),
        'rebalance_conditions?': type(RebalancingConditionsSchema)
          .array()
          .describe(
            "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
          ),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe('Used to update portfolio weights.'),
      }),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRuns: t.procedure
    .input(
      type({
        'account_id?': 'string',
        'status?': 'string',
        'type?': 'string',
        'page_token?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(
      type({
        next_page_token: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
        ),
        runs: type(PortfolioRunSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingRuns: t.procedure
    .input(
      type({
        account_id: type('string.uuid').describe('The account to create the run for.'),
        'amount?': type('string | number | null').describe(
          'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
        ),
        type: type("'full_rebalance' | 'invest_cash'").describe(
          'The kind of rebalance run to create.',
        ),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe(
            "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRunsRunId: t.procedure
    .input(type({ run_id: 'string' }))
    .output(PortfolioRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingRunsRunId: t.procedure.input(type({ run_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RebalancingSubscriptions: t.procedure
    .input(
      type({
        'account_id?': 'string',
        'portfolio_id?': 'string',
        'page_token?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(
      type({
        next_page_token: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
        ),
        subscriptions: type(PortfolioSubscriptionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingSubscriptions: t.procedure
    .input(
      type({
        'account_id?': type('string').describe(
          'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
        ),
        'portfolio_id?': type('string').describe('Portfolio ID. Portfolio must be active'),
        'trade_marker?': TradeMarkerSchema.describe(
          "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
        ),
      }),
    )
    .output(PortfolioSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(PortfolioSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscription_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodAggregatePositions: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'symbols?': 'string',
        'firm_accounts?': 'string',
      }),
    )
    .output(type(AggregatePositionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodCashInterest: t.procedure
    .input(
      type({
        'account_id?': 'string.uuid',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'page_size?': 'number.integer >= 1 & number.integer <= 10000',
        'page_token?': 'string',
      }),
    )
    .output(EoDCashInterestReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodPositions: t.procedure
    .input(
      type({
        'account_id?': 'string.uuid',
        'asset?': 'string',
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_token?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The date of the snapshot in the 'YYYY-MM-DD' format."),
        'next_page_token?': NextPageTokenSchema,
        'positions?': type({ '[string]': type(PositionSchema).array() }).describe(
          'A detailed map of account IDs to their respective positions.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestingIncomingWires: t.procedure
    .input(CreateSimulatedIncomingWireRequestSchema)
    .output(SimulatedIncomingWireSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccount: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(TradeAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdAccountConfigurations: t.procedure
    .input(
      type({
        account_id: 'string',
        'disable_overnight_trading?': type('boolean').describe(
          'If true, overnight trading is disabled.',
        ),
        'fractional_trading?': type('boolean').describe(
          'If true, account is able to participate in fractional trading',
        ),
        'max_margin_multiplier?': type('string').describe(
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
        ),
        'max_options_trading_level?': type('0 | 1 | 2 | 3').describe(
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
        'no_shorting?': type('boolean').describe('If true, account becomes long-only mode.'),
        'ptp_no_exception_entry?': type('boolean').describe(
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
        ),
        'suspend_trade?': type('boolean').describe('If true, new orders are blocked.'),
        'trade_confirm_email?': type("'all' | 'none'").describe(
          'all or none. If none, emails for order fills are not sent.',
        ),
      }),
    )
    .output(AccountConfigurationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccountPortfolioHistory: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'period?': 'string',
        'timeframe?': PortfolioHistoryTimeframeSchema,
        'intraday_reporting?': "'market_hours' | 'extended_hours' | 'continuous'",
        'start?': 'string',
        'pnl_reset?': "'no_reset' | 'per_day'",
        'end?': 'string',
        'extended_hours?': 'string',
        'cashflow_types?': 'string',
      }),
    )
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdLimits: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountTradingLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'status?': "'open' | 'closed' | 'all'",
        'limit?': 'number.integer',
        'asset_class?': type("'us_equity' | 'us_option' | 'crypto' | 'all'").array(),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'nested?': 'boolean',
        'symbols?': 'string',
        'qty_above?': 'string',
        'qty_below?': 'string',
        'subtag?': 'string',
      }),
    )
    .output(type(OrderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'advanced_instructions?': AdvancedInstructionsSchema,
        'client_order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
          ),
        'commission?': type('string').describe('The commission you want to collect from the user.'),
        'commission_bps?': type('string').describe(
          '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
        ),
        'commission_type?': CommissionTypeSchema,
        'extended_hours?': type('boolean').describe(
          'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
        ),
        'instructions?': 'string',
        'legs?': type(type(MLegOrderLegSchema).array())
          .and(type('unknown[] <= 4'))
          .describe('list of order legs (<= 4)'),
        'limit_price?': type('string').describe(
          'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
        ),
        'notional?': type('string').describe(
          'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
        ),
        'order_class?': OrderClassSchema,
        'position_intent?': PositionIntentSchema,
        'qty?': type('string').describe(
          '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
        ),
        'side?': OrderSideSchema,
        'source?': 'string',
        'stop_loss?': type({ 'limit_price?': 'string', 'stop_price?': 'string' }).describe(
          'Takes in a string/number values for stop_price and limit_price',
        ),
        'stop_price?': type('string').describe('Required if type is stop or stop_limit'),
        'subtag?': 'string',
        'swap_fee_bps?': 'string',
        'symbol?': type('string').describe(
          'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
        ),
        'take_profit?': type({ 'limit_price?': 'string' }).describe(
          'Takes in a string/number value for limit_price',
        ),
        time_in_force: TimeInForceSchema,
        'trail_percent?': type('string').describe(
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        ),
        'trail_price?': type('string').describe(
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        ),
        type: OrderTypeSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrders: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(type(OrderClosedResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(type({ account_id: 'string.uuid', order_id: 'string.uuid' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(type({ account_id: 'string.uuid', order_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        order_id: 'string.uuid',
        'advanced_instructions?': AdvancedInstructionsSchema,
        'client_order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
          ),
        'limit_price?': type('string').describe(
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        ),
        'notional?': type('string').describe(
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        ),
        'qty?': type('string').describe(
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
        ),
        'stop_price?': type('string').describe(
          "Required if original order's `type` field was stop or stop_limit",
        ),
        'time_in_force?': TimeInForceSchema,
        'trail?': type('string').describe('The new value of the trail_price or trail_percent'),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrdersEstimation: t.procedure
    .input(
      type({
        account_id: 'string',
        'notional?': 'string',
        'side?': OrderSideSchema,
        'swap_fee_bps?': 'number.integer',
        'symbol?': 'string',
        'time_in_force?': TimeInForceSchema,
        'type?': OrderTypeSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersByClientOrderId: t.procedure
    .input(type({ account_id: 'string.uuid', client_order_id: 'string' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositions: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(type(PositionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositions: t.procedure
    .input(type({ account_id: 'string.uuid', 'cancel_orders?': 'boolean' }))
    .output(type(PositionClosedResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(type({ account_id: 'string.uuid', symbol_or_asset_id: 'string' }))
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        symbol_or_asset_id: 'string',
        'qty?': 'string',
        'percentage?': 'string',
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        symbol_or_contract_id: 'string.uuid',
        body: DoNotExerciseRequestSchema,
      }),
    )
    .output(DoNotExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        symbol_or_contract_id: 'string.uuid',
        'commission?': type('string').describe(
          'The commission you want to collect from the user. (notional amount)',
        ),
        'qty?': type('string').describe(
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
        ),
      }),
    )
    .output(ExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(type(WatchlistWithoutAssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        name: type('string').describe('The watchlist name'),
        symbols: type('string[]').describe(
          'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        watchlist_id: 'string.uuid',
        name: type('string').describe('The watchlist name'),
        symbols: type('string[]').describe(
          'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        watchlist_id: 'string.uuid',
        'symbol?': type('string').describe(
          'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol: t.procedure
    .input(type({ account_id: 'string', watchlist_id: 'string', symbol: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgerIdBalances: t.procedure
    .input(
      type({
        ledger_id: 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'activity_amount?': type('string').describe(
          'The number of transactions related to the ledger during the specified date range ',
        ),
        'ending_balance?': type('string').describe('Ledger balance at the end of the date range'),
        'id?': type('string').describe('The ledger ID'),
        'ledger_name?': type('string').describe('The ledger name'),
        'ledger_no?': type('string').describe('The ledger account number'),
        'starting_balance?': type('string').describe(
          'Ledger balance at the beginning of the date range',
        ),
        'transactions?': type(TransactionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgers: t.procedure.output(type(JITLedgerAccountSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitLimits: t.procedure.output(DailyTradingLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitReports: t.procedure
    .input(
      type({
        report_type: JITReportTypeSchema,
        system_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'asset_class?': "'us_equity' | 'crypto'",
        'response_type?': "'inline' | 'download_url'",
      }),
    )
    .output(JITReportDownloadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsFeesEstimate: t.procedure
    .input(
      type({
        'asset?': 'string',
        'from_address?': 'string',
        'to_address?': 'string',
        'amount?': 'string',
      }),
    )
    .output(type({ 'fee?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsTravelRuleVasps: t.procedure
    .input(
      type({
        'q?': 'string',
        'emailDomain?': 'string',
        'chainalysisName?': 'string',
        'fields?': 'string',
        'page?': 'number.integer >= 0',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'order?': type('string').and(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
        'includeSubsidiaryVASPs?': 'boolean',
      }),
    )
    .output(SearchVASPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
