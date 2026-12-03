import { t, type UnwrapSchema } from 'elysia'
import {
  ACHRelationshipSchema,
  AccountDocumentSchema,
  AccountExtendedSchema,
  AccountLimitSchema,
  ActivitySchema,
  AggregatePositionResponseSchema,
  AnnouncementSchema,
  AssetSchema,
  AssetEntryRequirementsSchema,
  BankSchema,
  BatchJournalResponseSchema,
  ErrorSchema,
  FPSLTierSchema,
  InstantFundingSchema,
  JITLedgerAccountSchema,
  JNLCSchema,
  JournalSchema,
  NextPageTokenSchema,
  OnfidoSDKOutcomeSchema,
  OptionContractSchema,
  OrderSchema,
  OrderClosedResponseSchema,
  OrderSideSchema,
  OrderTypeSchema,
  OvercontributedIRAAccountSchema,
  OwnerDocumentUploadRequestSchema,
  PortfolioSchema,
  PortfolioRunSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightRequestSchema,
  PositionSchema,
  PositionClosedResponseSchema,
  RebalancingConditionsSchema,
  ReportsResponseSchema,
  TimeInForceSchema,
  TokenizationRequestSchema,
  TradeMarkerSchema,
  TransactionSchema,
  TransferSchema,
  TravelRuleInfoSchema,
  UnexpectedErrorSchema,
  WatchlistWithoutAssetSchema,
} from '../../components/schemas'

