import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        created_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before: Type.Optional(Type.String({ format: 'date-time' })),
        status: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
        ),
        entities: Type.Optional(
          Type.Union([
            Type.Literal('agreements'),
            Type.Literal('contact'),
            Type.Literal('disclosures'),
            Type.Literal('documents'),
            Type.Literal('identity'),
            Type.Literal('trading_configurations'),
            Type.Literal('trusted_contact'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/accounts', tbValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/ach_relationships',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ statuses: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/ach_relationships',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateACHRelationshipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/ach_relationships/:ach_relationship_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        ach_relationship_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/actions/close',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/cip',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/cip',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', CIPInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('account_application'),
              Type.Literal('account_statement'),
              Type.Literal('crypto_account_statement'),
              Type.Literal('options_application'),
              Type.Literal('tax_statement'),
              Type.Literal('trade_confirmation_json'),
              Type.Literal('trade_confirmation'),
            ],
            { examples: ['account_statement'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/:document_id/download',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/documents/upload',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Array(OwnerDocumentUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/w8ben/:document_id/download',
    tbValidator('param', Type.Object({ account_id: Type.String(), document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/onfido/sdk',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        outcome: OnfidoSDKOutcomeSchema,
        reason: Type.Optional(
          Type.String({ description: 'Any additional information related to the outcome' }),
        ),
        token: Type.String({
          description:
            'The SDK token associated with the SDK flow you are updating the outcome for',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/onfido/sdk/tokens',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        referrer: Type.Optional(Type.String()),
        platform: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/options/approval',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', OptionsApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/recipient_banks',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], { examples: ['ACTIVE'] }),
        ),
        bank_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/recipient_banks',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateBankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/recipient_banks/:bank_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        bank_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/mint',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TokenizationMintCallbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/redeem',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', TokenizationRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/mint',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', TokenizationMintRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('mint'), Type.Literal('redeem')])),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('rejected'),
            Type.Literal('completed'),
          ]),
        ),
        underlying_symbol: Type.Optional(Type.String()),
        issuer: Type.Optional(TokenizationIssuerSchema),
        network: Type.Optional(TokenizationNetworkSchema),
        after: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
        ),
        before: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        tokenization_request_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ client_request_id: Type.String({ examples: ['ap-request-2025-11-04-001'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ issuer_request_id: Type.String({ examples: ['ABCDEF123'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/transfers',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(Type.Union([Type.Literal('INCOMING'), Type.Literal('OUTGOING')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/transfers',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 36 })) }),
    ),
    tbValidator('json', CreateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/transfers/:transfer_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        transfer_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        asset: Type.Optional(Type.String()),
        chain: Type.Optional(
          Type.Union([
            Type.Literal('SOL'),
            Type.Literal('ETH'),
            Type.Literal('BTC'),
            Type.Literal('XRP'),
            Type.Literal('ARB'),
          ]),
        ),
        network: Type.Optional(Type.Union([Type.Literal('ethereum'), Type.Literal('solana')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/transfers',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateCryptoTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers/:transfer_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String({ format: 'uuid' }), transfer_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/whitelists',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/whitelists',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        address: Type.Optional(Type.String({ description: 'The address to be whitelisted' })),
        asset: Type.Optional(
          Type.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
        ),
        chain: Type.Optional(
          Type.Union(
            [
              Type.Literal('SOL'),
              Type.Literal('ETH'),
              Type.Literal('BTC'),
              Type.Literal('XRP'),
              Type.Literal('ARB'),
            ],
            {
              description:
                'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
            },
          ),
        ),
        travel_rule_info: Type.Optional(TravelRuleInfoSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        whitelisted_address_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        whitelisted_address_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String({ format: 'uuid' })),
        activity_types: Type.Optional(Type.Array(ActivityTypeFilterSchema)),
        category: Type.Optional(
          Type.Union([Type.Literal('trade_activity'), Type.Literal('non_trade_activity')]),
        ),
        order_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
        ),
        date: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities/:activity_type',
    tbValidator('param', Type.Object({ activity_type: ActivityTypeFilterSchema })),
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String({ format: 'uuid' })),
        order_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
        ),
        date: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/accounts/ira_excess_contributions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/options/approvals',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
        ),
        requested_level: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          }),
        ),
        approved_level: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          }),
        ),
        status: Type.Optional(OptionsApprovalStatusSchema),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String({ examples: ['MA=='] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/positions',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agreements', tbValidator('json', CreateAgreementRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/assets',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('all')], {
            examples: ['all'],
            default: 'all',
          }),
        ),
        asset_class: Type.Optional(
          Type.Union([Type.Literal('us_equity'), Type.Literal('crypto')], {
            examples: ['us_equity'],
            default: 'us_equity',
          }),
        ),
        attributes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ptp_no_exception'),
              Type.Literal('ptp_with_exception'),
              Type.Literal('ipo'),
              Type.Literal('has_options'),
              Type.Literal('options_late_close'),
              Type.Literal('fractional_eh_enabled'),
              Type.Literal('overnight_tradable'),
              Type.Literal('overnight_halted'),
            ]),
            { examples: [['ptp_no_exception', 'ipo']], default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:symbol_or_asset_id',
    tbValidator('param', Type.Object({ symbol_or_asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/entry-requirements',
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_corporates',
    tbValidator(
      'query',
      Type.Object({
        bond_status: Type.Optional(BondStatusSchema),
        isins: Type.Optional(Type.String()),
        cusips: Type.Optional(Type.String()),
        tickers: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_treasuries',
    tbValidator(
      'query',
      Type.Object({
        subtype: Type.Optional(TreasurySubtypeSchema),
        bond_status: Type.Optional(BondStatusSchema),
        cusips: Type.Optional(Type.String()),
        isins: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/calendar',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        date_type: Type.Optional(Type.Union([Type.Literal('TRADING'), Type.Literal('SETTLEMENT')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cash_interest/apr_tiers', (c) => { throw new Error('Not implemented') })
  .get('/v1/clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/corporate_actions/announcements',
    tbValidator(
      'query',
      Type.Object({
        ca_types: Type.String(),
        since: Type.String({ format: 'date' }),
        until: Type.String({ format: 'date' }),
        symbol: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        date_type: Type.Optional(
          Type.Union([
            Type.Literal('declaration_date'),
            Type.Literal('ex_date'),
            Type.Literal('record_date'),
            Type.Literal('payable_date'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/corporate_actions/announcements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/country-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/events/accounts/status',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since_ulid: Type.Optional(Type.String()),
        until_ulid: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/journals/status',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since_ulid: Type.Optional(Type.String()),
        until_ulid: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/nta',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since_ulid: Type.Optional(Type.String()),
        until_ulid: Type.Optional(Type.String()),
        include_preprocessing: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        group_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/transfers/status',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date' })),
        until: Type.Optional(Type.String({ format: 'date' })),
        since_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since_ulid: Type.Optional(Type.String()),
        until_ulid: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/analytics/:account_id/loans',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/loans',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String({ format: 'uuid' })),
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
        page_token: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/fpsl/tiers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/instant_funding',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(ListSortBySchema),
        sort_order: Type.Optional(SortOrderSchema),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        system_date: Type.Optional(Type.String({ format: 'date' })),
        deadline: Type.Optional(Type.String({ format: 'date' })),
        status: Type.Optional(InstantFundingStatusSchema),
        before: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', CreateIFTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/:instant_funding_id',
    tbValidator('param', Type.Object({ instant_funding_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/instant_funding/:instant_funding_id',
    tbValidator('param', Type.Object({ instant_funding_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/instant_funding/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/instant_funding/limits/accounts',
    tbValidator('query', Type.Object({ account_numbers: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/reports',
    tbValidator(
      'query',
      Type.Object({
        report_type: Type.Optional(Type.Union([Type.Literal('summary'), Type.Literal('detail')])),
        system_date: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements',
    tbValidator('query', Type.Object({ statuses: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding/settlements',
    tbValidator('json', CreateSettlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements/:settlement_id',
    tbValidator('param', Type.Object({ settlement_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos',
    tbValidator(
      'query',
      Type.Object({
        availability: Type.Optional(
          Type.Union([
            Type.Literal('available'),
            Type.Literal('not_available'),
            Type.Literal('closed'),
          ]),
        ),
        ticker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos/:offering_reference',
    tbValidator('param', Type.Object({ offering_reference: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jit/settlements',
    tbValidator('query', Type.Object({ statuses: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jit/settlements', tbValidator('json', CreateJITSettlementRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/jit/settlements/:settlement_id',
    tbValidator('param', Type.Object({ settlement_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ format: 'date' })),
        before: Type.Optional(Type.String({ format: 'date' })),
        status: Type.Optional(JournalStatusSchema),
        entry_type: Type.Optional(Type.Union([Type.Literal('JNLC'), Type.Literal('JNLS')])),
        to_account: Type.Optional(Type.String({ format: 'uuid' })),
        from_account: Type.Optional(Type.String({ format: 'uuid' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', CreateJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals/:journal_id',
    tbValidator('param', Type.Object({ journal_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journals/:journal_id',
    tbValidator('param', Type.Object({ journal_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/batch',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', BatchJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/reverse_batch',
    tbValidator('json', ReverseBatchJournalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/authorize', tbValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        response_type: Type.Optional(
          Type.Union([Type.Literal('code'), Type.Literal('token')], { examples: ['token'] }),
        ),
        redirect_uri: Type.Optional(Type.String({ examples: ['https://example.com/authorize'] })),
        scope: Type.Optional(Type.String({ examples: ['general'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', tbValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/options/contracts',
    tbValidator(
      'query',
      Type.Object({
        underlying_symbols: Type.Optional(Type.String()),
        show_deliverables: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
        expiration_date: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_gte: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_lte: Type.Optional(Type.String({ format: 'date' })),
        root_symbol: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        style: Type.Optional(Type.Union([Type.Literal('american'), Type.Literal('european')])),
        strike_price_gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        strike_price_lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String({ examples: ['MA=='] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ppind: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/options/contracts/:symbol_or_id',
    tbValidator('param', Type.Object({ symbol_or_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        symbol: Type.Optional(Type.String()),
        portfolio_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('active'),
            Type.Literal('inactive'),
            Type.Literal('needs_adjustment'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/portfolios',
    tbValidator(
      'json',
      Type.Object({
        cooldown_days: Type.Optional(
          Type.Integer({
            description:
              'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
          }),
        ),
        description: Type.Optional(Type.String({ description: 'Text to describe portfolio' })),
        name: Type.Optional(Type.String({ description: 'Name of portfolio' })),
        rebalance_conditions: Type.Optional(
          Type.Array(RebalancingConditionsSchema, {
            description: 'Rebalancing conditions for portfolio',
          }),
        ),
        weights: Type.Optional(
          Type.Array(PortfolioWeightRequestSchema, {
            description:
              'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios/:portfolio_id',
    tbValidator('param', Type.Object({ portfolio_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/portfolios/:portfolio_id',
    tbValidator('param', Type.Object({ portfolio_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/rebalancing/portfolios/:portfolio_id',
    tbValidator('param', Type.Object({ portfolio_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          cooldown_days: Type.Optional(
            Type.Integer({ description: 'Used to update portfolio cooldown days.' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'Used to update portfolio description.' }),
          ),
          name: Type.Optional(Type.String({ description: 'Used to update portfolio name.' })),
          rebalance_conditions: Type.Optional(
            Type.Array(RebalancingConditionsSchema, {
              description:
                "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
            }),
          ),
          weights: Type.Optional(
            Type.Array(PortfolioWeightRequestSchema, {
              description: 'Used to update portfolio weights.',
            }),
          ),
        },
        { minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        page_token: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/runs',
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({
          format: 'uuid',
          description: 'The account to create the run for.',
        }),
        amount: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
            }),
            Type.Null(),
          ]),
        ),
        type: Type.Union([Type.Literal('full_rebalance'), Type.Literal('invest_cash')], {
          description: 'The kind of rebalance run to create.',
        }),
        weights: Type.Optional(
          Type.Array(PortfolioWeightRequestSchema, {
            description:
              "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs/:run_id',
    tbValidator('param', Type.Object({ run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/runs/:run_id',
    tbValidator('param', Type.Object({ run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String()),
        portfolio_id: Type.Optional(Type.String()),
        page_token: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/subscriptions',
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.Optional(
          Type.String({
            description:
              'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
          }),
        ),
        portfolio_id: Type.Optional(
          Type.String({ description: 'Portfolio ID. Portfolio must be active' }),
        ),
        trade_marker: Type.Optional(
          Type.Intersect([TradeMarkerSchema], {
            default: 'discretionary',
            description:
              "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/aggregate_positions',
    tbValidator(
      'query',
      Type.Object({
        date: Type.String({ format: 'date' }),
        symbols: Type.Optional(Type.String()),
        firm_accounts: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/cash_interest',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String({ format: 'uuid' })),
        date: Type.Optional(Type.String({ format: 'date' })),
        after: Type.Optional(Type.String({ format: 'date' })),
        before: Type.Optional(Type.String({ format: 'date' })),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/positions',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(Type.String({ format: 'uuid' })),
        asset: Type.Optional(Type.String()),
        asof: Type.Optional(Type.String({ format: 'date' })),
        page_token: Type.Optional(Type.String({ examples: ['MA=='] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/testing/incoming_wires',
    tbValidator('json', CreateSimulatedIncomingWireRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/account/configurations',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountConfigurationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account/portfolio/history',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        period: Type.Optional(Type.String({ examples: ['7D', '4W', '1M', '1A'] })),
        timeframe: Type.Optional(PortfolioHistoryTimeframeSchema),
        intraday_reporting: Type.Optional(
          Type.Union(
            [
              Type.Literal('market_hours'),
              Type.Literal('extended_hours'),
              Type.Literal('continuous'),
            ],
            { default: 'market_hours' },
          ),
        ),
        start: Type.Optional(
          Type.String({
            examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
          }),
        ),
        pnl_reset: Type.Optional(
          Type.Union([Type.Literal('no_reset'), Type.Literal('per_day')], { default: 'per_day' }),
        ),
        end: Type.Optional(
          Type.String({
            examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
          }),
        ),
        extended_hours: Type.Optional(Type.String()),
        cashflow_types: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/limits',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        asset_class: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('us_equity'),
              Type.Literal('us_option'),
              Type.Literal('crypto'),
              Type.Literal('all'),
            ]),
          ),
        ),
        after: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-03-16T18:38:01.942282Z'] }),
        ),
        until: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-03-16T18:38:01.942282Z'] }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
        ),
        nested: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        symbols: Type.Optional(Type.String({ examples: ['AAPL,TSLA,MSFT'] })),
        qty_above: Type.Optional(Type.String()),
        qty_below: Type.Optional(Type.String()),
        subtag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        order_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        order_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        order_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders/estimation',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        notional: Type.Optional(Type.String()),
        side: Type.Optional(OrderSideSchema),
        swap_fee_bps: Type.Optional(Type.Integer()),
        symbol: Type.Optional(Type.String()),
        time_in_force: Type.Optional(TimeInForceSchema),
        type: Type.Optional(OrderTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders:by_client_order_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ client_order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        cancel_orders: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        symbol_or_asset_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        symbol_or_asset_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ qty: Type.Optional(Type.String()), percentage: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        symbol_or_contract_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', DoNotExerciseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        symbol_or_contract_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ExerciseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        watchlist_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        watchlist_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', CreateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        watchlist_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        symbol: Type.Optional(
          Type.String({
            description:
              'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        watchlist_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String(),
        watchlist_id: Type.String(),
        symbol: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/:ledger_id/balances',
    tbValidator('param', Type.Object({ ledger_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/transfers/jit/ledgers', (c) => { throw new Error('Not implemented') })
  .get('/v1/transfers/jit/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/transfers/jit/reports',
    tbValidator(
      'query',
      Type.Object({
        report_type: JITReportTypeSchema,
        system_date: Type.String({ format: 'date' }),
        asset_class: Type.Optional(Type.Union([Type.Literal('us_equity'), Type.Literal('crypto')])),
        response_type: Type.Optional(
          Type.Union([Type.Literal('inline'), Type.Literal('download_url')], { default: 'inline' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/fees/estimate',
    tbValidator(
      'query',
      Type.Object({
        asset: Type.Optional(Type.String()),
        from_address: Type.Optional(Type.String()),
        to_address: Type.Optional(Type.String()),
        amount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/travel-rule/vasps',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        emailDomain: Type.Optional(Type.String()),
        chainalysisName: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.String({
            pattern: '^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$',
            examples: ['name:ASC'],
            default: 'name:ASC',
          }),
        ),
        includeSubsidiaryVASPs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
