import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountConfigurationsSchema,
  AccountCreationRequestSchema,
  AccountUpdateRequestSchema,
  ActivityTypeFilterSchema,
  BatchJournalRequestSchema,
  CIPInfoSchema,
  CreateACHRelationshipRequestSchema,
  CreateAgreementRequestSchema,
  CreateBankRequestSchema,
  CreateCryptoTransferRequestSchema,
  CreateIFTransferRequestSchema,
  CreateJITSettlementRequestSchema,
  CreateJournalRequestSchema,
  CreateOrderRequestSchema,
  CreateSettlementRequestSchema,
  CreateSimulatedIncomingWireRequestSchema,
  CreateTransferRequestSchema,
  CreateWatchlistRequestSchema,
  DoNotExerciseRequestSchema,
  ExerciseRequestSchema,
  InstantFundingStatusSchema,
  JITReportTypeSchema,
  JournalStatusSchema,
  ListSortBySchema,
  OAuthTokenRequestSchema,
  OnfidoSDKOutcomeSchema,
  OptionsApprovalRequestSchema,
  OptionsApprovalStatusSchema,
  OrderSideSchema,
  OrderTypeSchema,
  OwnerDocumentUploadRequestSchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioWeightRequestSchema,
  RebalancingConditionsSchema,
  ReverseBatchJournalRequestSchema,
  SortOrderSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintCallbackSchema,
  TokenizationMintRequestSchema,
  TokenizationNetworkSchema,
  TokenizationRedeemRequestSchema,
  TradeMarkerSchema,
  TravelRuleInfoSchema,
  UpdateOrderRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  BondStatusSchema,
  TreasurySubtypeSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.string().exactOptional(),
        sort: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        entities: z
          .enum([
            'agreements',
            'contact',
            'disclosures',
            'documents',
            'identity',
            'trading_configurations',
            'trusted_contact',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/accounts', sValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', AccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/ach_relationships',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('query', z.object({ statuses: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/ach_relationships',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', CreateACHRelationshipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/ach_relationships/:ach_relationship_id',
    sValidator('param', z.object({ account_id: z.uuid(), ach_relationship_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/actions/close',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/cip',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/cip',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', CIPInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        type: z
          .enum([
            'account_application',
            'account_statement',
            'crypto_account_statement',
            'options_application',
            'tax_statement',
            'trade_confirmation_json',
            'trade_confirmation',
          ])
          .meta({ examples: ['account_statement'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/:document_id/download',
    sValidator('param', z.object({ account_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/documents/upload',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', z.array(OwnerDocumentUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/w8ben/:document_id/download',
    sValidator('param', z.object({ account_id: z.string(), document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/onfido/sdk',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        outcome: OnfidoSDKOutcomeSchema,
        reason: z
          .string()
          .meta({ description: 'Any additional information related to the outcome' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'The SDK token associated with the SDK flow you are updating the outcome for',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/onfido/sdk/tokens',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ referrer: z.string().exactOptional(), platform: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/options/approval',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', OptionsApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/recipient_banks',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ examples: ['ACTIVE'] })
          .exactOptional(),
        bank_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/recipient_banks',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', CreateBankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/recipient_banks/:bank_id',
    sValidator('param', z.object({ account_id: z.uuid(), bank_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/mint',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', TokenizationMintCallbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/redeem',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', TokenizationRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/mint',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', TokenizationMintRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['mint', 'redeem']).exactOptional(),
        status: z.enum(['pending', 'rejected', 'completed']).exactOptional(),
        underlying_symbol: z.string().exactOptional(),
        issuer: TokenizationIssuerSchema.exactOptional(),
        network: TokenizationNetworkSchema.exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id',
    sValidator('param', z.object({ account_id: z.uuid(), tokenization_request_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ issuer_request_id: z.string().meta({ examples: ['ABCDEF123'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/transfers',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        direction: z.enum(['INCOMING', 'OUTGOING']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/transfers',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().max(36).exactOptional() })),
    sValidator('json', CreateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/transfers/:transfer_id',
    sValidator('param', z.object({ account_id: z.uuid(), transfer_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        chain: z.enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).exactOptional(),
        network: z.enum(['ethereum', 'solana']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/transfers',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', CreateCryptoTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers/:transfer_id',
    sValidator('param', z.object({ account_id: z.uuid(), transfer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/whitelists',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/whitelists',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        address: z.string().meta({ description: 'The address to be whitelisted' }).exactOptional(),
        asset: z
          .string()
          .meta({ description: 'Symbol of underlying asset for the whitelisted address' })
          .exactOptional(),
        chain: z
          .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
          .meta({
            description:
              'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
          })
          .exactOptional(),
        travel_rule_info: TravelRuleInfoSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id',
    sValidator('param', z.object({ account_id: z.uuid(), whitelisted_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    sValidator('param', z.object({ account_id: z.uuid(), whitelisted_address_id: z.uuid() })),
    sValidator('json', UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities',
    sValidator(
      'query',
      z.object({
        account_id: z.uuid().exactOptional(),
        activity_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ActivityTypeFilterSchema),
          )
          .exactOptional(),
        category: z.enum(['trade_activity', 'non_trade_activity']).exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities/:activity_type',
    sValidator('param', z.object({ activity_type: ActivityTypeFilterSchema })),
    sValidator(
      'query',
      z.object({
        account_id: z.uuid().exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/accounts/ira_excess_contributions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/options/approvals',
    sValidator(
      'query',
      z.object({
        account_id: z
          .uuid()
          .meta({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] })
          .exactOptional(),
        requested_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          })
          .exactOptional(),
        approved_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          })
          .exactOptional(),
        status: OptionsApprovalStatusSchema.exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/positions',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agreements', sValidator('json', CreateAgreementRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/assets',
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['active', 'inactive', 'all'])
          .default('all')
          .meta({ examples: ['all'] })
          .exactOptional(),
        asset_class: z
          .enum(['us_equity', 'crypto'])
          .default('us_equity')
          .meta({ examples: ['us_equity'] })
          .exactOptional(),
        attributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'ptp_no_exception',
                'ptp_with_exception',
                'ipo',
                'has_options',
                'options_late_close',
                'fractional_eh_enabled',
                'overnight_tradable',
                'overnight_halted',
              ]),
            ),
          )
          .default([])
          .meta({ examples: [['ptp_no_exception', 'ipo']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:symbol_or_asset_id',
    sValidator('param', z.object({ symbol_or_asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/entry-requirements',
    sValidator('query', z.object({ symbols: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_corporates',
    sValidator(
      'query',
      z.object({
        bond_status: BondStatusSchema.exactOptional(),
        isins: z.string().exactOptional(),
        cusips: z.string().exactOptional(),
        tickers: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_treasuries',
    sValidator(
      'query',
      z.object({
        subtype: TreasurySubtypeSchema.exactOptional(),
        bond_status: BondStatusSchema.exactOptional(),
        cusips: z.string().exactOptional(),
        isins: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/calendar',
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cash_interest/apr_tiers', (c) => { throw new Error('Not implemented') })
  .get('/v1/clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/corporate_actions/announcements',
    sValidator(
      'query',
      z.object({
        ca_types: z.string(),
        since: z.iso.date(),
        until: z.iso.date(),
        symbol: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        date_type: z
          .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/corporate_actions/announcements/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/country-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/events/accounts/status',
    sValidator(
      'query',
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        until_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/journals/status',
    sValidator(
      'query',
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        until_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/nta',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        until_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        include_preprocessing: z.stringbool().exactOptional(),
        group_id: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/transfers/status',
    sValidator(
      'query',
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        until_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/analytics/:account_id/loans',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/loans',
    sValidator(
      'query',
      z.object({
        account_id: z.uuid().exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        page_token: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/fpsl/tiers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/instant_funding',
    sValidator(
      'query',
      z.object({
        sort_by: ListSortBySchema.exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        system_date: z.iso.date().exactOptional(),
        deadline: z.iso.date().exactOptional(),
        status: InstantFundingStatusSchema.exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding',
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', CreateIFTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/:instant_funding_id',
    sValidator('param', z.object({ instant_funding_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/instant_funding/:instant_funding_id',
    sValidator('param', z.object({ instant_funding_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/instant_funding/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/instant_funding/limits/accounts',
    sValidator(
      'query',
      z.object({
        account_numbers: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/reports',
    sValidator(
      'query',
      z.object({
        report_type: z.enum(['summary', 'detail']).exactOptional(),
        system_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements',
    sValidator('query', z.object({ statuses: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding/settlements',
    sValidator('json', CreateSettlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements/:settlement_id',
    sValidator('param', z.object({ settlement_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos',
    sValidator(
      'query',
      z.object({
        availability: z.enum(['available', 'not_available', 'closed']).exactOptional(),
        ticker: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos/:offering_reference',
    sValidator('param', z.object({ offering_reference: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jit/settlements',
    sValidator('query', z.object({ statuses: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jit/settlements', sValidator('json', CreateJITSettlementRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/jit/settlements/:settlement_id',
    sValidator('param', z.object({ settlement_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals',
    sValidator(
      'query',
      z.object({
        after: z.iso.date().exactOptional(),
        before: z.iso.date().exactOptional(),
        status: JournalStatusSchema.exactOptional(),
        entry_type: z.enum(['JNLC', 'JNLS']).exactOptional(),
        to_account: z.uuid().exactOptional(),
        from_account: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals',
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', CreateJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals/:journal_id',
    sValidator('param', z.object({ journal_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journals/:journal_id',
    sValidator('param', z.object({ journal_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/batch',
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', BatchJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/reverse_batch',
    sValidator('json', ReverseBatchJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/authorize', sValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        response_type: z
          .enum(['code', 'token'])
          .meta({ examples: ['token'] })
          .exactOptional(),
        redirect_uri: z
          .string()
          .meta({ examples: ['https://example.com/authorize'] })
          .exactOptional(),
        scope: z
          .string()
          .meta({ examples: ['general'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', sValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/options/contracts',
    sValidator(
      'query',
      z.object({
        underlying_symbols: z.string().exactOptional(),
        show_deliverables: z.stringbool().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
        type: z.enum(['call', 'put']).exactOptional(),
        style: z.enum(['american', 'european']).exactOptional(),
        strike_price_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        strike_price_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ppind: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/options/contracts/:symbol_or_id',
    sValidator('param', z.object({ symbol_or_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
        portfolio_id: z.string().exactOptional(),
        status: z.enum(['active', 'inactive', 'needs_adjustment']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/portfolios',
    sValidator(
      'json',
      z.object({
        cooldown_days: z
          .int()
          .meta({
            description:
              'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Text to describe portfolio' }).exactOptional(),
        name: z.string().meta({ description: 'Name of portfolio' }).exactOptional(),
        rebalance_conditions: z
          .array(RebalancingConditionsSchema)
          .meta({ description: 'Rebalancing conditions for portfolio' })
          .exactOptional(),
        weights: z
          .array(PortfolioWeightRequestSchema)
          .meta({
            description:
              'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios/:portfolio_id',
    sValidator('param', z.object({ portfolio_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/portfolios/:portfolio_id',
    sValidator('param', z.object({ portfolio_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/rebalancing/portfolios/:portfolio_id',
    sValidator('param', z.object({ portfolio_id: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          cooldown_days: z
            .int()
            .meta({ description: 'Used to update portfolio cooldown days.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Used to update portfolio description.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Used to update portfolio name.' }).exactOptional(),
          rebalance_conditions: z
            .array(RebalancingConditionsSchema)
            .meta({
              description:
                "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
            })
            .exactOptional(),
          weights: z
            .array(PortfolioWeightRequestSchema)
            .meta({ description: 'Used to update portfolio weights.' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs',
    sValidator(
      'query',
      z.object({
        account_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        page_token: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000000),
          )
          .default(0)
          .meta({ examples: [100] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/runs',
    sValidator(
      'json',
      z.object({
        account_id: z.uuid().meta({ description: 'The account to create the run for.' }),
        amount: z
          .union([z.string(), z.number()])
          .nullable()
          .meta({
            description:
              'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
          })
          .exactOptional(),
        type: z
          .enum(['full_rebalance', 'invest_cash'])
          .meta({ description: 'The kind of rebalance run to create.' }),
        weights: z
          .array(PortfolioWeightRequestSchema)
          .meta({
            description:
              "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs/:run_id',
    sValidator('param', z.object({ run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/runs/:run_id',
    sValidator('param', z.object({ run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions',
    sValidator(
      'query',
      z.object({
        account_id: z.string().exactOptional(),
        portfolio_id: z.string().exactOptional(),
        page_token: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000000),
          )
          .default(0)
          .meta({ examples: [100] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/subscriptions',
    sValidator(
      'json',
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
          })
          .exactOptional(),
        portfolio_id: z
          .string()
          .meta({ description: 'Portfolio ID. Portfolio must be active' })
          .exactOptional(),
        trade_marker: TradeMarkerSchema.default('discretionary')
          .meta({
            description:
              "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/aggregate_positions',
    sValidator(
      'query',
      z.object({
        date: z.iso.date(),
        symbols: z.string().exactOptional(),
        firm_accounts: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/cash_interest',
    sValidator(
      'query',
      z.object({
        account_id: z.uuid().exactOptional(),
        date: z.iso.date().exactOptional(),
        after: z.iso.date().exactOptional(),
        before: z.iso.date().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/positions',
    sValidator(
      'query',
      z.object({
        account_id: z.uuid().exactOptional(),
        asset: z.string().exactOptional(),
        asof: z.iso.date().exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/testing/incoming_wires',
    sValidator('json', CreateSimulatedIncomingWireRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/account/configurations',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', AccountConfigurationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account/portfolio/history',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        period: z
          .string()
          .meta({ examples: ['7D', '4W', '1M', '1A'] })
          .exactOptional(),
        timeframe: PortfolioHistoryTimeframeSchema.exactOptional(),
        intraday_reporting: z
          .enum(['market_hours', 'extended_hours', 'continuous'])
          .default('market_hours')
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        pnl_reset: z.enum(['no_reset', 'per_day']).default('per_day').exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        extended_hours: z.string().exactOptional(),
        cashflow_types: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/limits',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['open', 'closed', 'all']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [500] })
          .exactOptional(),
        asset_class: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['us_equity', 'us_option', 'crypto', 'all'])),
          )
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        nested: z.stringbool().exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['AAPL,TSLA,MSFT'] })
          .exactOptional(),
        qty_above: z.string().exactOptional(),
        qty_below: z.string().exactOptional(),
        subtag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    sValidator('param', z.object({ account_id: z.uuid(), order_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    sValidator('param', z.object({ account_id: z.uuid(), order_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    sValidator('param', z.object({ account_id: z.uuid(), order_id: z.uuid() })),
    sValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders/estimation',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        notional: z.string().exactOptional(),
        side: OrderSideSchema.exactOptional(),
        swap_fee_bps: z.int().exactOptional(),
        symbol: z.string().exactOptional(),
        time_in_force: TimeInForceSchema.exactOptional(),
        type: OrderTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders:by_client_order_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('query', z.object({ client_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('query', z.object({ cancel_orders: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    sValidator('param', z.object({ account_id: z.uuid(), symbol_or_asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    sValidator('param', z.object({ account_id: z.uuid(), symbol_or_asset_id: z.string() })),
    sValidator(
      'query',
      z.object({ qty: z.string().exactOptional(), percentage: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise',
    sValidator('param', z.object({ account_id: z.uuid(), symbol_or_contract_id: z.uuid() })),
    sValidator('json', DoNotExerciseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise',
    sValidator('param', z.object({ account_id: z.uuid(), symbol_or_contract_id: z.uuid() })),
    sValidator('json', ExerciseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists',
    sValidator('param', z.object({ account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', CreateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    sValidator('param', z.object({ account_id: z.uuid(), watchlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    sValidator('param', z.object({ account_id: z.uuid(), watchlist_id: z.uuid() })),
    sValidator('json', CreateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    sValidator('param', z.object({ account_id: z.uuid(), watchlist_id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        symbol: z
          .string()
          .meta({
            description:
              'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    sValidator('param', z.object({ account_id: z.uuid(), watchlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol',
    sValidator(
      'param',
      z.object({ account_id: z.string(), watchlist_id: z.string(), symbol: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/:ledger_id/balances',
    sValidator('param', z.object({ ledger_id: z.string() })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/transfers/jit/ledgers', (c) => { throw new Error('Not implemented') })
  .get('/v1/transfers/jit/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/transfers/jit/reports',
    sValidator(
      'query',
      z.object({
        report_type: JITReportTypeSchema,
        system_date: z.iso.date(),
        asset_class: z.enum(['us_equity', 'crypto']).exactOptional(),
        response_type: z.enum(['inline', 'download_url']).default('inline').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/fees/estimate',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        to_address: z.string().exactOptional(),
        amount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/travel-rule/vasps',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        emailDomain: z.string().exactOptional(),
        chainalysisName: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        order: z
          .string()
          .regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)
          .default('name:ASC')
          .meta({ examples: ['name:ASC'] })
          .exactOptional(),
        includeSubsidiaryVASPs: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