export const V1Model = {
  getAllAccountsQuery: t.Object({
    query: t.Optional(t.String()),
    created_after: t.Optional(t.Date()),
    created_before: t.Optional(t.Date()),
    status: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    entities: t.Optional(
      t.UnionEnum(
        [
          'agreements',
          'contact',
          'disclosures',
          'documents',
          'identity',
          'trading_configurations',
          'trusted_contact',
        ],
        { default: undefined },
      ),
    ),
  }),
  getAllAccountsResponse200: t.Array(AccountExtendedSchema),
  getAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  patchAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  patchAccountResponse400: t.String(),
  patchAccountResponse422: t.String(),
  getAccountACHRelationshipsParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getAccountACHRelationshipsQuery: t.Object({ statuses: t.Optional(t.String()) }),
  getAccountACHRelationshipsResponse200: t.Array(ACHRelationshipSchema),
  createACHRelationshipForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  deleteACHRelationshipFromAccountParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    ach_relationship_id: t.String({ format: 'uuid' }),
  }),
  postV1AccountsAccountIdActionsCloseParams: t.Object({ account_id: t.String() }),
  getV1AccountsAccountIdCipParams: t.Object({ account_id: t.String() }),
  postV1AccountsAccountIdCipParams: t.Object({ account_id: t.String() }),
  getDocsForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getDocsForAccountQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    type: t.Optional(
      t.UnionEnum(
        [
          'account_application',
          'account_statement',
          'crypto_account_statement',
          'options_application',
          'tax_statement',
          'trade_confirmation_json',
          'trade_confirmation',
        ],
        { example: 'account_statement', default: undefined },
      ),
    ),
  }),
  getDocsForAccountResponse200: t.Array(AccountDocumentSchema),
  getDocsForAccountResponse404: t.String(),
  downloadDocFromAccountParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    document_id: t.String({ format: 'uuid' }),
  }),
  uploadDocToAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  uploadDocToAccountBody: t.Array(OwnerDocumentUploadRequestSchema),
  uploadDocToAccountResponse400: t.String(),
  uploadDocToAccountResponse404: t.String(),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadParams: t.Object({
    account_id: t.String(),
    document_id: t.String(),
  }),
  patchV1AccountsAccountIdOnfidoSdkParams: t.Object({ account_id: t.String() }),
  patchV1AccountsAccountIdOnfidoSdkBody: t.Object({
    outcome: OnfidoSDKOutcomeSchema,
    reason: t.Optional(
      t.String({ description: 'Any additional information related to the outcome' }),
    ),
    token: t.String({
      description: 'The SDK token associated with the SDK flow you are updating the outcome for',
    }),
  }),
  getV1AccountsAccountIdOnfidoSdkTokensParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
  }),
  getV1AccountsAccountIdOnfidoSdkTokensQuery: t.Object({
    referrer: t.Optional(t.String()),
    platform: t.Optional(t.String()),
  }),
  getV1AccountsAccountIdOnfidoSdkTokensResponse200: t.Object({ token: t.Optional(t.String()) }),
  requestOptionsForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getRecipientBanksParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getRecipientBanksQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], { example: 'ACTIVE', default: undefined }),
    ),
    bank_name: t.Optional(t.String()),
  }),
  getRecipientBanksResponse200: t.Array(BankSchema),
  createRecipientBankParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  deleteRecipientBankParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    bank_id: t.String({ format: 'uuid' }),
  }),
  postTokenizationCallbackMintParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  postTokenizationRedeemParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  postTokenizationRedeemHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 128 })),
  }),
  postTokenizationMintBrokerParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  postTokenizationMintBrokerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 128 })),
  }),
  getTokenizationRequestsBrokerParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getTokenizationRequestsBrokerQuery: t.Object({
    type: t.Optional(t.UnionEnum(['mint', 'redeem'], { default: undefined })),
    status: t.Optional(t.UnionEnum(['pending', 'rejected', 'completed'], { default: undefined })),
    underlying_symbol: t.Optional(t.String()),
    issuer: t.Optional(
      t.UnionEnum(['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks'], {
        example: 'xstocks',
        title: 'TokenizationIssuer',
        description: "The tokenized asset's issuer",
        default: undefined,
      }),
    ),
    network: t.Optional(
      t.UnionEnum(
        [
          'arbitrum',
          'base',
          'binance',
          'cronos',
          'ethereum',
          'hypercore',
          'hyperevm',
          'mantle',
          'robinhood',
          'solana',
          'ton',
          'tron',
        ],
        {
          example: 'solana',
          title: 'TokenizationNetwork',
          description: "The token's blockchain network",
          default: undefined,
        },
      ),
    ),
    after: t.Optional(t.Date({ example: '2025-09-30T18:38:01.942282Z' })),
    before: t.Optional(t.Date({ example: '2025-09-30T18:38:01.942282Z' })),
  }),
  getTokenizationRequestsBrokerResponse200: t.Array(TokenizationRequestSchema),
  getTokenizationRequestByIDBrokerParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    tokenization_request_id: t.String({ format: 'uuid' }),
  }),
  getTokenizationRequestByClientRequestIDBrokerParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
  }),
  getTokenizationRequestByClientRequestIDBrokerQuery: t.Object({
    client_request_id: t.String({ example: 'ap-request-2025-11-04-001' }),
  }),
  getTokenizationRequestByIssuerRequestIDBrokerParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
  }),
  getTokenizationRequestByIssuerRequestIDBrokerQuery: t.Object({
    issuer_request_id: t.String({ example: 'ABCDEF123' }),
  }),
  getTransfersForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getTransfersForAccountQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['INCOMING', 'OUTGOING'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getTransfersForAccountResponse200: t.Array(TransferSchema),
  createTransferForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  createTransferForAccountHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 36 })),
  }),
  deleteTransferParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    transfer_id: t.String({ format: 'uuid' }),
  }),
  listCryptoFundingWalletsParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  listCryptoFundingWalletsQuery: t.Object({
    asset: t.Optional(t.String()),
    chain: t.Optional(t.UnionEnum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'], { default: undefined })),
    network: t.Optional(t.UnionEnum(['ethereum', 'solana'], { default: undefined })),
  }),
  listCryptoFundingTransfersParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  createCryptoTransferForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getCryptoFundingTransferParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    transfer_id: t.String(),
  }),
  listWhitelistedAddressParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  createWhitelistedAddressParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  createWhitelistedAddressBody: t.Object({
    address: t.Optional(t.String({ description: 'The address to be whitelisted' })),
    asset: t.Optional(
      t.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
    ),
    chain: t.Optional(
      t.UnionEnum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'], {
        description:
          'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
        default: undefined,
      }),
    ),
    travel_rule_info: t.Optional(TravelRuleInfoSchema),
  }),
  deleteWhitelistedAddressParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    whitelisted_address_id: t.String(),
  }),
  updateWhitelistedAddressTravelRuleInfoParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    whitelisted_address_id: t.String({ format: 'uuid' }),
  }),
  getAccountActivitiesQuery: t.Object({
    account_id: t.Optional(t.String({ format: 'uuid' })),
    activity_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ACATC',
            'ACATS',
            'ALLOC',
            'CFEE',
            'CGD',
            'CIL',
            'CSD',
            'CSR',
            'CSW',
            'DIV',
            'DIVCGL',
            'DIVCGS',
            'DIVFEE',
            'DIVFT',
            'DIVNRA',
            'DIVROC',
            'DIVTW',
            'DIVTXEX',
            'DIVWH',
            'DVF',
            'ECEXP',
            'EXTRD',
            'FEE',
            'FIMAT',
            'FXCNV',
            'FXTRD',
            'INT',
            'INTNRA',
            'INTTW',
            'INVPNL',
            'JNL',
            'JNLC',
            'JNLS',
            'MA',
            'MEM',
            'NC',
            'OCT',
            'OPASN',
            'OPCA',
            'OPCSH',
            'OPEXC',
            'OPEXP',
            'OPTRD',
            'PTC',
            'PTR',
            'REO',
            'REORG',
            'SC',
            'SPIN',
            'SPLIT',
            'SUB',
            'SWP',
            'TRD',
            'VOF',
            'WH',
            'FOPT',
            'FILL',
            'MISC',
            'TRANS',
          ],
          {
            title: 'ActivityTypeFilter',
            description:
              'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
            default: undefined,
          },
        ),
      ),
    ),
    category: t.Optional(
      t.UnionEnum(['trade_activity', 'non_trade_activity'], { default: undefined }),
    ),
    order_id: t.Optional(
      t.String({ format: 'uuid', example: 'fe060a1b-5b45-4eba-ba46-c3a3345d8255' }),
    ),
    date: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page_token: t.Optional(t.String()),
  }),
  getAccountActivitiesResponse200: t.Array(ActivitySchema),
  getAccountActivitiesByTypeParams: t.Object({
    activity_type: t.UnionEnum(
      [
        'ACATC',
        'ACATS',
        'ALLOC',
        'CFEE',
        'CGD',
        'CIL',
        'CSD',
        'CSR',
        'CSW',
        'DIV',
        'DIVCGL',
        'DIVCGS',
        'DIVFEE',
        'DIVFT',
        'DIVNRA',
        'DIVROC',
        'DIVTW',
        'DIVTXEX',
        'DIVWH',
        'DVF',
        'ECEXP',
        'EXTRD',
        'FEE',
        'FIMAT',
        'FXCNV',
        'FXTRD',
        'INT',
        'INTNRA',
        'INTTW',
        'INVPNL',
        'JNL',
        'JNLC',
        'JNLS',
        'MA',
        'MEM',
        'NC',
        'OCT',
        'OPASN',
        'OPCA',
        'OPCSH',
        'OPEXC',
        'OPEXP',
        'OPTRD',
        'PTC',
        'PTR',
        'REO',
        'REORG',
        'SC',
        'SPIN',
        'SPLIT',
        'SUB',
        'SWP',
        'TRD',
        'VOF',
        'WH',
        'FOPT',
        'FILL',
        'MISC',
        'TRANS',
      ],
      {
        title: 'ActivityTypeFilter',
        description:
          'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
        default: undefined,
      },
    ),
  }),
  getAccountActivitiesByTypeQuery: t.Object({
    account_id: t.Optional(t.String({ format: 'uuid' })),
    order_id: t.Optional(
      t.String({ format: 'uuid', example: 'fe060a1b-5b45-4eba-ba46-c3a3345d8255' }),
    ),
    date: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page_token: t.Optional(t.String()),
  }),
  getAccountActivitiesByTypeResponse200: t.Array(ActivitySchema),
  listIRAExcessContributionsResponse200: t.Array(OvercontributedIRAAccountSchema),
  requestListOptionsApprovalsQuery: t.Object({
    account_id: t.Optional(
      t.String({ format: 'uuid', example: 'c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4' }),
    ),
    requested_level: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([0, 1, 2, 3], {
              example: 3,
              description:
                'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    approved_level: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([0, 1, 2, 3], {
              example: 3,
              description:
                'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'APPROVED', 'LOWER_LEVEL_APPROVED', 'REJECTED'], {
        example: 'PENDING',
        description:
          'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
        default: undefined,
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    page_token: t.Optional(t.String({ example: 'MA==' })),
  }),
  getV1AccountsPositionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getV1AccountsPositionsResponse200: t.Object({
    as_of: t.Optional(t.Date()),
    positions: t.Optional(t.Object({})),
  }),
  getAssetsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'all'], { example: 'all', default: 'all' }),
    ),
    asset_class: t.Optional(
      t.UnionEnum(['us_equity', 'crypto'], { example: 'us_equity', default: 'us_equity' }),
    ),
    attributes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ptp_no_exception',
            'ptp_with_exception',
            'ipo',
            'has_options',
            'options_late_close',
            'fractional_eh_enabled',
            'overnight_tradable',
            'overnight_halted',
          ],
          { default: undefined },
        ),
        { example: ['ptp_no_exception', 'ipo'], default: [] },
      ),
    ),
  }),
  getAssetsResponse200: t.Array(AssetSchema),
  getAssetBySymbolOrIdParams: t.Object({ symbol_or_asset_id: t.String() }),
  getAssetEntryRequirementsQuery: t.Object({ symbols: t.String() }),
  getAssetEntryRequirementsResponse200: t.Array(AssetEntryRequirementsSchema),
  UsCorporatesQuery: t.Object({
    bond_status: t.Optional(
      t.UnionEnum(['outstanding', 'matured', 'pre_issuance'], {
        description: 'Status of the bond.',
        default: undefined,
      }),
    ),
    isins: t.Optional(t.String()),
    cusips: t.Optional(t.String()),
    tickers: t.Optional(t.String()),
  }),
  UsTreasuriesQuery: t.Object({
    subtype: t.Optional(
      t.UnionEnum(['bond', 'bill', 'note', 'strips', 'tips', 'floating'], {
        description: 'The subtype of the treasury.',
        default: undefined,
      }),
    ),
    bond_status: t.Optional(
      t.UnionEnum(['outstanding', 'matured', 'pre_issuance'], {
        description: 'Status of the bond.',
        default: undefined,
      }),
    ),
    cusips: t.Optional(t.String()),
    isins: t.Optional(t.String()),
  }),
  LegacyCalendarQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    date_type: t.Optional(t.UnionEnum(['TRADING', 'SETTLEMENT'], { default: undefined })),
  }),
  getCorporateAnnouncementsQuery: t.Object({
    ca_types: t.String(),
    since: t.Date(),
    until: t.Date(),
    symbol: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    date_type: t.Optional(
      t.UnionEnum(['declaration_date', 'ex_date', 'record_date', 'payable_date'], {
        default: undefined,
      }),
    ),
  }),
  getCorporateAnnouncementsResponse200: t.Array(AnnouncementSchema),
  getGETV1CorporateActionsAnnouncementsIdParams: t.Object({ id: t.String() }),
  subscribeToAccountStatusSSEQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    until_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    until_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    id: t.Optional(t.String()),
  }),
  subscribeToJournalStatusSSEQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    until_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    until_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    id: t.Optional(t.String()),
  }),
  getV1EventsNtaQuery: t.Object({
    id: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    until_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    until_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    include_preprocessing: t.Optional(t.Boolean()),
    group_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  subscribeToTransferStatusSSEQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    until_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    until_ulid: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
  }),
  getV1FpslAnalyticsAccountLoansParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getV1FpslAnalyticsAccountLoansQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getV1ListFpslLoansQuery: t.Object({
    account_id: t.Optional(t.String({ format: 'uuid' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    page_token: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
  }),
  getV1ListFpslTiersResponse200: t.Array(FPSLTierSchema),
  getV1InstantFundingListQuery: t.Object({
    sort_by: t.Optional(t.UnionEnum(['created_at', 'amount', 'deadline'], { default: undefined })),
    sort_order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    system_date: t.Optional(t.Date()),
    deadline: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETED'], {
        description:
          'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
        default: undefined,
      }),
    ),
    before: t.Optional(t.Date()),
  }),
  getV1InstantFundingListResponse200: t.Array(InstantFundingSchema),
  postV1InstantFundingHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 128 })),
  }),
  getV1InstantFundingSingleParams: t.Object({ instant_funding_id: t.String() }),
  deleteV1InstantFundingSingleParams: t.Object({ instant_funding_id: t.String() }),
  getV1InstantFundingAccountLimitsQuery: t.Object({ account_numbers: t.Array(t.String()) }),
  getV1InstantFundingAccountLimitsResponse200: t.Array(AccountLimitSchema),
  getV1InstantFundingReportsQuery: t.Object({
    report_type: t.Optional(t.UnionEnum(['summary', 'detail'], { default: undefined })),
    system_date: t.Optional(t.Date()),
  }),
  getV1InstantFundingReportsResponse200: t.Array(ReportsResponseSchema),
  getV1InstantFundingSettlementsQuery: t.Object({ statuses: t.Optional(t.String()) }),
  getV1InstantFundingSettlementsSingleParams: t.Object({
    settlement_id: t.String({ format: 'uuid' }),
  }),
  listIPOOfferingsQuery: t.Object({
    availability: t.Optional(
      t.UnionEnum(['available', 'not_available', 'closed'], { default: undefined }),
    ),
    ticker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getIPOOfferingParams: t.Object({ offering_reference: t.String() }),
  getV1JitSettlementsQuery: t.Object({ statuses: t.Optional(t.String()) }),
  getV1JitSettlementsSingleParams: t.Object({ settlement_id: t.String({ format: 'uuid' }) }),
  getAllJournalsQuery: t.Object({
    after: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(
        [
          'pending',
          'canceled',
          'executed',
          'activity_created',
          'queued',
          'rejected',
          'deleted',
          'refused',
          'sent_to_clearing',
          'correct',
        ],
        {
          description:
            "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
          default: undefined,
        },
      ),
    ),
    entry_type: t.Optional(t.UnionEnum(['JNLC', 'JNLS'], { default: undefined })),
    to_account: t.Optional(t.String({ format: 'uuid' })),
    from_account: t.Optional(t.String({ format: 'uuid' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAllJournalsResponse200: t.Array(JournalSchema),
  getAllJournalsResponse400: t.String(),
  getAllJournalsResponse422: t.String(),
  createJournalHeaders: t.Object({ 'idempotency-key': t.Optional(t.String({ maxLength: 128 })) }),
  createJournalResponse400: t.String(),
  createJournalResponse403: t.String(),
  createJournalResponse404: t.String(),
  getV1JournalsJournalIdParams: t.Object({ journal_id: t.String({ format: 'uuid' }) }),
  deleteJournalByIdParams: t.Object({ journal_id: t.String({ format: 'uuid' }) }),
  createBatchJournalHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 128 })),
  }),
  createBatchJournalResponse200: t.Array(BatchJournalResponseSchema),
  postV1JournalsReverseBatchResponse200: t.Array(JNLCSchema),
  authorizeOAuthTokenResponse401: t.String(),
  authorizeOAuthTokenResponse422: t.String(),
  getOAuthClientParams: t.Object({ client_id: t.String({ format: 'uuid' }) }),
  getOAuthClientQuery: t.Object({
    response_type: t.Optional(
      t.UnionEnum(['code', 'token'], { example: 'token', default: undefined }),
    ),
    redirect_uri: t.Optional(t.String({ example: 'https://example.com/authorize' })),
    scope: t.Optional(t.String({ example: 'general' })),
  }),
  getOAuthClientResponse401: t.String(),
  issueOAuthTokenResponse401: t.String(),
  issueOAuthTokenResponse422: t.String(),
  getOptionsContractsQuery: t.Object({
    underlying_symbols: t.Optional(t.String()),
    show_deliverables: t.Optional(t.Boolean()),
    status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
    expiration_date: t.Optional(t.Date()),
    expiration_date_gte: t.Optional(t.Date()),
    expiration_date_lte: t.Optional(t.Date()),
    root_symbol: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    style: t.Optional(t.UnionEnum(['american', 'european'], { default: undefined })),
    strike_price_gte: t.Optional(t.Number()),
    strike_price_lte: t.Optional(t.Number()),
    page_token: t.Optional(t.String({ example: 'MA==' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ppind: t.Optional(t.Boolean()),
  }),
  getOptionsContractsResponse200: t.Object({
    next_page_token: t.Optional(NextPageTokenSchema),
    option_contracts: t.Array(OptionContractSchema),
  }),
  getOptionContractSymbolOrIdParams: t.Object({ symbol_or_id: t.String() }),
  getV1RebalancingPortfoliosQuery: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
    portfolio_id: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'needs_adjustment'], { default: undefined }),
    ),
  }),
  getV1RebalancingPortfoliosResponse200: t.Array(PortfolioSchema),
  getV1RebalancingPortfoliosResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  postV1RebalancingPortfoliosBody: t.Object({
    cooldown_days: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
      }),
    ),
    description: t.Optional(t.String({ description: 'Text to describe portfolio' })),
    name: t.Optional(t.String({ description: 'Name of portfolio' })),
    rebalance_conditions: t.Optional(
      t.Array(RebalancingConditionsSchema, { description: 'Rebalancing conditions for portfolio' }),
    ),
    weights: t.Optional(
      t.Array(PortfolioWeightRequestSchema, {
        description:
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
      }),
    ),
  }),
  postV1RebalancingPortfoliosResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  getV1RebalancingPortfoliosPortfolioIdParams: t.Object({ portfolio_id: t.String() }),
  getV1RebalancingPortfoliosPortfolioIdResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  deleteV1RebalancingPortfoliosPortfolioIdParams: t.Object({ portfolio_id: t.String() }),
  deleteV1RebalancingPortfoliosPortfolioIdResponse500: t.Union([
    ErrorSchema,
    UnexpectedErrorSchema,
  ]),
  patchV1RebalancingPortfoliosPortfolioIdParams: t.Object({ portfolio_id: t.String() }),
  patchV1RebalancingPortfoliosPortfolioIdBody: t.Object(
    {
      cooldown_days: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Used to update portfolio cooldown days.',
        }),
      ),
      description: t.Optional(t.String({ description: 'Used to update portfolio description.' })),
      name: t.Optional(t.String({ description: 'Used to update portfolio name.' })),
      rebalance_conditions: t.Optional(
        t.Array(RebalancingConditionsSchema, {
          description:
            "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
        }),
      ),
      weights: t.Optional(
        t.Array(PortfolioWeightRequestSchema, { description: 'Used to update portfolio weights.' }),
      ),
    },
    { minProperties: 1 },
  ),
  patchV1RebalancingPortfoliosPortfolioIdResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  getV1RebalancingRunsQuery: t.Object({
    account_id: t.Optional(t.String()),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
    page_token: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 1000000, example: 100, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: 100, default: 100 }),
    ),
  }),
  getV1RebalancingRunsResponse200: t.Object({
    next_page_token: t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 100,
        description:
          'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
      }),
      t.Null(),
    ]),
    runs: t.Array(PortfolioRunSchema, {
      example: [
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
    }),
  }),
  getV1RebalancingRunsResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  postV1RebalancingRunsBody: t.Object({
    account_id: t.String({ format: 'uuid', description: 'The account to create the run for.' }),
    amount: t.Optional(
      t.Union([
        t.Union([
          t.String({
            description:
              'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
          }),
          t.Number({
            description:
              'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
          }),
        ]),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['full_rebalance', 'invest_cash'], {
      description: 'The kind of rebalance run to create.',
      default: undefined,
    }),
    weights: t.Optional(
      t.Array(PortfolioWeightRequestSchema, {
        description:
          "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
      }),
    ),
  }),
  postV1RebalancingRunsResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  getV1RebalancingRunsRunIdParams: t.Object({ run_id: t.String() }),
  getV1RebalancingRunsRunIdResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  deleteV1RebalancingRunsRunIdParams: t.Object({ run_id: t.String() }),
  deleteV1RebalancingRunsRunIdResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  getV1RebalancingSubscriptionsQuery: t.Object({
    account_id: t.Optional(t.String()),
    portfolio_id: t.Optional(t.String()),
    page_token: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 1000000, example: 100, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: 100, default: 100 }),
    ),
  }),
  getV1RebalancingSubscriptionsResponse200: t.Object({
    next_page_token: t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 100,
        description:
          'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
      }),
      t.Null(),
    ]),
    subscriptions: t.Array(PortfolioSubscriptionSchema),
  }),
  getV1RebalancingSubscriptionsResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  postV1RebalancingSubscriptionsBody: t.Object({
    account_id: t.Optional(
      t.String({
        description:
          'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
      }),
    ),
    portfolio_id: t.Optional(t.String({ description: 'Portfolio ID. Portfolio must be active' })),
    trade_marker: t.Optional(TradeMarkerSchema),
  }),
  postV1RebalancingSubscriptionsResponse500: t.Union([ErrorSchema, UnexpectedErrorSchema]),
  getV1RebalancingSubscriptionsSubscriptionIdParams: t.Object({ subscription_id: t.String() }),
  getV1RebalancingSubscriptionsSubscriptionIdResponse500: t.Union([
    ErrorSchema,
    UnexpectedErrorSchema,
  ]),
  deleteV1RebalancingSubscriptionsSubscriptionIdParams: t.Object({ subscription_id: t.String() }),
  deleteV1RebalancingSubscriptionsSubscriptionIdResponse500: t.Union([
    ErrorSchema,
    UnexpectedErrorSchema,
  ]),
  getV1ReportingEodAggregatePositionsQuery: t.Object({
    date: t.Date(),
    symbols: t.Optional(t.String()),
    firm_accounts: t.Optional(t.String()),
  }),
  getV1ReportingEodAggregatePositionsResponse200: t.Array(AggregatePositionResponseSchema),
  getV1GetEodCashInterestReportQuery: t.Object({
    account_id: t.Optional(t.String({ format: 'uuid' })),
    date: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  getV1ReportingEodPositionsQuery: t.Object({
    account_id: t.Optional(t.String({ format: 'uuid' })),
    asset: t.Optional(t.String()),
    asof: t.Optional(t.Date()),
    page_token: t.Optional(t.String({ example: 'MA==' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getV1ReportingEodPositionsResponse200: t.Object({
    asof: t.Optional(
      t.Date({ description: "The date of the snapshot in the 'YYYY-MM-DD' format." }),
    ),
    next_page_token: t.Optional(NextPageTokenSchema),
    positions: t.Optional(
      t.Record(t.String(), t.Array(PositionSchema), {
        description: 'A detailed map of account IDs to their respective positions.',
      }),
    ),
  }),
  getTradingAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  patchPATCHV1TradingAccountsAccountIdAccountConfigurationsParams: t.Object({
    account_id: t.String(),
  }),
  getV1TradingAccountsAccountIdAccountPortfolioHistoryParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
  }),
  getV1TradingAccountsAccountIdAccountPortfolioHistoryQuery: t.Object({
    period: t.Optional(t.String({ examples: ['7D', '4W', '1M', '1A'] })),
    timeframe: t.Optional(
      t.UnionEnum(['1D', '1H', '15Min', '5Min', '1Min'], {
        example: '15Min',
        description: 'An interval, duration, or window of time.',
        default: undefined,
      }),
    ),
    intraday_reporting: t.Optional(
      t.UnionEnum(['market_hours', 'extended_hours', 'continuous'], { default: 'market_hours' }),
    ),
    start: t.Optional(
      t.String({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] }),
    ),
    pnl_reset: t.Optional(t.UnionEnum(['no_reset', 'per_day'], { default: 'per_day' })),
    end: t.Optional(
      t.String({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] }),
    ),
    extended_hours: t.Optional(t.String()),
    cashflow_types: t.Optional(t.String()),
  }),
  getV1AccountTradingLimitsParams: t.Object({ account_id: t.String() }),
  getAllOrdersForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getAllOrdersForAccountQuery: t.Object({
    status: t.Optional(t.UnionEnum(['open', 'closed', 'all'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 500 })),
    asset_class: t.Optional(
      t.Array(t.UnionEnum(['us_equity', 'us_option', 'crypto', 'all'], { default: undefined })),
    ),
    after: t.Optional(t.Date({ example: '2021-03-16T18:38:01.942282Z' })),
    until: t.Optional(t.Date({ example: '2021-03-16T18:38:01.942282Z' })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    nested: t.Optional(t.Boolean()),
    symbols: t.Optional(t.String({ example: 'AAPL,TSLA,MSFT' })),
    qty_above: t.Optional(t.String()),
    qty_below: t.Optional(t.String()),
    subtag: t.Optional(t.String()),
  }),
  getAllOrdersForAccountResponse200: t.Array(OrderSchema),
  createOrderForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  createOrderForAccountResponse403: t.String(),
  deleteAllOrdersForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  deleteAllOrdersForAccountResponse207: t.Array(OrderClosedResponseSchema),
  getOrderForAccountParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    order_id: t.String({ format: 'uuid' }),
  }),
  deleteOrderForAccountParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    order_id: t.String({ format: 'uuid' }),
  }),
  replaceOrderForAccountParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    order_id: t.String({ format: 'uuid' }),
  }),
  getV1TradingAccountsAccountIdOrdersEstimationParams: t.Object({ account_id: t.String() }),
  getV1TradingAccountsAccountIdOrdersEstimationBody: t.Object({
    notional: t.Optional(t.String()),
    side: t.Optional(OrderSideSchema),
    swap_fee_bps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    symbol: t.Optional(t.String()),
    time_in_force: t.Optional(TimeInForceSchema),
    type: t.Optional(OrderTypeSchema),
  }),
  getOrderByClientOrderIdForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getOrderByClientOrderIdForAccountQuery: t.Object({ client_order_id: t.String() }),
  getPositionsForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getPositionsForAccountResponse200: t.Array(PositionSchema),
  closeAllPositionsForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  closeAllPositionsForAccountQuery: t.Object({ cancel_orders: t.Optional(t.Boolean()) }),
  closeAllPositionsForAccountResponse207: t.Array(PositionClosedResponseSchema),
  getPositionsForAccountBySymbolParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    symbol_or_contract_id: t.String(),
  }),
  closePositionForAccountBySymbolParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    symbol_or_contract_id: t.String(),
  }),
  closePositionForAccountBySymbolQuery: t.Object({
    qty: t.Optional(t.String()),
    percentage: t.Optional(t.String()),
  }),
  optionDoNotExerciseParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    symbol_or_contract_id: t.String({ format: 'uuid' }),
  }),
  optionExerciseParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    symbol_or_contract_id: t.String({ format: 'uuid' }),
  }),
  getAllWatchlistsForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getAllWatchlistsForAccountResponse200: t.Array(WatchlistWithoutAssetSchema),
  createWatchlistForAccountParams: t.Object({ account_id: t.String({ format: 'uuid' }) }),
  getWatchlistForAccountByIdParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    watchlist_id: t.String({ format: 'uuid' }),
  }),
  replaceWatchlistForAccountByIdParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    watchlist_id: t.String({ format: 'uuid' }),
  }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistIdParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    watchlist_id: t.String({ format: 'uuid' }),
  }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistIdBody: t.Object({
    symbol: t.Optional(
      t.String({
        description:
          'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      }),
    ),
  }),
  deleteWatchlistFromAccountByIdParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    watchlist_id: t.String({ format: 'uuid' }),
  }),
  deleteDELETEV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolParams: t.Object({
    account_id: t.String(),
    watchlist_id: t.String(),
    symbol: t.String(),
  }),
  getV1TransfersJitLedgerIdBalancesParams: t.Object({ ledger_id: t.String() }),
  getV1TransfersJitLedgerIdBalancesQuery: t.Object({
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
  }),
  getV1TransfersJitLedgerIdBalancesResponse200: t.Object({
    activity_amount: t.Optional(
      t.String({
        description:
          'The number of transactions related to the ledger during the specified date range ',
      }),
    ),
    ending_balance: t.Optional(
      t.String({ description: 'Ledger balance at the end of the date range' }),
    ),
    id: t.Optional(t.String({ description: 'The ledger ID' })),
    ledger_name: t.Optional(t.String({ description: 'The ledger name' })),
    ledger_no: t.Optional(t.String({ description: 'The ledger account number' })),
    starting_balance: t.Optional(
      t.String({ description: 'Ledger balance at the beginning of the date range' }),
    ),
    transactions: t.Optional(t.Array(TransactionSchema)),
  }),
  getV1TransfersJitLedgersResponse200: t.Array(JITLedgerAccountSchema),
  getV1TransfersJitReportsQuery: t.Object({
    report_type: t.UnionEnum(
      [
        'detail',
        'detail_v2',
        'net_summary',
        'net_summary_v2',
        'net_payment',
        'net_payment_final',
        'gross_summary',
        'gross_summary_v2',
        'gross_payment',
        'gross_payment_final',
        'obligation',
        'obligation_v2',
        'settlement',
        'balance',
        'summary',
        'payment',
      ],
      {
        example: 'gross_summary_v2',
        title: 'JITReportType',
        description:
          "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
        default: undefined,
      },
    ),
    system_date: t.Date(),
    asset_class: t.Optional(t.UnionEnum(['us_equity', 'crypto'], { default: undefined })),
    response_type: t.Optional(t.UnionEnum(['inline', 'download_url'], { default: 'inline' })),
  }),
  getCryptoTransferEstimateQuery: t.Object({
    asset: t.Optional(t.String()),
    from_address: t.Optional(t.String()),
    to_address: t.Optional(t.String()),
    amount: t.Optional(t.String()),
  }),
  getCryptoTransferEstimateResponse200: t.Object({ fee: t.Optional(t.String()) }),
  searchVASPsQuery: t.Object({
    q: t.Optional(t.String()),
    emailDomain: t.Optional(t.String()),
    chainalysisName: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    order: t.Optional(
      t.String({
        pattern: '^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$',
        example: 'name:ASC',
        default: 'name:ASC',
      }),
    ),
    includeSubsidiaryVASPs: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
