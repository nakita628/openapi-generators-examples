import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CorporateActionEventSchema,
  CorporateActionEventTypeSchema,
  EventIdSchema,
  FixedIncomeLatestPricesRespSchema,
  FixedIncomeLatestQuotesRespSchema,
  MarketTypeSchema,
  MostActivesRespSchema,
  MoversRespSchema,
  NewsRespSchema,
  OptionBarsRespSchema,
  OptionConditionsSchema,
  OptionExchangesSchema,
  OptionLatestQuotesRespSchema,
  OptionLatestTradesRespSchema,
  OptionSnapshotsRespSchema,
  OptionTradesRespSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/events/corporate-actions',
    describeRoute({
      description:
        'Server-Sent Events (SSE) stream that delivers every corporate-action mutation (`insert` / `update` / `delete`) across all supported CA types on a single long-lived `text/event-stream` connection. When `since`, `since_id`, or the `Last-Event-Id` reconnect header is provided, historical events are replayed first; otherwise only live events are pushed.\n\nEach event carries an `event_type` discriminator that selects the shape of the `ca` payload -- see the [`corporate_action_event`](#/components/schemas/corporate_action_event) schema for the mapping to each per-type schema. The same underlying data is available on demand via [`GET /v1/corporate-actions`](#operation/CorporateActions).\n',
      operationId: 'SubscribeToCorporateActionsEventsSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              examples: {
                CapitalGainsDistribution: {
                  description:
                    'Example SSE payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`.\nCombined long-term + short-term distribution; single-leg events\ncarry only the applicable `long_term_rate` or `short_term_rate`.\n',
                  summary: 'Capital gains distribution inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T18:00:00.000000Z',
                      ca: {
                        currency: 'USD',
                        cusip: '36261K509',
                        ex_date: '2025-12-26',
                        id: '98c905a1-08c7-450c-8669-b8e7aee8b44d',
                        isin: 'US36261K5090',
                        long_term_rate: '0.45855',
                        payable_date: '2026-01-09',
                        process_date: '2026-01-08',
                        record_date: '2025-12-29',
                        short_term_rate: '0.11019',
                        symbol: 'GCAD',
                      },
                      event_id: '01KMAGXP2FCJ4NR1TDX8ZWKR6E',
                      event_type: 'capital_gains_distribution_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                CashDividend: {
                  description:
                    'Example SSE payload delivered when `event_type == cash_dividend_corporateaction_event`.',
                  summary: 'Cash dividend inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T12:24:58.807230Z',
                      ca: {
                        currency: 'USD',
                        cusip: '037833100',
                        ex_date: '2026-05-09',
                        foreign: false,
                        id: '1dbc7685-9517-4a77-a236-8527d49cefdc',
                        payable_date: '2026-05-15',
                        process_date: '2026-05-15',
                        rate: '0.24',
                        record_date: '2026-05-12',
                        special: false,
                        symbol: 'AAPL',
                      },
                      event_id: '01J9RPMV5TKB8WX3M4F1KZ7QH2',
                      event_type: 'cash_dividend_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                CashMerger: {
                  description:
                    'Example SSE payload delivered when `event_type == cash_merger_corporateaction_event`.',
                  summary: 'Cash merger inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T15:42:11.118274Z',
                      ca: {
                        acquiree_cusip: '90184L102',
                        acquiree_symbol: 'TWTR',
                        acquirer_cusip: '912656104',
                        acquirer_symbol: 'X',
                        currency: 'USD',
                        effective_date: '2026-04-01',
                        id: 'f8489167-4e4b-431d-a0be-6017ae1cf08a',
                        payable_date: '2026-04-05',
                        process_date: '2026-04-01',
                        rate: '54.20',
                      },
                      event_id: '01J9RQ5HNZQK7M3RDVJ8XBPCT1',
                      event_type: 'cash_merger_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                EquityPartialCall: {
                  description:
                    'Example SSE payload delivered when `event_type == equity_partial_call_corporateaction_event`.',
                  summary: 'Equity partial call inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-19T23:26:46.853262Z',
                      ca: {
                        currency: 'USD',
                        cusip: '123456789',
                        id: 'b2f8b1a4-4c4a-4e8e-9c9a-1f3b8a7c5d6e',
                        lottery_date: '2026-06-08',
                        lottery_type: 'original',
                        payable_date: '2026-06-15',
                        price: '25.00',
                        process_date: '2026-06-10',
                        record_date: '2026-06-05',
                        results_publication_date: '2026-06-09',
                        symbol: 'EXMP',
                      },
                      event_id: '01J9RSGD8JR2A4K7MZNTPVQ5XW',
                      event_type: 'equity_partial_call_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                ForwardSplit: {
                  description:
                    'Example SSE payload delivered when `event_type == forward_split_corporateaction_event`.',
                  summary: 'Forward split updated (US)',
                  value: [
                    {
                      action: 'update',
                      at: '2026-03-19T22:50:11.729329Z',
                      ca: {
                        currency: 'USD',
                        cusip: '67066G104',
                        ex_date: '2026-06-10',
                        id: '78467a10-9aa2-4222-8927-abcdef012345',
                        new_rate: '10',
                        old_rate: '1',
                        payable_date: '2026-06-09',
                        process_date: '2026-06-07',
                        record_date: '2026-06-06',
                        symbol: 'NVDA',
                      },
                      event_id: '01KM5CDQXQAE67Z5NHCJZHQ5XV',
                      event_type: 'forward_split_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                NameChange: {
                  description:
                    'Example SSE payload delivered when `event_type == name_change_corporateaction_event`.',
                  summary: 'Name change inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T00:15:42.318901Z',
                      ca: {
                        currency: 'USD',
                        id: 'c1a2b3c4-d5e6-4f78-8912-abcdef012345',
                        new_cusip: '30303M102',
                        new_symbol: 'META',
                        old_cusip: '30303M102',
                        old_symbol: 'FB',
                        process_date: '2026-06-09',
                      },
                      event_id: '01KM5CDZN6KX5V8WQ8KXDH917J',
                      event_type: 'name_change_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                Redemption: {
                  description:
                    'Example SSE payload delivered when `event_type == redemption_corporateaction_event`.',
                  summary: 'Redemption inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T12:24:52.325158Z',
                      ca: {
                        currency: 'USD',
                        cusip: '987654321',
                        id: '4e5f6a7b-8c9d-4e01-a234-56789abcdef0',
                        payable_date: '2026-07-03',
                        process_date: '2026-07-01',
                        rate: '10.00',
                        symbol: 'XYZ',
                      },
                      event_id: '01J9RVB6Y4ZK8M3N7QD2WX1RFP',
                      event_type: 'redemption_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                Reorganization: {
                  description:
                    'Example SSE payload delivered when `event_type == reorganization_corporateaction_event`.',
                  summary: 'Reorganization inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T13:12:03.500000Z',
                      ca: {
                        cash_rate: '5.00',
                        currency: 'USD',
                        cusip: '111222333',
                        effective_date: '2026-08-15',
                        id: '6a7b8c9d-0e1f-4234-5678-90abcdef1234',
                        payable_date: '2026-08-20',
                        process_date: '2026-08-15',
                        stock_movements: [
                          { cusip: '444555666', new_rate: '1', source_rate: '10', symbol: 'NEWCO' },
                        ],
                        symbol: 'OLDCO',
                      },
                      event_id: '01KM5CE7CNA84WKP9M7T9BM2EX',
                      event_type: 'reorganization_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                ReverseSplit: {
                  description:
                    'Example SSE payload delivered when `event_type == reverse_split_corporateaction_event`.',
                  summary: 'Reverse split inserted (non-US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T14:00:00.000000Z',
                      ca: {
                        currency: 'GBP',
                        ex_date: '2026-09-01',
                        id: '7b8c9d0e-1f23-4456-7890-abcdef123456',
                        new_cusip: 'G12345679',
                        new_isin: 'GB0001234568',
                        new_rate: '1',
                        old_cusip: 'G12345678',
                        old_isin: 'GB0001234567',
                        old_rate: '20',
                        payable_date: '2026-09-02',
                        process_date: '2026-09-01',
                        record_date: '2026-08-30',
                        symbol: 'EXMP.L',
                      },
                      event_id: '01KM5CEF44KN9DZNWV9NV456V1',
                      event_type: 'reverse_split_corporateaction_event',
                      region: 'non_us',
                    },
                  ],
                },
                RightsDistribution: {
                  description:
                    'Example SSE payload delivered when `event_type == rights_distribution_corporateaction_event`.',
                  summary: 'Rights distribution inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T14:30:15.100000Z',
                      ca: {
                        currency: 'USD',
                        ex_date: '2026-05-15',
                        expiration_date: '2026-06-15',
                        id: '8c9d0e1f-2345-4678-9012-abcdef234567',
                        new_cusip: '123456790',
                        new_symbol: 'EXMPR',
                        payable_date: '2026-05-22',
                        process_date: '2026-05-20',
                        rate: '0.25',
                        record_date: '2026-05-18',
                        source_cusip: '123456789',
                        source_symbol: 'EXMP',
                      },
                      event_id: '01KM5CEPVKF869Z7RD7EJNP360',
                      event_type: 'rights_distribution_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                SpinOff: {
                  description:
                    'Example SSE payload delivered when `event_type == spin_off_corporateaction_event`.',
                  summary: 'Spin-off updated (US)',
                  value: [
                    {
                      action: 'update',
                      at: '2026-03-20T15:00:22.220000Z',
                      ca: {
                        currency: 'USD',
                        ex_date: '2026-04-08',
                        id: '9d0e1f23-4567-4890-1234-abcdef345678',
                        new_cusip: '9344D2109',
                        new_rate: '0.241917',
                        new_symbol: 'WBD',
                        payable_date: '2026-04-11',
                        process_date: '2026-04-08',
                        record_date: '2026-04-05',
                        source_cusip: '00206R102',
                        source_rate: '1',
                        source_symbol: 'T',
                      },
                      event_id: '01KM5CEYK2TRA4S2456P21NJZ0',
                      event_type: 'spin_off_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                StockAndCashMerger: {
                  description:
                    'Example SSE payload delivered when `event_type == stock_and_cash_merger_corporateaction_event`.',
                  summary: 'Stock-and-cash merger inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T15:30:45.300000Z',
                      ca: {
                        acquiree_cusip: '35137L204',
                        acquiree_rate: '1',
                        acquiree_symbol: 'FOXA',
                        acquirer_cusip: '254687106',
                        acquirer_rate: '0.35',
                        acquirer_symbol: 'DIS',
                        cash_rate: '10.00',
                        currency: 'USD',
                        effective_date: '2026-05-01',
                        id: '0e1f2345-6789-4a01-b234-cdef56789012',
                        payable_date: '2026-05-05',
                        process_date: '2026-05-01',
                      },
                      event_id: '01KM5CF6AHE2DGEP087XGX6XDW',
                      event_type: 'stock_and_cash_merger_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                StockDividend: {
                  description:
                    'Example SSE payload delivered when `event_type == stock_dividend_corporateaction_event`.',
                  summary: 'Stock dividend inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T16:00:00.400000Z',
                      ca: {
                        currency: 'USD',
                        cusip: '123456789',
                        ex_date: '2026-05-28',
                        id: '1f234567-89ab-4c01-d234-ef5678901234',
                        payable_date: '2026-06-01',
                        process_date: '2026-06-01',
                        rate: '0.05',
                        record_date: '2026-05-30',
                        symbol: 'EXMP',
                      },
                      event_id: '01KM5CFE200AT1VX7S34MY33YT',
                      event_type: 'stock_dividend_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                StockMerger: {
                  description:
                    'Example SSE payload delivered when `event_type == stock_merger_corporateaction_event`.',
                  summary: 'Stock merger inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T16:30:11.500000Z',
                      ca: {
                        acquiree_cusip: '555666777',
                        acquiree_rate: '1',
                        acquiree_symbol: 'SMLCO',
                        acquirer_cusip: '222333444',
                        acquirer_rate: '0.75',
                        acquirer_symbol: 'BIGCO',
                        currency: 'USD',
                        effective_date: '2026-07-15',
                        id: '23456789-abcd-4e01-f234-567890123456',
                        payable_date: '2026-07-18',
                        process_date: '2026-07-15',
                      },
                      event_id: '01KM5CFNSFKSQR5SAEEJ783SWY',
                      event_type: 'stock_merger_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                UnitSplit: {
                  description:
                    'Example SSE payload delivered when `event_type == unit_split_corporateaction_event`.',
                  summary: 'Unit split inserted (US)',
                  value: [
                    {
                      action: 'insert',
                      at: '2026-03-20T17:00:30.600000Z',
                      ca: {
                        alternate_cusip: '888999002',
                        alternate_rate: '0.5',
                        alternate_symbol: 'SPACW',
                        currency: 'USD',
                        effective_date: '2026-08-01',
                        id: '3456789a-bcde-4f01-2345-67890abcdef1',
                        new_cusip: '888999001',
                        new_rate: '1',
                        new_symbol: 'SPAC',
                        old_cusip: '888999000',
                        old_rate: '1',
                        old_symbol: 'SPACU',
                        payable_date: '2026-08-03',
                        process_date: '2026-08-01',
                      },
                      event_id: '01KM5CFXGY9EYPZRTCVJX88FQ8',
                      event_type: 'unit_split_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
                WorthlessRemoval: {
                  description:
                    'Example SSE payload delivered when `event_type == worthless_removal_corporateaction_event`.',
                  summary: 'Worthless removal deleted (US)',
                  value: [
                    {
                      action: 'delete',
                      at: '2026-03-20T17:30:00.700000Z',
                      ca: {
                        currency: 'USD',
                        cusip: '777888999',
                        id: '456789ab-cdef-4012-3456-7890abcdef12',
                        process_date: '2026-09-15',
                        symbol: 'DEADCO',
                      },
                      event_id: '01KM5CG58DTRZ8RKZY3KNYMN3D',
                      event_type: 'worthless_removal_corporateaction_event',
                      region: 'us',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CorporateActionEventSchema))),
            },
          },
          description:
            'Connected. Corporate-action events will now start streaming as long as you keep the connection open.',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      servers: [
        { description: 'Production', url: 'https://stream.data.alpaca.markets' },
        { description: 'Sandbox', url: 'https://stream.data.sandbox.alpaca.markets' },
      ],
      summary: 'Subscribe to Corporate Actions Events (SSE)',
      tags: ['Corporate actions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CorporateActionEventTypeSchema)),
            ),
          ),
          region: Schema.Literals(['all', 'us', 'non_us']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          since: Schema.optionalKey(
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
          since_id: Schema.optionalKey(EventIdSchema),
          until_id: Schema.optionalKey(EventIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'last-event-id': Schema.optionalKey(EventIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/prices',
    describeRoute({
      description:
        'This endpoint returns the latest prices for the given fixed income securities.\n',
      operationId: 'FixedIncomeLatestPrices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                prices: {
                  value: {
                    prices: {
                      US912797KJ59: {
                        p: 99.6459,
                        t: '2025-02-14T20:58:00.648Z',
                        ytm: 4.249,
                        ytw: 4.249,
                      },
                      US912797KS58: {
                        p: 99.3193,
                        t: '2025-02-14T20:58:00.648Z',
                        ytm: 4.2245,
                        ytw: 4.2245,
                      },
                      US912797LB15: {
                        p: 98.9927,
                        t: '2025-02-14T20:58:00.648Z',
                        ytm: 4.2165,
                        ytw: 4.2165,
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FixedIncomeLatestPricesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest prices',
      tags: ['Fixed income'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ isins: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/quotes',
    describeRoute({
      description:
        'This endpoint returns the latest quotes for the given fixed income securities.\n',
      operationId: 'FixedIncomeLatestQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    quotes: {
                      US912797SX61: {
                        ams: 1000,
                        ap: 99.91958333,
                        as: 1000000,
                        aytm: 2.226923,
                        aytw: 2.226923,
                        bms: 1000,
                        bp: 99.81091667,
                        bs: 1000000,
                        bytm: 5.236154,
                        bytw: 5.236154,
                        t: '2026-05-21T06:56:01.882466873Z',
                      },
                      US912810SK51: {
                        ams: 1000,
                        ap: 63.06436526,
                        as: 1000000,
                        aytm: 5.08819,
                        aytw: 5.08819,
                        bms: 1000,
                        bp: 60.60009769,
                        bs: 1000000,
                        bytm: 5.338343,
                        bytw: 5.338343,
                        t: '2026-05-21T07:27:53.683424845Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FixedIncomeLatestQuotesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest quotes',
      tags: ['Fixed income'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isins: Schema.String,
          trade_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/logos/:symbol',
    describeRoute({
      description: 'Get the image of the company logo for the given symbol.',
      operationId: 'Logos',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Logos',
      tags: ['Logos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placeholder: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/news',
    describeRoute({
      description:
        'Returns the latest news articles across stocks and crypto. By default, returns the latest 10 news articles.\n',
      operationId: 'News',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'news-response-example': {
                  value: {
                    news: [
                      {
                        author: '',
                        content:
                          "Following the release of SpaceX's third-quarter 2026 financial results, several analysts have updated their outlook on the company. UBS maintained a Buy rating while raising its price target to $230 from $210. Additionally, Wells Fargo maintained an Overweight rating and increased its price target to $274 from $214. These adjustments reflect analyst reactions to the company's reported revenue growth and strategic focus on artificial intelligence.",
                        created_at: '2026-10-21T15:02:10Z',
                        headline: 'Analysts Adjust Price Targets for SpaceX Following Q3 Results',
                        id: 100536145,
                        images: [],
                        source: 'fiscal.ai',
                        summary:
                          "Financial institutions including UBS and Wells Fargo have updated their price targets for SpaceX following the company's third-quarter earnings report.",
                        symbols: ['SPCX'],
                        updated_at: '2026-10-21T15:02:10Z',
                        url: 'https://www.moomoo.com/stock/SPCX-US/news?chain_id=Name1K9-3FXPhg.1lcj000&global_content=%7B%22promote_id%22%3A13764,%22sub_promote_id%22%3A64,%22f%22%3A%22www.moomoo.com%2Fcommunity%2Fprofile%2F105275796%2Fpost%2Fall%22%7D',
                      },
                      {
                        author: 'Badar Shaikh',
                        content:
                          "<p>It was yet another eventful week for <strong>Tesla Inc</strong> (NASDAQ:TSLA) and CEO <strong>Elon Musk</strong> amid the Roadster's high-flying debut, questions about a possible SpaceX merger and more.</p>",
                        created_at: '2026-10-18T12:51:02Z',
                        headline:
                          "This Week in TSLA: Roadster's Flying Debut, Cybercab Speeding in School Zones, SpaceX Merger and More",
                        id: 62429279,
                        images: [
                          {
                            size: 'large',
                            url: 'https://cdn.benzinga.com/files/images/story/2026/10/18/Kaunas--Lithuania-2022---April-14-Tesla-.jpg?width=2048&height=1536',
                          },
                          {
                            size: 'small',
                            url: 'https://cdn.benzinga.com/files/images/story/2026/10/18/Kaunas--Lithuania-2022---April-14-Tesla-.jpg?width=1024&height=768',
                          },
                          {
                            size: 'thumb',
                            url: 'https://cdn.benzinga.com/files/images/story/2026/10/18/Kaunas--Lithuania-2022---April-14-Tesla-.jpg?width=250&height=187',
                          },
                        ],
                        source: 'benzinga',
                        summary:
                          'This week, Tesla unveiled its flying Roadster, faced Cybercab questions and merger speculation with SpaceX.',
                        symbols: ['SPCX', 'TSLA'],
                        updated_at: '2026-10-18T12:51:02Z',
                        url: 'https://www.benzinga.com/markets/tech/26/10/62429279/this-week-in-tsla-roadsters-flying-debut-cybercab-speeding-in-school-zones-spacex-merger-and-more',
                      },
                    ],
                    next_page_token: 'MTc5MjMyNzg2MjAwMDAwMDAwMHw2MjQyOTI3OQ==',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewsRespSchema)),
            },
          },
          description: 'OK',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'News articles',
      tags: ['News'],
    }),
    validator(
      'query',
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
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AAPL,TSLA,BTCUSD'] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ),
          ),
          include_content: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          exclude_contentless: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/bars',
    describeRoute({
      description:
        'The historical option bars API provides aggregates for a list of option symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
      operationId: 'optionBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: {
                      AAPL240419P00140000: [
                        {
                          c: 0.34,
                          h: 0.38,
                          l: 0.34,
                          n: 7,
                          o: 0.38,
                          t: '2024-01-18T05:00:00Z',
                          v: 12,
                          vw: 0.3525,
                        },
                      ],
                    },
                    next_page_token: 'QUFQTHxNfDIwMjItMDEtMDNUMDk6MDA6MDAuMDAwMDAwMDAwWg==',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionBarsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical bars',
      tags: ['Option'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          timeframe: Schema.String,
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/meta/conditions/:ticktype',
    describeRoute({
      description: 'Returns the mapping between the condition codes and names.',
      operationId: 'OptionMetaConditions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptionConditionsSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Condition codes',
      tags: ['Option'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticktype: Schema.Literals(['trade', 'quote']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/meta/exchanges',
    describeRoute({
      description:
        'Returns the mapping between the option exchange codes and the corresponding exchange names.',
      operationId: 'OptionMetaExchanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptionExchangesSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Exchange codes',
      tags: ['Option'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/quotes/latest',
    describeRoute({
      description:
        'The latest multi-quotes endpoint provides the latest bid and ask prices for each given contract symbol.\n',
      operationId: 'OptionLatestQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    quotes: {
                      AAPL240419P00140000: {
                        ap: 0.16,
                        as: 669,
                        ax: 'w',
                        bp: 0.15,
                        bs: 164,
                        bx: 'W',
                        c: 'A',
                        t: '2024-02-28T15:30:28.046330624Z',
                      },
                      AAPL250321C00190000: {
                        ap: 17,
                        as: 622,
                        ax: 'X',
                        bp: 16.75,
                        bs: 368,
                        bx: 'X',
                        c: ' ',
                        t: '2024-02-28T15:47:13.663636224Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionLatestQuotesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest quotes',
      tags: ['Option'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          feed: Schema.Literals(['opra', 'indicative']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('opra')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/snapshots',
    describeRoute({
      description:
        'The snapshots endpoint provides the latest trade, latest quote and greeks for each given contract symbol.\n',
      operationId: 'OptionSnapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                snapshots: {
                  value: {
                    next_page_token: 'QUFQTDI0MDYyMTAwMDIyMHwx',
                    snapshots: {
                      AAPL240426C00162500: {
                        greeks: {
                          delta: 0.7521304109871954,
                          gamma: 0.06241426404871288,
                          rho: 0.009910739032549095,
                          theta: -0.2847623059595503,
                          vega: 0.047540520834498785,
                        },
                        impliedVolatility: 0.3372405712050441,
                        latestQuote: {
                          ap: 4.3,
                          as: 91,
                          ax: 'B',
                          bp: 4.15,
                          bs: 16,
                          bx: 'C',
                          c: 'A',
                          t: '2024-04-22T19:59:59.992734208Z',
                        },
                        latestTrade: {
                          c: 'I',
                          p: 4.1,
                          s: 1,
                          t: '2024-04-22T19:57:32.589554432Z',
                          x: 'A',
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionSnapshotsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Snapshots',
      tags: ['Option'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          feed: Schema.Literals(['opra', 'indicative']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('opra')),
          ),
          updated_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/snapshots/:underlying_symbol',
    describeRoute({
      description:
        'The option chain endpoint provides the latest trade, latest quote, and greeks for each contract symbol of the underlying symbol.\n',
      operationId: 'OptionChain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                snapshots: {
                  value: {
                    next_page_token: 'QUFQTDI0MDYyMTAwMDIyMHwx',
                    snapshots: {
                      AAPL240426C00162500: {
                        greeks: {
                          delta: 0.7521304109871954,
                          gamma: 0.06241426404871288,
                          rho: 0.009910739032549095,
                          theta: -0.2847623059595503,
                          vega: 0.047540520834498785,
                        },
                        impliedVolatility: 0.3372405712050441,
                        latestQuote: {
                          ap: 4.3,
                          as: 91,
                          ax: 'B',
                          bp: 4.15,
                          bs: 16,
                          bx: 'C',
                          c: 'A',
                          t: '2024-04-22T19:59:59.992734208Z',
                        },
                        latestTrade: {
                          c: 'I',
                          p: 4.1,
                          s: 1,
                          t: '2024-04-22T19:57:32.589554432Z',
                          x: 'A',
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionSnapshotsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Option chain',
      tags: ['Option'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ underlying_symbol: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed: Schema.Literals(['opra', 'indicative']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('opra')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          updated_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
          strike_price_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          strike_price_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/trades',
    describeRoute({
      description:
        'The historical option trades API provides trade data for a list of contract symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
      operationId: 'OptionTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    next_page_token:
                      'QUFQTHwyMDIyLTAxLTAzVDA5OjAwOjAwLjI0NDgzOTY4MFp8UHwwOTIyMzM3MjAzNjg1NDc3NTgxMA==',
                    trades: {
                      AAPL240112C00182500: [
                        { c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' },
                        { c: 'g', p: 0.34, s: 1, t: '2024-01-18T16:02:38.994758144Z', x: 'C' },
                      ],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionTradesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical trades',
      tags: ['Option'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/trades/latest',
    describeRoute({
      description:
        'The latest multi-trades endpoint provides the latest historical trade data for multiple given contract symbols.\n',
      operationId: 'OptionLatestTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    trades: {
                      AAPL250321C00190000: {
                        c: 'e',
                        p: 17.15,
                        s: 900,
                        t: '2024-02-28T15:26:12.728701696Z',
                        x: 'B',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OptionLatestTradesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest trades',
      tags: ['Option'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          feed: Schema.Literals(['opra', 'indicative']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('opra')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/screener/:market_type/movers',
    describeRoute({
      description:
        "Returns the top market movers (gainers and losers) based on real time SIP data.\nThe change for each symbol is calculated from the previous closing price and the latest closing price.\n\nFor stocks, the endpoint resets at market open. Until then, it shows the previous market day's movers.\nThe data is split-adjusted. Only tradable symbols in exchanges are included.\n\nFor crypto, the endpoint resets at midnight.",
      operationId: 'Movers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                movers: {
                  value: {
                    gainers: [
                      { change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' },
                      { change: 0.03, percent_change: 85.63, price: 0.0594, symbol: 'GRCYW' },
                    ],
                    last_updated: '2022-03-10T17:53:30.088309839Z',
                    losers: [
                      { change: -0.26, percent_change: -63.07, price: 0.1502, symbol: 'MTACW' },
                      { change: -3.61, percent_change: -51.21, price: 3.435, symbol: 'TIG' },
                    ],
                    market_type: 'stocks',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MoversRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Top market movers',
      tags: ['Screener'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ market_type: MarketTypeSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/screener/stocks/most-actives',
    describeRoute({
      description:
        'Returns the most active stocks by volume or trade count based on real time SIP data. By default, returns the top 10 symbols by volume.\n',
      operationId: 'MostActives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MostActivesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Most active stocks',
      tags: ['Screener'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          by: Schema.Literals(['volume', 'trades']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('volume')),
          ),
          top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
