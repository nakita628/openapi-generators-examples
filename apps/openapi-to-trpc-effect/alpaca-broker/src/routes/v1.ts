import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          entities: Schema.optionalKey(
            Schema.Literals([
              'agreements',
              'contact',
              'disclosures',
              'documents',
              'identity',
              'trading_configurations',
              'trusted_contact',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountExtendedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCreationRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountExtendedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          agreements: Schema.optionalKey(
            Schema.Array(AgreementSchema).annotate({
              description:
                'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
            }),
          ),
          allow_instant_ach: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
            }),
          ),
          beneficiaries: Schema.optionalKey(Schema.Array(BeneficiarySchema)),
          cash_interest: Schema.optionalKey(AccountCashInterestPatchSchema),
          contact: Schema.optionalKey(ContactSchema),
          disclosures: Schema.optionalKey(DisclosuresSchema),
          drip: Schema.optionalKey(AccountDRIPRequestSchema),
          enabled_assets: Schema.optionalKey(
            Schema.Array(EnabledAssetClassSchema).annotate({
              description:
                'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
            }),
          ),
          fpsl: Schema.optionalKey(AccountFPSLPatchSchema),
          identity: Schema.optionalKey(IdentitySchema),
          primary_account_holder_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
            }),
          ),
          trusted_contact: Schema.optionalKey(TrustedContactSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          statuses: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ACHRelationshipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          account_owner_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          bank_account_number: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'In sandbox, this still must be a valid format' }),
          bank_account_type: Schema.Literals(['CHECKING', 'SAVINGS']).annotate({
            description: 'Must be `CHECKING` or `SAVINGS`',
          }),
          bank_routing_number: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'In sandbox, this still must be a valid format' }),
          instant: Schema.optionalKey(Schema.Boolean),
          nickname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          processor_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If using Plaid, you can specify a Plaid processor token here ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ACHRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          ach_relationship_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdActionsClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCip: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CIPInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          document: Schema.optionalKey(CIPDocumentSchema),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of this CIPInfo' }),
          ),
          identity: Schema.optionalKey(CIPIdentitySchema),
          kyc: Schema.optionalKey(CIPKYCSchema),
          photo: Schema.optionalKey(CIPPhotoSchema),
          provider_name: Schema.optionalKey(
            Schema.Array(CIPProviderSchema).annotate({
              description: 'List of KYC providers this information came from',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          watchlist: Schema.optionalKey(CIPWatchlistSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'account_application',
              'account_statement',
              'crypto_account_statement',
              'options_application',
              'tax_statement',
              'trade_confirmation_json',
              'trade_confirmation',
            ]).annotate({ jsonSchemaExamples: ['account_statement'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountDocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsDocumentIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdDocumentsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          body: Schema.Array(OwnerDocumentUploadRequestSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, document_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdOnfidoSdk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          outcome: OnfidoSDKOutcomeSchema,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Any additional information related to the outcome',
            }),
          ),
          token: Schema.String.annotate({
            description:
              'The SDK token associated with the SDK flow you are updating the outcome for',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdOnfidoSdkTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          referrer: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdOptionsApproval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          level: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
              jsonSchemaExamples: [3],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptionsApprovalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({ jsonSchemaExamples: ['ACTIVE'] }),
          ),
          bank_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BankSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          account_number: Schema.String,
          bank_code: Schema.String.annotate({
            description: '9-Digit ABA RTN (Routing Number) or BIC',
          }),
          bank_code_type: Schema.Literals(['ABA', 'BIC']).annotate({
            description: 'ABA (Domestic) or BIC (International)',
          }),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only for international banks, ie if bank_code_type = BIC',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only for international banks, ie if bank_code_type = BIC',
            }),
          ),
          extra_fields: Schema.optionalKey(BankAdditionalFieldsSchema),
          name: Schema.String.annotate({ description: 'Name of recipient bank' }),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
            }),
          ),
          state_province: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only for international banks, ie if bank_code_type = BIC',
            }),
          ),
          street_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only for international banks, ie if bank_code_type = BIC',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdRecipientBanksBankId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          bank_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackMint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          client_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
            }),
          ),
          client_external_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
              jsonSchemaDeprecated: true,
            }),
          ),
          network: Schema.optionalKey(TokenizationNetworkSchema),
          tokenization_request_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the tokenization request',
          }),
          tx_hash: Schema.String.annotate({
            description: 'Transaction hash of the completed request on the blockchain',
          }),
          wallet_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The wallet address to receive the tokenized asset',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          client_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
            }),
          ),
          client_external_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
              jsonSchemaDeprecated: true,
            }),
          ),
          issuer_request_id: Schema.String.annotate({
            description: 'Unique identifier of the redemption request set by the issuer',
          }),
          network: TokenizationNetworkSchema,
          qty: Schema.String.annotate({
            description: 'The quantity to convert into the underlying asset. It can be fractional.',
          }),
          token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
          tx_hash: Schema.String.annotate({
            description: 'Transaction hash of the completed request on the blockchain',
          }),
          underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
          wallet_address: Schema.String.annotate({
            description: 'The address where the redeemed tokens were originally held',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRedeemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationMint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          client_request_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
            }),
          ),
          issuer: TokenizationIssuerSchema,
          network: TokenizationNetworkSchema,
          qty: Schema.String.annotate({
            description:
              'The underlying quantity to convert into the tokenized asset. It can be fractional.',
          }),
          underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
          wallet_address: Schema.String.annotate({
            description: 'The wallet address to receive the tokenized asset',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationMintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          type: Schema.optionalKey(Schema.Literals(['mint', 'redeem'])),
          status: Schema.optionalKey(Schema.Literals(['pending', 'rejected', 'completed'])),
          underlying_symbol: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(TokenizationIssuerSchema),
          network: Schema.optionalKey(TokenizationNetworkSchema),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenizationRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          tokenization_request_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByClientRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          client_request_id: Schema.String.annotate({
            jsonSchemaExamples: ['ap-request-2025-11-04-001'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          issuer_request_id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEF123'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          direction: Schema.optionalKey(Schema.Literals(['INCOMING', 'OUTGOING'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          additional_information: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Additional details for when type = `wire`',
            }),
          ),
          amount: Schema.String.annotate({ description: 'Must be > 0.00' }),
          bank_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
            }),
          ),
          direction: TransferDirectionSchema,
          fee_payment_method: Schema.optionalKey(FeePaymentMethodSchema),
          ira: Schema.optionalKey(TransferIRASchema),
          relationship_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
            }),
          ),
          transfer_type: TransferTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTransfersTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          transfer_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWallets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          asset: Schema.optionalKey(Schema.String),
          chain: Schema.optionalKey(Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])),
          network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoWalletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          address: Schema.String.annotate({ description: 'The destination wallet address' }),
          amount: Schema.String.annotate({
            description:
              "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
          }),
          asset: Schema.String,
          chain: Schema.optionalKey(
            Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
              description:
                'Optional chain identifier. The blockchain network used for the withdrawal.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfersTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          transfer_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistedAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The address to be whitelisted' }),
          ),
          asset: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Symbol of underlying asset for the whitelisted address',
            }),
          ),
          chain: Schema.optionalKey(
            Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
              description:
                'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
            }),
          ),
          travel_rule_info: Schema.optionalKey(TravelRuleInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistedAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          whitelisted_address_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          whitelisted_address_id: Schema.String.check(Schema.isUUID()),
          travel_rule_info: TravelRuleInfoSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          activity_types: Schema.optionalKey(Schema.Array(ActivityTypeFilterSchema)),
          category: Schema.optionalKey(Schema.Literals(['trade_activity', 'non_trade_activity'])),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivitiesActivityType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_type: ActivityTypeFilterSchema,
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIraExcessContributions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OvercontributedIRAAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsOptionsApprovals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
            }),
          ),
          requested_level: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3]).annotate({
              description:
                'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
              jsonSchemaExamples: [3],
            }),
          ),
          approved_level: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3]).annotate({
              description:
                'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
              jsonSchemaExamples: [3],
            }),
          ),
          status: Schema.optionalKey(OptionsApprovalStatusSchema),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptionsApprovalsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          as_of: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          positions: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agreements: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(SignedAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'inactive', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ jsonSchemaExamples: ['all'] }),
          asset_class: Schema.Literals(['us_equity', 'crypto'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('us_equity')))
            .annotate({ jsonSchemaExamples: ['us_equity'] }),
          attributes: Schema.Array(
            Schema.Literals([
              'ptp_no_exception',
              'ptp_with_exception',
              'ipo',
              'has_options',
              'options_late_close',
              'fractional_eh_enabled',
              'overnight_tradable',
              'overnight_halted',
            ]),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsSymbolOrAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsEntryRequirements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetEntryRequirementsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsCorporates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bond_status: Schema.optionalKey(BondStatusSchema),
          isins: Schema.optionalKey(Schema.String),
          cusips: Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsCorporatesRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsTreasuries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subtype: Schema.optionalKey(TreasurySubtypeSchema),
          bond_status: Schema.optionalKey(BondStatusSchema),
          cusips: Schema.optionalKey(Schema.String),
          isins: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsTreasuriesRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Calendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_type: Schema.optionalKey(Schema.Literals(['TRADING', 'SETTLEMENT'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegacyPublicCalendarRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashInterestAprTiers: t.procedure
    .output(Schema.toStandardSchemaV1(ListAPRTiersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Clock: t.procedure.output(Schema.toStandardSchemaV1(LegacyClockSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CorporateActionsAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ca_types: Schema.String,
          since: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          symbol: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          date_type: Schema.optionalKey(
            Schema.Literals(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AnnouncementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CorporateActionsAnnouncementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountryInfo: t.procedure.output(Schema.toStandardSchemaV1(CountryInfosSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EventsAccountsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          until_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsJournalsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          until_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsNta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          until_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          include_preprocessing: Schema.optionalKey(Schema.Boolean),
          group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsTransfersStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          until_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslAnalyticsAccountIdLoans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FPSLAnalyticsLoansResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslLoans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFPSLLoansResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslTiers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FPSLTierSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFunding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(ListSortBySchema),
          sort_order: Schema.optionalKey(SortOrderSchema),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          system_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          deadline: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(InstantFundingStatusSchema),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InstantFundingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFunding: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIFTransferRequestSchema))
    .output(Schema.toStandardSchemaV1(InstantFundingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingInstantFundingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(InstantFundingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InstantFundingInstantFundingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingLimits: t.procedure
    .output(Schema.toStandardSchemaV1(CorrespondentLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingLimitsAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_numbers: Schema.Array(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountLimitSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.optionalKey(Schema.Literals(['summary', 'detail'])),
          system_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReportsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(SettlementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFundingSettlements: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSettlementRequestSchema))
    .output(Schema.toStandardSchemaV1(SettlementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlementsSettlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettlementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Ipos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          availability: Schema.optionalKey(
            Schema.Literals(['available', 'not_available', 'closed']),
          ),
          ticker: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPOOfferingListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IposOfferingReference: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offering_reference: Schema.String })))
    .output(Schema.toStandardSchemaV1(IPOOfferingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(SettlementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JitSettlements: t.procedure
    .input(Schema.toStandardSchemaV1(CreateJITSettlementRequestSchema))
    .output(Schema.toStandardSchemaV1(SettlementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlementsSettlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettlementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Journals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(JournalStatusSchema),
          entry_type: Schema.optionalKey(Schema.Literals(['JNLC', 'JNLS'])),
          to_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          from_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JournalSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Journals: t.procedure
    .input(Schema.toStandardSchemaV1(CreateJournalRequestSchema))
    .output(Schema.toStandardSchemaV1(JournalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalsJournalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalsJournalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchJournalRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchJournalResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsReverseBatch: t.procedure
    .input(Schema.toStandardSchemaV1(ReverseBatchJournalRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(JNLCSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthAuthorize: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthorizeOAuthTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OauthClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.check(Schema.isUUID()),
          response_type: Schema.optionalKey(
            Schema.Literals(['code', 'token']).annotate({ jsonSchemaExamples: ['token'] }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/authorize'] }),
          ),
          scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['general'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OathClientResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueOAuthTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlying_symbols: Schema.optionalKey(Schema.String),
          show_deliverables: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          root_symbol: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
          style: Schema.optionalKey(Schema.Literals(['american', 'european'])),
          strike_price_gte: Schema.optionalKey(Schema.Number),
          strike_price_lte: Schema.optionalKey(Schema.Number),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ppind: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(NextPageTokenSchema),
          option_contracts: Schema.Array(OptionContractSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContractsSymbolOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OptionContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfolios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          symbol: Schema.optionalKey(Schema.String),
          portfolio_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive', 'needs_adjustment'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingPortfolios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cooldown_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Text to describe portfolio' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of portfolio' })),
          rebalance_conditions: Schema.optionalKey(
            Schema.Array(RebalancingConditionsSchema).annotate({
              description: 'Rebalancing conditions for portfolio',
            }),
          ),
          weights: Schema.optionalKey(
            Schema.Array(PortfolioWeightRequestSchema).annotate({
              description:
                'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String,
          cooldown_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Used to update portfolio cooldown days.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to update portfolio description.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Used to update portfolio name.' }),
          ),
          rebalance_conditions: Schema.optionalKey(
            Schema.Array(RebalancingConditionsSchema).annotate({
              description:
                "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
            }),
          ),
          weights: Schema.optionalKey(
            Schema.Array(PortfolioWeightRequestSchema).annotate({
              description: 'Used to update portfolio weights.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          page_token: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [100] }),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
            description:
              'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
            jsonSchemaExamples: [100],
          }),
          runs: Schema.Array(PortfolioRunSchema).annotate({
            jsonSchemaExamples: [
              [
                {
                  account_id: '4db36989-6565-4011-9126-39fe6b3d9bf6',
                  id: '0f9e8a7b-1c2d-4e3f-9a0b-1c2d3e4f5a6b',
                  initiated_from: 'api',
                  portfolio_id: '9b2c1d4e-8f7a-4c3b-9d2e-1f0a8b7c6d5e',
                  status: 'COMPLETED_SUCCESS',
                  type: 'full_rebalance',
                  updated_at: '2025-01-15T16:30:00Z',
                },
              ],
            ],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The account to create the run for.',
          }),
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.String, Schema.Number])).annotate({
              description:
                'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
            }),
          ),
          type: Schema.Literals(['full_rebalance', 'invest_cash']).annotate({
            description: 'The kind of rebalance run to create.',
          }),
          weights: Schema.optionalKey(
            Schema.Array(PortfolioWeightRequestSchema).annotate({
              description:
                "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRunsRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PortfolioRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingRunsRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          portfolio_id: Schema.optionalKey(Schema.String),
          page_token: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [100] }),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
            description:
              'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
            jsonSchemaExamples: [100],
          }),
          subscriptions: Schema.Array(PortfolioSubscriptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
            }),
          ),
          portfolio_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Portfolio ID. Portfolio must be active' }),
          ),
          trade_marker: TradeMarkerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('discretionary')),
          ).annotate({
            description:
              "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PortfolioSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodAggregatePositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          symbols: Schema.optionalKey(Schema.String),
          firm_accounts: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AggregatePositionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodCashInterest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoDCashInterestReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          asset: Schema.optionalKey(Schema.String),
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The date of the snapshot in the 'YYYY-MM-DD' format." }),
          ),
          next_page_token: Schema.optionalKey(NextPageTokenSchema),
          positions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(PositionSchema)).annotate({
              description: 'A detailed map of account IDs to their respective positions.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestingIncomingWires: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSimulatedIncomingWireRequestSchema))
    .output(Schema.toStandardSchemaV1(SimulatedIncomingWireSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TradeAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdAccountConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          disable_overnight_trading: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, overnight trading is disabled.' }),
          ),
          fractional_trading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, account is able to participate in fractional trading',
            }),
          ),
          max_margin_multiplier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
            }),
          ),
          max_options_trading_level: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3]).annotate({
              description:
                'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
            }),
          ),
          no_shorting: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, account becomes long-only mode.' }),
          ),
          ptp_no_exception_entry: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
            }),
          ),
          suspend_trade: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, new orders are blocked.' }),
          ),
          trade_confirm_email: Schema.optionalKey(
            Schema.Literals(['all', 'none']).annotate({
              description: 'all or none. If none, emails for order fills are not sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountConfigurationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccountPortfolioHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          period: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
          ),
          timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
          intraday_reporting: Schema.Literals([
            'market_hours',
            'extended_hours',
            'continuous',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('market_hours'))),
          start: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('per_day')),
          ),
          end: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          extended_hours: Schema.optionalKey(Schema.String),
          cashflow_types: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdLimits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountTradingLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'all'])),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [500] }),
          ),
          asset_class: Schema.optionalKey(
            Schema.Array(Schema.Literals(['us_equity', 'us_option', 'crypto', 'all'])),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          nested: Schema.optionalKey(Schema.Boolean),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AAPL,TSLA,MSFT'] }),
          ),
          qty_above: Schema.optionalKey(Schema.String),
          qty_below: Schema.optionalKey(Schema.String),
          subtag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
          client_order_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
              jsonSchemaExamples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'],
            }),
          ),
          commission: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The commission you want to collect from the user.',
              jsonSchemaExamples: ['1.0'],
            }),
          ),
          commission_bps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
              jsonSchemaExamples: ['10'],
              jsonSchemaDeprecated: true,
            }),
          ),
          commission_type: Schema.optionalKey(CommissionTypeSchema),
          extended_hours: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
              jsonSchemaExamples: [false],
            }),
          ),
          instructions: Schema.optionalKey(Schema.String),
          legs: Schema.optionalKey(
            Schema.Array(MLegOrderLegSchema)
              .check(Schema.isMaxLength(4))
              .annotate({ description: 'list of order legs (<= 4)' }),
          ),
          limit_price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          notional: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
              jsonSchemaExamples: ['3'],
            }),
          ),
          order_class: Schema.optionalKey(OrderClassSchema),
          position_intent: Schema.optionalKey(PositionIntentSchema),
          qty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
              jsonSchemaExamples: ['4.124'],
            }),
          ),
          side: Schema.optionalKey(OrderSideSchema),
          source: Schema.optionalKey(Schema.String),
          stop_loss: Schema.optionalKey(
            Schema.Struct({
              limit_price: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3.14'] }),
              ),
              stop_price: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3.14'] }),
              ),
            }).annotate({
              description: 'Takes in a string/number values for stop_price and limit_price',
            }),
          ),
          stop_price: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required if type is stop or stop_limit',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          subtag: Schema.optionalKey(Schema.String),
          swap_fee_bps: Schema.optionalKey(Schema.String),
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
          take_profit: Schema.optionalKey(
            Schema.Struct({
              limit_price: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3.14'] }),
              ),
            }).annotate({ description: 'Takes in a string/number value for limit_price' }),
          ),
          time_in_force: TimeInForceSchema,
          trail_percent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If type is trailing_stop, then one of trail_price or trail_percent is required',
              jsonSchemaExamples: ['5.0'],
            }),
          ),
          trail_price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If type is trailing_stop, then one of trail_price or trail_percent is required',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          type: OrderTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderClosedResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
          advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
          client_order_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
              jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
            }),
          ),
          limit_price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          notional: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
              jsonSchemaExamples: ['750'],
            }),
          ),
          qty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
              jsonSchemaExamples: ['4'],
            }),
          ),
          stop_price: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required if original order's `type` field was stop or stop_limit",
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          time_in_force: Schema.optionalKey(TimeInForceSchema),
          trail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new value of the trail_price or trail_percent',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrdersEstimation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          notional: Schema.optionalKey(Schema.String),
          side: Schema.optionalKey(OrderSideSchema),
          swap_fee_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          symbol: Schema.optionalKey(Schema.String),
          time_in_force: Schema.optionalKey(TimeInForceSchema),
          type: Schema.optionalKey(OrderTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersByClientOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          client_order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PositionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          cancel_orders: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PositionClosedResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_asset_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_asset_id: Schema.String,
          qty: Schema.optionalKey(Schema.String),
          percentage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
          body: DoNotExerciseRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DoNotExerciseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
          commission: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The commission you want to collect from the user. (notional amount)',
              jsonSchemaExamples: ['0.25'],
            }),
          ),
          qty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of contracts to exercise. If not provided, all contracts will be exercised.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExerciseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchlistWithoutAssetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'The watchlist name' }),
          symbols: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'],
            }),
          ).annotate({
            description:
              'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'The watchlist name' }),
          symbols: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'],
            }),
          ).annotate({
            description:
              'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          watchlist_id: Schema.String,
          symbol: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgerIdBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_id: Schema.String,
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_amount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of transactions related to the ledger during the specified date range ',
            }),
          ),
          ending_balance: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ledger balance at the end of the date range' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger ID' })),
          ledger_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ledger name' }),
          ),
          ledger_no: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ledger account number' }),
          ),
          starting_balance: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Ledger balance at the beginning of the date range',
            }),
          ),
          transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JITLedgerAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLimits: t.procedure
    .output(Schema.toStandardSchemaV1(DailyTradingLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: JITReportTypeSchema,
          system_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          asset_class: Schema.optionalKey(Schema.Literals(['us_equity', 'crypto'])),
          response_type: Schema.Literals(['inline', 'download_url']).pipe(
            Schema.withDecodingDefault(Effect.succeed('inline')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JITReportDownloadURLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsFeesEstimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          to_address: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ fee: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsTravelRuleVasps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          emailDomain: Schema.optionalKey(Schema.String),
          chainalysisName: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          order: Schema.String.check(
            Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('name:ASC')))
            .annotate({ jsonSchemaExamples: ['name:ASC'] }),
          includeSubsidiaryVASPs: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchVASPsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
