import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CommonNTAActivityV2Schema = Schema.Struct({
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Optional group ID which can help grouping together related activities',
    }),
  ),
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The date when the activity was booked' }),
}).annotate({ description: 'Shared fields for non-trade (NTA) activity records.' })

export type CommonNTAActivityV2 = Schema.Schema.Type<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The ID that DTCC assigned to this transfer',
  }),
  hold_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Hold date when the transfers settle' }),
  ),
  request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID for original ACATS request',
  }),
})

export type CommonAcatActivityV2 = Schema.Schema.Type<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonAcatActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Automated customer account transfer service (cash)' })

export type AcatcActivityV2 = Schema.Schema.Type<typeof AcatcActivityV2Schema>

export const AcatsActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonAcatActivityV2Schema
  const M2 = Schema.Struct({
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Automated customer account transfer service (stock)' })

export type AcatsActivityV2 = Schema.Schema.Type<typeof AcatsActivityV2Schema>

export const AccountStatusSchema = Schema.Literals([
  'INACTIVE',
  'PAPER_ONLY',
  'ONBOARDING',
  'SUBMISSION_FAILED',
  'SUBMITTED',
  'ACCOUNT_UPDATED',
  'APPROVAL_PENDING',
  'ACTIVE',
  'REJECTED',
  'ACCOUNT_CLOSED',
  'APPROVED',
  'ACCOUNT_CLOSED_PENDING',
  'ACTION_REQUIRED',
  'LIMITED',
]).annotate({
  description:
    'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
  jsonSchemaExamples: ['ACTIVE'],
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const AccountSchema = Schema.Struct({
  account_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account activity by user is prohibited.',
    }),
  ),
  account_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Account number.' }),
  ),
  accrued_fees: Schema.optionalKey(Schema.String.annotate({ description: 'The fees collected.' })),
  balance_asof: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the snapshot for `last_*` fields',
      jsonSchemaExamples: ['2021-04-01'],
    }),
  ),
  buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
    }),
  ),
  cash: Schema.optionalKey(Schema.String.annotate({ description: 'Cash Balance\n' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp this account was created at\n' }),
  ),
  crypto_status: Schema.optionalKey(AccountStatusSchema),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'USD\n', jsonSchemaExamples: ['USD'] }),
  ),
  equity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cash + long_market_value + short_market_value' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Account Id.\n' }),
  initial_margin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reg T initial margin requirement (continuously updated value)',
    }),
  ),
  intraday_adjustments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
      jsonSchemaExamples: ['0'],
    }),
  ),
  last_equity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Equity as of previous trading day at 16:00:00 ET' }),
  ),
  last_maintenance_margin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your maintenance margin requirement on the previous trading day',
    }),
  ),
  long_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Real-time MtM value of all long positions held in the account\n',
    }),
  ),
  maintenance_margin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maintenance margin requirement (continuously updated value)',
    }),
  ),
  multiplier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
    }),
  ),
  non_marginable_buying_power: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current available non-margin dollar buying power' }),
  ),
  options_approved_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      jsonSchemaExamples: [3],
    }),
  ),
  options_buying_power: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your buying power for options trading\n' }),
  ),
  options_trading_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      jsonSchemaExamples: [3],
    }),
  ),
  pending_reg_taf_fees: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pending regulatory fees for the account.\n' }),
  ),
  pending_transfer_in: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cash pending transfer in.' }),
  ),
  pending_transfer_out: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cash pending transfer out.' }),
  ),
  portfolio_value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
    }),
  ),
  regt_buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
    }),
  ),
  short_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Real-time MtM value of all short positions held in the account',
    }),
  ),
  shorting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to denote whether or not the account is permitted to short',
    }),
  ),
  sma: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
    }),
  ),
  status: AccountStatusSchema,
  trade_suspended_by_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'User setting. If true, the account is not allowed to place orders.',
    }),
  ),
  trading_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is not allowed to place orders.\n',
    }),
  ),
  transfers_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is not allowed to request money transfers.',
    }),
  ),
}).annotate({
  description:
    "The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only.\n",
  jsonSchemaExamples: [
    {
      account_blocked: false,
      account_number: '010203ABCD',
      balance_asof: '2023-09-27',
      buying_power: '262113.632',
      cash: '-23140.2',
      created_at: '2019-06-12T22:47:07.99658Z',
      currency: 'USD',
      equity: '103820.56',
      id: 'e6fe16f3-64a4-4921-8928-cadf02f92f98',
      initial_margin: '63480.38',
      intraday_adjustments: '0',
      last_equity: '103529.24',
      last_maintenance_margin: '38000.832',
      long_market_value: '126960.76',
      maintenance_margin: '38088.228',
      multiplier: '4',
      options_approved_level: 2,
      options_buying_power: '40340.18',
      options_trading_level: 1,
      pending_reg_taf_fees: '0',
      portfolio_value: '103820.56',
      regt_buying_power: '80680.36',
      short_market_value: '0',
      shorting_enabled: true,
      sma: '0',
      status: 'ACTIVE',
      trade_suspended_by_user: false,
      trading_blocked: false,
      transfers_blocked: false,
    },
  ],
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountConfigurationsSchema = Schema.Struct({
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
}).annotate({
  description:
    'The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs.',
  jsonSchemaExamples: [
    {
      disable_overnight_trading: false,
      fractional_trading: true,
      max_margin_multiplier: '4',
      no_shorting: false,
      suspend_trade: false,
      trade_confirm_email: 'all',
    },
  ],
})

export type AccountConfigurations = Schema.Schema.Type<typeof AccountConfigurationsSchema>

export const ActivityEventV2AssetSchema = Schema.Struct({
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CUSIP. Only present for US assets when permitted by licensing.',
      jsonSchemaExamples: ['037833100'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
      jsonSchemaExamples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
      jsonSchemaExamples: ['US0378331005'],
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol. For options, the contract symbol.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
}).annotate({
  description:
    'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  jsonSchemaExamples: [
    { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
    { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
  ],
})

export type ActivityEventV2Asset = Schema.Schema.Type<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = Schema.Struct({
  activity_subtype: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sub category for activity type, if any' }),
  ),
  activity_type: Schema.String.annotate({
    description: 'The type of the activity, which can be trade or any of the non trade activities',
  }),
  asset: Schema.optionalKey(ActivityEventV2AssetSchema),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of event' }),
  currency: Schema.String.annotate({ description: 'Currency code in ISO format' }),
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'Lexically sortable, monotonically increasing character string',
  }),
  executed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Execution time for the activity event' }),
  net_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The net amount of money (positive or negative) associated with the activity',
    }),
  ),
  previous_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price of the security involved with the activity' }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quantity of the security involved with the activity',
    }),
  ),
  ref_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
  }),
  settle_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Date when the activity settled' }),
  status: Schema.String.annotate({ description: 'Status of the activity' }),
  swap_fee_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
    }),
  ),
}).annotate({ description: 'Represents the common fields for all Activity V2 Events' })

export type ActivityEventV2CommonFields = Schema.Schema.Type<
  typeof ActivityEventV2CommonFieldsSchema
>

export const ActivityV2DetailTRDSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Asset ID (For options this represents the option contract ID)',
  }),
  client_order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order ID provided by the customer' }),
  ),
  commission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Commission to collect from the account holder' }),
  ),
  cum_qty: Schema.String.annotate({ description: 'Total filled quantity on the order' }),
  cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the security involved with the activity' }),
  ),
  execution_type: Schema.Literals(['fill', 'partial_fill', 'trade_correct', 'trade_bust']).annotate(
    { description: 'The execution type' },
  ),
  leaves_qty: Schema.String.annotate({
    description: 'Unfilled quantity on the order, when order is filled value could be 0',
  }),
  order_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Order ID generated by Alpaca',
  }),
  order_status: Schema.String.annotate({
    description: 'Identifies the current status of the order',
  }),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Settlement currency of the order. Omitted when the order has none.',
    }),
  ),
  side: Schema.Literals(['buy', 'sell']).annotate({
    description: 'Represents what side of the transaction an order was on',
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
}).annotate({ description: 'Activity details for a fill or partial_fill event' })

export type ActivityV2DetailTRD = Schema.Schema.Type<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    ca_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique identifier for this corporate action',
      }),
    ),
    position_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The position_date for this corporate action' }),
    reorg_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reorg identifier, if present in the source corporate action definition',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonCaActivityV2 = Schema.Schema.Type<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Total cash amount paid' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    due_bill_off_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills stop applying for this event' }),
    ),
    due_bill_on_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills begin to apply for this event' }),
    ),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive cash in lieu',
    }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    foreign: Schema.Literals(['true', 'false']).annotate({
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      jsonSchemaExamples: ['false'],
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({ description: 'Cash payout per share' }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    special: Schema.Literals(['true', 'false']).annotate({
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      jsonSchemaExamples: ['false'],
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Substitute payment in lieu of dividend' })

export type DIVSPDActivityV2 = Schema.Schema.Type<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = Schema.Struct({
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  due_bill_off_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills stop applying for this event' }),
  ),
  due_bill_on_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills begin to apply for this event' }),
  ),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  foreign: Schema.Literals(['true', 'false']).annotate({
    description:
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    jsonSchemaExamples: ['false'],
  }),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  rate: Schema.String.annotate({ description: 'Dividend rate per share' }),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  special: Schema.Literals(['true', 'false']).annotate({
    description:
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    jsonSchemaExamples: ['false'],
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
})

export type CommonCDIVActivityV2 = Schema.Schema.Type<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonCDIVActivityV2Schema
  const M2 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Total cash amount paid' }),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the dividend or return of capital',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
})

export type CDIVActivityV2 = Schema.Schema.Type<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = Schema.Struct({
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  rate: Schema.String.annotate({ description: 'Dividend rate per share' }),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
})

export type CommonSDIVActivityV2 = Schema.Schema.Type<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSDIVActivityV2Schema
  const M2 = Schema.Struct({
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the dividend',
    }),
    new_qty: Schema.String.annotate({
      description: 'The total number of shares after the dividend',
    }),
    paid_qty: Schema.String.annotate({ description: 'The paid quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Stock dividend' })

export type SDIVActivityV2 = Schema.Schema.Type<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Cash amount paid for this leg' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the capital gains distribution',
    }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    long_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Long-term capital gains distribution rate per share, when applicable',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({
      description: 'Distribution rate per share for this leg (LTCG or STCG)',
    }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    short_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short-term capital gains distribution rate per share, when applicable',
      }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
})

export type CGDActivityV2 = Schema.Schema.Type<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = Schema.Struct({
  new_cusip: Schema.String.annotate({ description: 'CUSIP of the new security after the split' }),
  new_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the new security after the split' }),
  ),
  new_rate: Schema.String.annotate({ description: 'Ratio of new shares received' }),
  old_cusip: Schema.String.annotate({ description: 'CUSIP of the old security before the split' }),
  old_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the old security before the split' }),
  ),
  old_rate: Schema.String.annotate({ description: 'Ratio of old shares exchanged' }),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
})

export type CommonSplitActivityV2 = Schema.Schema.Type<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    new_qty: Schema.String.annotate({ description: 'The new quantity after the split' }),
    old_qty: Schema.String.annotate({ description: 'The old quantity before the split' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonSplitStockActivityV2 = Schema.Schema.Type<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    due_bill_redemption_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills related to the split are redeemed' }),
    ),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({ description: 'The symbol of the security being split' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Forward stock split' })

export type ForwardSplitActivityV2 = Schema.Schema.Type<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    new_symbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'Symbol of the new security after the split' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Reverse stock split' })

export type ReverseSplitActivityV2 = Schema.Schema.Type<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    alternate_cusip: Schema.String.annotate({
      description: 'CUSIP for the alternate security after the split',
    }),
    alternate_isin: Schema.optionalKey(
      Schema.String.annotate({ description: 'ISIN for the alternate security after the split' }),
    ),
    alternate_qty: Schema.String.annotate({ description: 'Quantity of alternate shares received' }),
    alternate_rate: Schema.String.annotate({ description: 'Ratio of alternate shares received' }),
    alternate_symbol: Schema.String.annotate({
      description: 'Symbol for the alternate security after the split',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When the unit split becomes effective' }),
    new_symbol: Schema.String.annotate({
      description: 'Symbol of the new security after the split',
    }),
    old_symbol: Schema.String.annotate({
      description: 'Symbol of the old security before the split',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Unit split' })

export type UnitSplitActivityV2 = Schema.Schema.Type<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = Schema.Struct({
  due_bill_redemption_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills related to the spinoff are redeemed' }),
  ),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  new_cusip: Schema.String.annotate({ description: 'CUSIP of the new security' }),
  new_isin: Schema.optionalKey(Schema.String.annotate({ description: 'ISIN of the new security' })),
  new_price: Schema.String.annotate({
    description: 'Market price of new shares after the spinoff',
  }),
  new_rate: Schema.String.annotate({ description: 'Ratio of new shares received' }),
  new_symbol: Schema.String.annotate({ description: 'Symbol of the new security' }),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the parent security' }),
  source_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the parent security' }),
  ),
  source_price: Schema.String.annotate({
    description: 'Market price of parent shares before the spinoff',
  }),
  source_rate: Schema.String.annotate({ description: 'Ratio of parent shares' }),
  source_symbol: Schema.String.annotate({ description: 'Symbol of the parent security' }),
})

export type CommonSpinoffActivityV2 = Schema.Schema.Type<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSpinoffActivityV2Schema
  const M2 = Schema.Struct({
    new_qty: Schema.String.annotate({ description: 'The new quantity' }),
    source_qty: Schema.String.annotate({ description: 'The source quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Spinoff' })

export type SpinoffActivityV2 = Schema.Schema.Type<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = Schema.Struct({
  acquiree_cusip: Schema.String.annotate({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the acquiree' }),
  ),
  acquiree_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate of the acquiree' }),
  ),
  acquiree_symbol: Schema.String.annotate({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the acquirer' }),
  ),
  acquirer_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the acquirer' }),
  ),
  acquirer_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate of the acquirer' }),
  ),
  acquirer_symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the acquirer' }),
  ),
  effective_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The payable date' }),
})

export type CommonMAActivityV2 = Schema.Schema.Type<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonMAActivityV2Schema
  const M2 = Schema.Struct({
    acquiree_qty: Schema.String.annotate({ description: 'Quantity of the acquiree' }),
    acquirer_qty: Schema.optionalKey(
      Schema.String.annotate({ description: 'Quantity of the acquirer' }),
    ),
    cash_payout: Schema.optionalKey(Schema.String.annotate({ description: 'The cash payout' })),
    cash_rate: Schema.optionalKey(Schema.String.annotate({ description: 'The cash rate' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Merger and acquisition' })

export type MAActivityV2 = Schema.Schema.Type<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = Schema.Struct({
  new_cusip: Schema.String.annotate({ description: 'New CUSIP for the name change' }),
  new_symbol: Schema.String.annotate({ description: 'New symbol for the name change' }),
  old_cusip: Schema.String.annotate({ description: 'Old CUSIP for the name change' }),
  old_symbol: Schema.String.annotate({ description: 'Old symbol for the name change' }),
})

export type CommonNCActivityV2 = Schema.Schema.Type<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonNCActivityV2Schema
  const M2 = Schema.Struct({
    position_qty: Schema.String.annotate({ description: 'The position quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Name change' })

export type NCActivityV2 = Schema.Schema.Type<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    ca_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier for this corporate action',
    }),
    cash_payout: Schema.String.annotate({ description: 'The cash payout' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    payment_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payment date' }),
    qty: Schema.String.annotate({ description: 'Quantity for the redemption' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Redemption' })

export type FixedIncomeRedemptionActivityV2 = Schema.Schema.Type<
  typeof FixedIncomeRedemptionActivityV2Schema
>

export const FixedIncomeInterestTypeSchema = Schema.Literals(['coupon', 'accrued']).annotate({
  description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
  jsonSchemaExamples: ['accrued'],
})

export type FixedIncomeInterestType = Schema.Schema.Type<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = Schema.Struct({
  accrued_interest_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
    }),
  ),
  cash_payout: Schema.String.annotate({
    description: 'The cash payout for this interest activity',
  }),
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  entitled_qty: Schema.String.annotate({
    description: 'The entitled quantity (principal / face amount)',
    jsonSchemaExamples: ['1000'],
  }),
  interest_type: FixedIncomeInterestTypeSchema,
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
      jsonSchemaExamples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
      jsonSchemaExamples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
    }),
  ),
  payment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The payment date' }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Call price used for accrued-interest-on-call variants',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Coupon rate amount (present for regular coupon payments)',
    }),
  ),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The record date' }),
  ),
}).annotate({
  description:
    'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
})

export type CommonFixedIncomeInterestActivityV2 = Schema.Schema.Type<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonFixedIncomeInterestActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Fixed income interest (INT/FI)' })

export type FixedIncomeInterestActivityV2 = Schema.Schema.Type<
  typeof FixedIncomeInterestActivityV2Schema
>

export const CommonREOActivityV2Schema = Schema.Struct({
  cash_payout: Schema.optionalKey(Schema.String.annotate({ description: 'Cash payout amount' })),
  cash_rate: Schema.optionalKey(Schema.String.annotate({ description: 'Cash rate per share' })),
  cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP received on this stock leg' }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Effective date of the reorganization' }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN received on this stock leg' }),
  ),
  new_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'New ratio for this stock leg' }),
  ),
  payable_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Payable date of the reorganization' }),
  qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quantity received on this stock leg' }),
  ),
  removed_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Positive quantity removed from the source position' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the source security' }),
  source_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the source security' }),
  ),
  source_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source position quantity' }),
  ),
  source_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source ratio for this stock leg' }),
  ),
  source_symbol: Schema.String.annotate({
    description: 'Symbol of the source security',
    jsonSchemaExamples: ['CEPT'],
  }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol received on this stock leg',
      jsonSchemaExamples: ['SECZ'],
    }),
  ),
}).annotate({
  description:
    'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
})

export type CommonREOActivityV2 = Schema.Schema.Type<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonREOActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Reorganization (REO)' })

export type REOActivityV2 = Schema.Schema.Type<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    expiration_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'The expiration date for the rights distribution' }),
    ),
    new_cusip: Schema.String.annotate({ description: 'The new CUSIP' }),
    new_qty: Schema.String.annotate({ description: 'The new quantity' }),
    new_symbol: Schema.String.annotate({ description: 'The new symbol' }),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({ description: 'The rate for the rights distribution' }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    source_cusip: Schema.String.annotate({ description: 'The source CUSIP' }),
    source_qty: Schema.String.annotate({ description: 'The source quantity' }),
    source_symbol: Schema.String.annotate({ description: 'The source symbol' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Rights distribution' })

export type RightsDistributionActivityV2 = Schema.Schema.Type<
  typeof RightsDistributionActivityV2Schema
>

export const CommonVOFSubtypeActivityV2Schema = Schema.Struct({
  new_cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the new security' }),
  ),
  new_symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the new security' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the parent security' }),
  source_symbol: Schema.String.annotate({ description: 'Symbol of the parent security' }),
})

export type CommonVOFSubtypeActivityV2 = Schema.Schema.Type<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RightsSubscriptionElectionActivityV2 = Schema.Schema.Type<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TenderOfferActivityV2 = Schema.Schema.Type<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExchangeOfferActivityV2 = Schema.Schema.Type<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WarrantExerciseElectionActivityV2 = Schema.Schema.Type<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    removed_qty: Schema.String.annotate({ description: 'The removed quantity' }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Worthless Removal' })

export type WRMActivityV2 = Schema.Schema.Type<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    new_contract_symbol: Schema.String.annotate({ description: 'The new contract symbol' }),
    new_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    old_contract_symbol: Schema.String.annotate({ description: 'The old contract symbol' }),
    old_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonOPCAActivityV2 = Schema.Schema.Type<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonCDIVActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of cash dividend or return of capital' })

export type OpcaCDIVActivityV2 = Schema.Schema.Type<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSDIVActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of stock dividend' })

export type OpcaSDIVActivityV2 = Schema.Schema.Type<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonMAActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of Mergers & Acquisitions' })

export type OpcaMAActivityV2 = Schema.Schema.Type<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonNCActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of name changes' })

export type OpcaNCActivityV2 = Schema.Schema.Type<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSpinoffActivityV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of spin-offs' })

export type OpcaSPINActivityV2 = Schema.Schema.Type<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    due_bill_redemption_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills related to the split are redeemed' }),
    ),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of forward-splits' })

export type OpcaFSPLITActivityV2 = Schema.Schema.Type<typeof OpcaFSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    alternate_cusip: Schema.String.annotate({
      description: 'CUSIP for the alternate security after the split',
    }),
    alternate_rate: Schema.String.annotate({ description: 'Ratio of alternate shares received' }),
    alternate_symbol: Schema.String.annotate({
      description: 'Symbol for the alternate security after the split',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When the unit split becomes effective' }),
    new_symbol: Schema.String.annotate({
      description: 'Symbol of the new security after the unit split',
    }),
    old_symbol: Schema.String.annotate({
      description: 'The old symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of unit-splits' })

export type OpcaUSPLITActivityV2 = Schema.Schema.Type<typeof OpcaUSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    new_symbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'Symbol of the new security after the split' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Options corporate action of reverse-splits' })

export type OpcaRSPLITActivityV2 = Schema.Schema.Type<typeof OpcaRSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({ description: 'The CUSIP of the underlying security' }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for the underlying capital gains distribution' }),
    ),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the underlying security, when applicable',
      }),
    ),
    long_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Long-term capital gains distribution rate per share, when applicable',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for the underlying capital gains distribution' }),
    ),
    rate: Schema.String.annotate({
      description:
        'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
    }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for the underlying capital gains distribution' }),
    ),
    short_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short-term capital gains distribution rate per share, when applicable',
      }),
    ),
    symbol: Schema.String.annotate({ description: 'The symbol of the underlying security' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
})

export type OpcaCGDActivityV2 = Schema.Schema.Type<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      contract_symbol: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The contract symbol of the security involved with the activity',
        }),
      ),
      cusip: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The CUSIP of the security involved with the activity',
        }),
      ),
      symbol: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The symbol of the security involved with the activity',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => ['group_id'].every((key) => key in input)))
    .annotate({ description: 'Shared fields for option-related non-trade activity records.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonOptionsActivityV2 = Schema.Schema.Type<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Option assignment' })

export type OPASNActivityV2 = Schema.Schema.Type<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Option exercise' })

export type OPEXCActivityV2 = Schema.Schema.Type<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Option expiry' })

export type OPEXPActivityV2 = Schema.Schema.Type<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Trading activity that is paired with the assignment/exercise' })

export type OPTRDActivityV2 = Schema.Schema.Type<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Option cash deliverable for non-standard contracts' })

export type OPCSHActivityV2 = Schema.Schema.Type<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    contra: Schema.String.annotate({ description: 'Contra for the transfer' }),
    external_id: Schema.String.annotate({ description: 'External ID of the transfer' }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Free-of-payment (FOP) transfers' })

export type FOPTActivityV2 = Schema.Schema.Type<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    parent_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ref_id of the parent dividend',
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
    tax_country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
        jsonSchemaExamples: ['THA'],
      }),
    ),
    tax_rate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
        jsonSchemaExamples: ['0.15'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Dividend withholding for non resident aliens' })

export type DIVNRAActivityV2 = Schema.Schema.Type<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    parent_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ref_id of the parent dividend',
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Dividend tax withholding (e.g. foreign withholding on global securities)',
})

export type DIVWHActivityV2 = Schema.Schema.Type<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    journal_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: "The journal's ID" }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Shared fields for journal non-trade activity records.' })

export type CommonJournalActivityV2 = Schema.Schema.Type<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = (() => {
  const M0 = CommonJournalActivityV2Schema
  const M1 = Schema.Struct({
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
        jsonSchemaExamples: ['xstocks'],
      }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Journal entry (stock)' })

export type JNLSActivityV2 = Schema.Schema.Type<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = (() => {
  const M0 = CommonJournalActivityV2Schema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Journal entry (cash)' })

export type JNLCActivityV2 = Schema.Schema.Type<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    bank_transaction_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: "The bank transaction's ID" }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cash withdrawal' })

export type CSWActivityV2 = Schema.Schema.Type<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    execution_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
      }),
    ),
    order_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
      }),
    ),
    swap_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Fee' })

export type FEEActivityV2 = Schema.Schema.Type<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    transfer_id: Schema.String.check(Schema.isUUID()).annotate({
      description: "The transfer's ID",
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Instant funding memopost' })

export type MEMActivityV2 = Schema.Schema.Type<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    symbol: Schema.String.annotate({
      description: 'The symbol of the asset involved with the on chain transaction',
    }),
    transfer_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The transfer ID of the associated deposit or withdrawal',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'On chain transaction (blockchain deposit/withdrawal)',
  jsonSchemaExamples: [
    {
      symbol: 'USDCUSD',
      system_date: '2026-07-31',
      transfer_id: '08d7a129-bd3e-4480-94ff-1a7288166845',
    },
  ],
})

export type OCTActivityV2 = Schema.Schema.Type<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    order_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Order ID of the conversion, when the activity has one.',
      }),
    ),
    swap_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Currency conversion.' })

export type FXTRDActivityV2 = Schema.Schema.Type<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = Schema.Union([
  DIVSPDActivityV2Schema,
  CDIVActivityV2Schema,
  SDIVActivityV2Schema,
  CGDActivityV2Schema,
  ForwardSplitActivityV2Schema,
  ReverseSplitActivityV2Schema,
  UnitSplitActivityV2Schema,
  SpinoffActivityV2Schema,
  MAActivityV2Schema,
  NCActivityV2Schema,
  FixedIncomeRedemptionActivityV2Schema,
  FixedIncomeInterestActivityV2Schema,
  REOActivityV2Schema,
  RightsDistributionActivityV2Schema,
  RightsSubscriptionElectionActivityV2Schema,
  TenderOfferActivityV2Schema,
  ExchangeOfferActivityV2Schema,
  WarrantExerciseElectionActivityV2Schema,
  WRMActivityV2Schema,
  OpcaCDIVActivityV2Schema,
  OpcaSDIVActivityV2Schema,
  OpcaMAActivityV2Schema,
  OpcaNCActivityV2Schema,
  OpcaSPINActivityV2Schema,
  OpcaFSPLITActivityV2Schema,
  OpcaUSPLITActivityV2Schema,
  OpcaRSPLITActivityV2Schema,
  OpcaCGDActivityV2Schema,
  OPASNActivityV2Schema,
  OPEXCActivityV2Schema,
  OPEXPActivityV2Schema,
  OPTRDActivityV2Schema,
  OPCSHActivityV2Schema,
  AcatsActivityV2Schema,
  AcatcActivityV2Schema,
  FOPTActivityV2Schema,
  DIVNRAActivityV2Schema,
  DIVWHActivityV2Schema,
  JNLSActivityV2Schema,
  JNLCActivityV2Schema,
  CSWActivityV2Schema,
  FEEActivityV2Schema,
  MEMActivityV2Schema,
  OCTActivityV2Schema,
  FXTRDActivityV2Schema,
])

export type ActivityV2DetailNTA = Schema.Schema.Type<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = (() => {
  const M0 = ActivityEventV2CommonFieldsSchema
  const M1 = Schema.Struct({
    details: Schema.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Represents an account activity, sent over the Event Streaming API.' })

export type ActivityEventV2 = Schema.Schema.Type<typeof ActivityEventV2Schema>

export const ActivitySubTypeSchema = Schema.String.annotate({
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export type ActivitySubType = Schema.Schema.Type<typeof ActivitySubTypeSchema>

export const ActivityTypeSchema = Schema.Literals([
  'FILL',
  'ACATC',
  'ACATS',
  'ALLOC',
  'CFEE',
  'CGD',
  'CIL',
  'CORR',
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
  'DTCS',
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
  'SEG',
  'SPIN',
  'SPLIT',
  'SSO',
  'SSP',
  'SUB',
  'VOF',
  'WH',
  'FOPT',
  'OCT',
]).annotate({
  description:
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
  jsonSchemaExamples: ['FILL'],
})

export type ActivityType = Schema.Schema.Type<typeof ActivityTypeSchema>

export const ActivityTypeFilterSchema = Schema.Literals([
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
]).annotate({
  description:
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
})

export type ActivityTypeFilter = Schema.Schema.Type<typeof ActivityTypeFilterSchema>

export const AddAssetToWatchlistRequestSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
}).annotate({ description: 'Request format used for appending an asset to an existing watchlist.' })

export type AddAssetToWatchlistRequest = Schema.Schema.Type<typeof AddAssetToWatchlistRequestSchema>

export const AdvancedInstructionsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals(['DMA', 'TWAP', 'VWAP']).annotate({
      description: 'The advanced routing algorithm to use for the order',
      jsonSchemaExamples: ['DMA'],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.Literals(['NYSE', 'NASDAQ', 'ARCA', 'IEX', 'MEMX']).annotate({
      description: 'Target exchange for order execution',
      jsonSchemaExamples: ['NYSE'],
    }),
  ),
  display_qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
      jsonSchemaExamples: ['100'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the algorithm is to be done executing. Must be within current market trading hours',
      jsonSchemaExamples: ['2025-07-21T15:30:00-04:00'],
    }),
  ),
  max_percentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
      jsonSchemaExamples: ['0.314'],
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the algorithm is to start executing. Must be within current market trading hours',
      jsonSchemaExamples: ['2025-07-21T09:30:00-04:00'],
    }),
  ),
}).annotate({
  description:
    'Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router',
  jsonSchemaExamples: [
    { algorithm: 'DMA', destination: 'NYSE', display_qty: '100' },
    {
      algorithm: 'TWAP',
      end_time: '2025-07-21T15:30:00-04:00',
      max_percentage: '0.314',
      start_time: '2025-07-21T09:30:00-04:00',
    },
    {
      algorithm: 'VWAP',
      end_time: '2025-07-21T15:30:00-04:00',
      max_percentage: '0.314',
      start_time: '2025-07-21T09:30:00-04:00',
    },
  ],
})

export type AdvancedInstructions = Schema.Schema.Type<typeof AdvancedInstructionsSchema>

export const AssetAttributeSchema = Schema.Literals([
  'ptp_no_exception',
  'ptp_with_exception',
  'ipo',
  'has_options',
  'options_late_close',
  'fractional_eh_enabled',
  'overnight_tradable',
  'overnight_halted',
]).annotate({
  description:
    "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
  jsonSchemaExamples: ['ptp_no_exception'],
})

export type AssetAttribute = Schema.Schema.Type<typeof AssetAttributeSchema>

export const AssetClassSchema = Schema.Literals([
  'us_equity',
  'us_option',
  'crypto',
  'crypto_perp',
  'treasury',
  'corporate',
  'global_equity',
  'us_index',
  'us_equity_chain',
  'ipo',
]).annotate({
  description:
    'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
  jsonSchemaExamples: ['us_equity'],
})

export type AssetClass = Schema.Schema.Type<typeof AssetClassSchema>

export const ExchangeSchema = Schema.Literals([
  'AMEX',
  'ARCA',
  'BATS',
  'NYSE',
  'NASDAQ',
  'NYSEARCA',
  'OTC',
  'CRYPTO',
  'TXSE',
  'ERSX',
  'CRXL',
  'ASCX',
  'INDEX',
  '',
]).annotate({
  description:
    'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
  jsonSchemaExamples: ['NYSE'],
})

export type Exchange = Schema.Schema.Type<typeof ExchangeSchema>

export const AssetsSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(AssetAttributeSchema).annotate({
      jsonSchemaExamples: [['ptp_no_exception', 'ipo']],
    }),
  ),
  borrow_status: Schema.optionalKey(
    Schema.Literals(['easy_to_borrow', 'hard_to_borrow']).annotate({
      description:
        'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
      jsonSchemaExamples: ['easy_to_borrow'],
    }),
  ),
  class: AssetClassSchema,
  cusip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
      jsonSchemaExamples: ['987654321'],
    }),
  ),
  exchange: ExchangeSchema,
  fractionable: Schema.Boolean.annotate({ description: 'Asset is fractionable or not' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
  }),
  maintenance_margin_requirement: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  margin_requirement_long: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
      jsonSchemaExamples: ['100'],
    }),
  ),
  margin_requirement_short: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
      jsonSchemaExamples: ['30'],
    }),
  ),
  marginable: Schema.Boolean.annotate({ description: 'Asset is marginable or not' }),
  min_order_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum order size. Field available for crypto only.' }),
  ),
  min_trade_increment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount a trade quantity can be incremented by. Field available for crypto only.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The official name of the asset' }),
  price_increment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Amount the price can be incremented by. Field available for crypto only.',
    }),
  ),
  shortable: Schema.Boolean.annotate({ description: 'Asset is shortable or not' }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'active or inactive',
    jsonSchemaExamples: ['active'],
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the asset',
    jsonSchemaExamples: ['AAPL'],
  }),
  tradable: Schema.Boolean.annotate({ description: 'Asset is tradable on Alpaca or not' }),
}).annotate({
  description:
    'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false.\n',
  jsonSchemaExamples: [
    {
      borrow_status: 'easy_to_borrow',
      class: 'us_equity',
      exchange: 'NASDAQ',
      fractionable: true,
      id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
      marginable: true,
      name: 'Apple Inc. Common Stock',
      shortable: true,
      status: 'active',
      symbol: 'AAPL',
      tradable: true,
    },
  ],
})

export type Assets = Schema.Schema.Type<typeof AssetsSchema>

export const CanceledOrderResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ description: 'orderId' })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'http response code',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({
  description: 'Represents the result of a request to cancel and order',
  jsonSchemaExamples: [{ id: 'd56ba3ea-6d04-48ce-8175-817e242ee608', status: 200 }],
})

export type CanceledOrderResponse = Schema.Schema.Type<typeof CanceledOrderResponseSchema>

export const ClosePositionErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: Schema.String.annotate({ description: 'Human-readable reason for the rejection.' }),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'available',
            'code',
            'existing_qty',
            'held_for_options',
            'held_for_orders',
            'message',
            'symbol',
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  )
  .annotate({
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  })

export type ClosePositionError = Schema.Schema.Type<typeof ClosePositionErrorSchema>

export const CorporateActionCaTypeSchema = Schema.Literals([
  'Spinoff',
  'Merger',
  'Split',
  'Reorg',
  'Dividend',
]).annotate({ description: 'The type of corporate action.', jsonSchemaExamples: ['Dividend'] })

export type CorporateActionCaType = Schema.Schema.Type<typeof CorporateActionCaTypeSchema>

export const CorporateAnnouncementSchema = Schema.Struct({
  ca_sub_type: Schema.optionalKey(Schema.String),
  ca_type: Schema.optionalKey(CorporateActionCaTypeSchema),
  cash: Schema.optionalKey(Schema.String),
  corporate_action_id: Schema.optionalKey(Schema.String),
  declaration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  initiating_original_cusip: Schema.optionalKey(Schema.String),
  initiating_symbol: Schema.optionalKey(Schema.String),
  new_rate: Schema.optionalKey(Schema.String),
  old_rate: Schema.optionalKey(Schema.String),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  target_original_cusip: Schema.optionalKey(Schema.String),
  target_symbol: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'A corporate action announcement.',
  jsonSchemaExamples: [
    {
      ca_sub_type: 'DIV',
      ca_type: 'Dividend',
      cash: '0.018',
      corporate_action_id: 'F58684224_XY37',
      declaration_date: '2021-01-05',
      effective_date: '2021-01-08',
      ex_date: '2021-01-12',
      id: 'be3c368a-4c7c-4384-808e-f02c9f5a8afe',
      initiating_original_cusip: '55275E101',
      initiating_symbol: 'MLLAX',
      new_rate: '1',
      old_rate: '1',
      payable_date: '2021-01-14',
      record_date: '2021-01-13',
      target_original_cusip: '55275E101',
      target_symbol: 'MLLAX',
    },
  ],
})

export type CorporateAnnouncement = Schema.Schema.Type<typeof CorporateAnnouncementSchema>

export const CreateLocateRequestSchema = Schema.Struct({
  all_or_none: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Reject the locate unless the full requested quantity is available.',
    jsonSchemaExamples: [false],
  }),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
      jsonSchemaExamples: ['0.05'],
    }),
  ),
  qty: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({
      description:
        'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
      jsonSchemaExamples: [100],
    }),
  symbol: Schema.String.annotate({ description: 'Stock symbol.', jsonSchemaExamples: ['TSLA'] }),
}).annotate({
  description: 'Request to locate shares for a short sale.',
  jsonSchemaExamples: [{ all_or_none: false, limit_price: '0.05', qty: 100, symbol: 'TSLA' }],
})

export type CreateLocateRequest = Schema.Schema.Type<typeof CreateLocateRequestSchema>

export const PositionIntentSchema = Schema.Literals([
  'buy_to_open',
  'buy_to_close',
  'sell_to_open',
  'sell_to_close',
]).annotate({
  description: 'Represents the desired position strategy.',
  jsonSchemaExamples: ['buy_to_open'],
})

export type PositionIntent = Schema.Schema.Type<typeof PositionIntentSchema>

export const OrderSideSchema = Schema.Literals(['buy', 'sell']).annotate({
  description:
    'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
  jsonSchemaExamples: ['buy'],
})

export type OrderSide = Schema.Schema.Type<typeof OrderSideSchema>

export const MLegOrderLegSchema = Schema.Struct({
  position_intent: Schema.optionalKey(PositionIntentSchema),
  ratio_qty: Schema.String.annotate({
    description: 'proportional quantity of this leg in relation to the overall multi-leg order qty',
  }),
  side: Schema.optionalKey(OrderSideSchema),
  symbol: Schema.String.annotate({
    description: 'symbol or asset ID to identify the asset to trade',
  }),
}).annotate({ description: 'Represents an individual leg of a multi-leg options order.' })

export type MLegOrderLeg = Schema.Schema.Type<typeof MLegOrderLegSchema>

export const OrderClassSchema = Schema.Literals([
  'simple',
  'bracket',
  'oco',
  'oto',
  'mleg',
  '',
]).annotate({
  description:
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  jsonSchemaExamples: ['bracket'],
})

export type OrderClass = Schema.Schema.Type<typeof OrderClassSchema>

export const TimeInForceSchema = Schema.Literals([
  'day',
  'gtc',
  'opg',
  'cls',
  'ioc',
  'fok',
]).annotate({
  description:
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
  jsonSchemaExamples: ['day'],
})

export type TimeInForce = Schema.Schema.Type<typeof TimeInForceSchema>

export const OrderTypeSchema = Schema.Literals([
  'market',
  'limit',
  'stop',
  'stop_limit',
  'trailing_stop',
]).annotate({
  description:
    "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
  jsonSchemaExamples: ['market'],
})

export type OrderType = Schema.Schema.Type<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = Schema.Struct({
  advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
      jsonSchemaExamples: ['5680c4bc-9ac1-4a12-a44c-df427ba53032'],
    }),
  ),
  extended_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
      jsonSchemaExamples: [false],
    }),
  ),
  legs: Schema.optionalKey(
    Schema.Array(MLegOrderLegSchema)
      .check(Schema.isMaxLength(4))
      .annotate({
        description: 'list of order legs (<= 4)',
        jsonSchemaExamples: [
          [
            {
              position_intent: 'buy_to_open',
              ratio_qty: '3',
              side: 'buy',
              symbol: 'AAPL241213C00250000',
            },
          ],
        ],
      }),
  ),
  limit_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
      jsonSchemaExamples: ['150'],
    }),
  ),
  notional: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
      jsonSchemaExamples: ['500'],
    }),
  ),
  order_class: Schema.optionalKey(OrderClassSchema),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
      jsonSchemaExamples: ['2'],
    }),
  ),
  side: Schema.optionalKey(OrderSideSchema),
  stop_loss: Schema.optionalKey(
    Schema.Struct({
      limit_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
      stop_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
    }).annotate({ description: 'Takes in string/number values for stop_price and limit_price' }),
  ),
  stop_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'required if type is `stop` or `stop_limit`',
      jsonSchemaExamples: ['140'],
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  take_profit: Schema.optionalKey(
    Schema.Struct({
      limit_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
    }).annotate({ description: 'Takes in a string/number value for limit_price' }),
  ),
  time_in_force: TimeInForceSchema,
  trail_percent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'this or `trail_price` is required if type is `trailing_stop`',
      jsonSchemaExamples: ['1.5'],
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'this or `trail_percent` is required if type is `trailing_stop`',
      jsonSchemaExamples: ['1.00'],
    }),
  ),
  type: OrderTypeSchema,
}).annotate({ description: 'Represents a request to create an order.' })

export type CreateOrderRequest = Schema.Schema.Type<typeof CreateOrderRequestSchema>

export const CreateWatchlistRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The watchlist name.',
    jsonSchemaExamples: ['Tech Stocks'],
  }),
  symbols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      jsonSchemaExamples: [['AAPL', 'TSLA', 'AAPL250620C00100000']],
    }),
  ),
}).annotate({
  description: 'Request format used for creating a new watchlist with a set of assets and name.',
})

export type CreateWatchlistRequest = Schema.Schema.Type<typeof CreateWatchlistRequestSchema>

export const CryptoChainSchema = Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
  description: 'Chain identifier for multi-chain crypto assets.',
  jsonSchemaExamples: ['ETH'],
})

export type CryptoChain = Schema.Schema.Type<typeof CryptoChainSchema>

export const TravelRuleManualEntrySchema = Schema.Struct({
  vasp_name: Schema.String.annotate({
    description: 'The name of the receiving exchange.',
    jsonSchemaExamples: ['Alpaca'],
  }),
  vasp_website: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: "The receiving exchange's website.",
    jsonSchemaExamples: ['https://alpaca.markets'],
  }),
}).annotate({
  description: 'Information about a beneficiary VASP that is not available in the VASP directory.',
})

export type TravelRuleManualEntry = Schema.Schema.Type<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = Schema.Struct({
  beneficiary_country_of_residence: Schema.optionalKey(
    Schema.String.annotate({
      description: "ISO 3166-1 country code for the beneficiary's country of residence.",
      jsonSchemaExamples: ['US'],
    }),
  ),
  beneficiary_entity_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's legal entity name (required for legal entities)",
      jsonSchemaExamples: ['Alpaca Crypto LLC'],
    }),
  ),
  beneficiary_family_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's last name (required for natural persons)",
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  beneficiary_geographic_address_building_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "Building number in the beneficiary's geographic address.",
      jsonSchemaExamples: ['1'],
    }),
  ),
  beneficiary_geographic_address_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
      jsonSchemaExamples: ['US'],
    }),
  ),
  beneficiary_geographic_address_post_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "Postal code in the beneficiary's geographic address.",
      jsonSchemaExamples: ['10001'],
    }),
  ),
  beneficiary_geographic_address_street_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Street name in the beneficiary's geographic address.",
      jsonSchemaExamples: ['Main Street'],
    }),
  ),
  beneficiary_geographic_address_town_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Town or city in the beneficiary's geographic address.",
      jsonSchemaExamples: ['New York'],
    }),
  ),
  beneficiary_given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's first name (required for natural persons)",
      jsonSchemaExamples: ['John'],
    }),
  ),
  beneficiary_is_self_hosted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
      jsonSchemaExamples: [true],
    }),
  ),
  beneficiary_manual_entry: Schema.optionalKey(TravelRuleManualEntrySchema),
  beneficiary_vasp_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^did:[a-zA-Z0-9]*:.*$/)).annotate({
      description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
      jsonSchemaExamples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
    }),
  ),
}).annotate({
  description:
    'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
})

export type TravelRuleInfo = Schema.Schema.Type<typeof TravelRuleInfoSchema>

export const CreateWhitelistedAddressRequestSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address to be whitelisted',
      jsonSchemaExamples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
    }),
  ),
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol of underlying asset for the whitelisted address',
      jsonSchemaExamples: ['USDT'],
    }),
  ),
  chain: Schema.optionalKey(CryptoChainSchema),
  travel_rule_info: Schema.optionalKey(TravelRuleInfoSchema),
}).annotate({ description: 'Request format used for whitelisting a crypto address for transfers.' })

export type CreateWhitelistedAddressRequest = Schema.Schema.Type<
  typeof CreateWhitelistedAddressRequestSchema
>

export const TransferDirectionSchema = Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
  jsonSchemaExamples: ['INCOMING'],
})

export type TransferDirection = Schema.Schema.Type<typeof TransferDirectionSchema>

export const CryptoTransferStatusSchema = Schema.Literals([
  'PROCESSING',
  'FAILED',
  'COMPLETE',
]).annotate({ jsonSchemaExamples: ['PROCESSING'] })

export type CryptoTransferStatus = Schema.Schema.Type<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Amount of transfer denominated in the underlying crypto asset',
    }),
  ),
  asset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
  ),
  chain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Underlying network for given transfer' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when transfer was created' }),
  ),
  direction: Schema.optionalKey(TransferDirectionSchema),
  fees: Schema.optionalKey(Schema.String),
  from_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Originating address of the transfer' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The crypto transfer ID' }),
  ),
  network_fee: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(CryptoTransferStatusSchema),
  to_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination address of the transfer' }),
  ),
  tx_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' }),
  ),
  usd_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Equivalent USD value at time of transfer' }),
  ),
}).annotate({
  description:
    "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
})

export type CryptoTransfer = Schema.Schema.Type<typeof CryptoTransferSchema>

export const CryptoWalletSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  chain: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp (RFC3339) of account creation.' }),
  ),
})

export type CryptoWallet = Schema.Schema.Type<typeof CryptoWalletSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.annotate({
    description:
      'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
  }),
  message: Schema.String.annotate({ description: 'Human-readable reason for the rejection.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Internal Server Error'] }),
  ),
}).annotate({ description: 'API error response.' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ExchangeForPositionSchema = Schema.Literals([
  'AMEX',
  'ARCA',
  'BATS',
  'NYSE',
  'NASDAQ',
  'NYSEARCA',
  'OTC',
  'CRYPTO',
  'TXSE',
  'ERSX',
  'CRXL',
  'ASCX',
  'INDEX',
  '',
]).annotate({
  description:
    'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
  jsonSchemaExamples: ['NYSE'],
})

export type ExchangeForPosition = Schema.Schema.Type<typeof ExchangeForPositionSchema>

export const LocateQuoteErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'symbol_not_found',
    'easy_to_borrow',
    'threshold_security',
    'corporate_action',
    'quote_unavailable',
  ]).annotate({ description: 'Error code.', jsonSchemaExamples: ['symbol_not_found'] }),
  message: Schema.String.annotate({
    description: 'Error message.',
    jsonSchemaExamples: ['symbol not found'],
  }),
  symbol: Schema.String.annotate({
    description: 'Requested stock symbol that could not be quoted.',
    jsonSchemaExamples: ['FB'],
  }),
}).annotate({
  description: 'Error returned for a symbol that could not be quoted.',
  jsonSchemaExamples: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
})

export type LocateQuoteError = Schema.Schema.Type<typeof LocateQuoteErrorSchema>

export const LocateQuoteSchema = Schema.Struct({
  available_qty: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Available locate quantity.', jsonSchemaExamples: [1000] }),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Locate fee per share. Omitted when no quantity is available.',
      jsonSchemaExamples: ['0.0123'],
    }),
  ),
  quoted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Time when the quote was issued.',
    jsonSchemaExamples: ['2026-01-02T15:04:05Z'],
  }),
  symbol: Schema.String.annotate({ description: 'Stock symbol.', jsonSchemaExamples: ['TSLA'] }),
}).annotate({
  description: 'Current locate pricing and availability for a symbol.',
  jsonSchemaExamples: [
    { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
  ],
})

export type LocateQuote = Schema.Schema.Type<typeof LocateQuoteSchema>

export const ListLocateQuotesResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(LocateQuoteErrorSchema).annotate({
      description: 'Symbols that could not be quoted.',
    }),
  ),
  quotes: Schema.Array(LocateQuoteSchema).annotate({
    description: 'Locate quotes returned for requested symbols.',
  }),
}).annotate({
  description: 'Response to a successful request for locate quotes.',
  jsonSchemaExamples: [
    {
      errors: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
      quotes: [
        { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
      ],
    },
  ],
})

export type ListLocateQuotesResponse = Schema.Schema.Type<typeof ListLocateQuotesResponseSchema>

export const LocateStatusSchema = Schema.Literals(['active', 'expired', 'rejected']).annotate({
  description: 'Locate status.',
  jsonSchemaExamples: ['active'],
})

export type LocateStatus = Schema.Schema.Type<typeof LocateStatusSchema>

export const LocateSchema = Schema.Struct({
  all_or_none: Schema.Boolean.annotate({
    description: 'Whether the request required the full quantity.',
    jsonSchemaExamples: [false],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Time when the locate was created.',
    jsonSchemaExamples: ['2026-01-02T15:04:05Z'],
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Time when the active locate expires. Omitted when rejected.',
      jsonSchemaExamples: ['2026-01-03T01:00:00Z'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Locate ID.',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Maximum acceptable fee per share from the request.',
      jsonSchemaExamples: ['0.05'],
    }),
  ),
  located_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Locate fee per share in USD. Omitted when rejected.',
      jsonSchemaExamples: ['0.05'],
    }),
  ),
  located_qty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Number of shares located. Omitted when rejected.',
      jsonSchemaExamples: [100],
    }),
  ),
  rejection_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Machine-readable rejection reason.',
      jsonSchemaExamples: ['inventory_unavailable'],
    }),
  ),
  requested_qty: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of shares requested.', jsonSchemaExamples: [100] }),
  status: LocateStatusSchema,
  symbol: Schema.String.annotate({ description: 'Stock symbol.', jsonSchemaExamples: ['TSLA'] }),
  total_fee: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Total locate fee in USD. Omitted when rejected.',
      jsonSchemaExamples: ['5.00'],
    }),
  ),
}).annotate({
  description: 'A locate request and its current lifecycle status.',
  jsonSchemaExamples: [
    {
      all_or_none: false,
      created_at: '2026-01-02T15:04:05Z',
      expires_at: '2026-01-03T01:00:00Z',
      id: '550e8400-e29b-41d4-a716-446655440000',
      limit_price: '0.05',
      located_price: '0.05',
      located_qty: 100,
      requested_qty: 100,
      status: 'active',
      symbol: 'TSLA',
      total_fee: '5.00',
    },
  ],
})

export type Locate = Schema.Schema.Type<typeof LocateSchema>

export const ListLocatesResponseSchema = Schema.Struct({
  locates: Schema.Array(LocateSchema).annotate({
    description: 'Locates matching the filter criteria.',
  }),
  next_page_token: Schema.NullOr(Schema.String).annotate({
    description:
      'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
  }),
}).annotate({
  description: 'Response to a successful request for a list of locates.',
  jsonSchemaExamples: [
    {
      locates: [
        {
          all_or_none: false,
          created_at: '2026-01-02T15:04:05Z',
          expires_at: '2026-01-03T01:00:00Z',
          id: '550e8400-e29b-41d4-a716-446655440000',
          limit_price: '0.05',
          located_price: '0.05',
          located_qty: 100,
          requested_qty: 100,
          status: 'active',
          symbol: 'TSLA',
          total_fee: '5.00',
        },
      ],
      next_page_token: 'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
    },
  ],
})

export type ListLocatesResponse = Schema.Schema.Type<typeof ListLocatesResponseSchema>

export const LocateErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'invalid_input',
      'invalid_request_body',
      'invalid_limit_price',
      'invalid_symbols',
      'symbol_not_found',
      'security_not_found',
      'insufficient_buying_power',
      'easy_to_borrow',
      'threshold_security',
      'idempotency_key_conflict',
      'quote_unavailable',
    ]).annotate({
      description:
        'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
      jsonSchemaExamples: ['invalid_symbols'],
    }),
  ),
  message: Schema.String.annotate({
    description: 'Error message.',
    jsonSchemaExamples: ['symbols must contain at most 100 unique symbols'],
  }),
}).annotate({
  description:
    'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
})

export type LocateError = Schema.Schema.Type<typeof LocateErrorSchema>

export const NextPageTokenSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  jsonSchemaExamples: ['MTAwMA=='],
})

export type NextPageToken = Schema.Schema.Type<typeof NextPageTokenSchema>

export const NonTradeActivitiesSchema = Schema.Struct({
  activity_sub_type: Schema.optionalKey(ActivitySubTypeSchema),
  activity_type: Schema.optionalKey(ActivityTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP of the security involved with the activity. Not present for all activity types.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date on which the activity occurred or on which the transaction associated with the activity settled.',
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID used to link activities who share a sibling relationship.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
    }),
  ),
  net_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The net amount of money (positive or negative) associated with the activity.',
    }),
  ),
  per_share_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For dividend activities, the average amount paid per share. Not present for other activity types.',
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['executed', 'correct', 'canceled']).annotate({
      description: 'The activity status.',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security involved with the activity. Not present for all activity types.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      activity_sub_type: 'SDIV',
      activity_type: 'DIV',
      created_at: '2021-05-10T14:01:04.650275Z',
      currency: 'USD',
      date: '2019-08-01',
      id: '20190801011955195::5f596936-6f23-4cef-bdf1-3806aae57dbf',
      net_amount: '1.02',
      per_share_amount: '0.51',
      qty: '2',
      status: 'executed',
      symbol: 'T',
    },
  ],
})

export type NonTradeActivities = Schema.Schema.Type<typeof NonTradeActivitiesSchema>

export const OptionDeliverableSchema = Schema.Struct({
  allocation_percentage: Schema.String.annotate({
    description:
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
    jsonSchemaExamples: ['100'],
  }),
  amount: Schema.String.annotate({
    description:
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
    jsonSchemaExamples: ['100'],
  }),
  asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      jsonSchemaExamples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
  ),
  delayed_settlement: Schema.Boolean.annotate({
    description:
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
    jsonSchemaExamples: [false],
  }),
  settlement_method: Schema.Literals(['BTOB', 'CADF', 'CAFX', 'CCC']).annotate({
    description:
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    jsonSchemaExamples: ['CCC'],
  }),
  settlement_type: Schema.Literals(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5']).annotate({
    description:
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    jsonSchemaExamples: ['T+2'],
  }),
  symbol: Schema.String.annotate({
    description:
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
    jsonSchemaExamples: ['AAPL'],
  }),
  type: Schema.Literals(['cash', 'equity']).annotate({
    description:
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    jsonSchemaExamples: ['equity'],
  }),
})

export type OptionDeliverable = Schema.Schema.Type<typeof OptionDeliverableSchema>

export const OptionContractStyleSchema = Schema.Literals(['american', 'european']).annotate({
  description: 'The style of the option contract.',
  jsonSchemaExamples: ['american'],
})

export type OptionContractStyle = Schema.Schema.Type<typeof OptionContractStyleSchema>

export const OptionContractTypeSchema = Schema.Literals(['call', 'put']).annotate({
  description: 'The type of the option contract.',
  jsonSchemaExamples: ['call'],
})

export type OptionContractType = Schema.Schema.Type<typeof OptionContractTypeSchema>

export const OptionContractSchema = Schema.Struct({
  close_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The close price of the option contract.',
      jsonSchemaExamples: ['148.38'],
    }),
  ),
  close_price_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of the close price data.',
      jsonSchemaExamples: ['2023-12-11'],
    }),
  ),
  deliverables: Schema.optionalKey(
    Schema.Array(OptionDeliverableSchema).annotate({
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    }),
  ),
  expiration_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The expiration date of the option contract.',
    jsonSchemaExamples: ['2025-06-20'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the option contract.',
    jsonSchemaExamples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
  }),
  multiplier: Schema.String.annotate({
    description:
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
    jsonSchemaExamples: ['100'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the option contract.',
    jsonSchemaExamples: ['AAPL Jun 20 2025 100 Call'],
  }),
  open_interest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The open interest of the option contract.',
      jsonSchemaExamples: ['237'],
    }),
  ),
  open_interest_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of the open interest data.',
      jsonSchemaExamples: ['2023-12-11'],
    }),
  ),
  ppind: Schema.Boolean.annotate({
    description:
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
    jsonSchemaExamples: [true],
  }),
  root_symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The root symbol of the option contract.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  size: Schema.String.annotate({
    description:
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
    jsonSchemaExamples: ['100'],
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'The status of the option contract.',
    jsonSchemaExamples: ['active'],
  }),
  strike_price: Schema.String.annotate({
    description: 'The strike price of the option contract.',
    jsonSchemaExamples: ['100'],
  }),
  style: OptionContractStyleSchema,
  symbol: Schema.String.annotate({
    description: 'The symbol representing the option contract.',
    jsonSchemaExamples: ['AAPL250620C00100000'],
  }),
  tradable: Schema.Boolean.annotate({
    description: 'Indicates whether the option contract is tradable.',
    jsonSchemaExamples: [true],
  }),
  type: OptionContractTypeSchema,
  underlying_asset_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the underlying asset.',
    jsonSchemaExamples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
  }),
  underlying_symbol: Schema.String.annotate({
    description: 'The underlying symbol of the option contract.',
    jsonSchemaExamples: ['AAPL'],
  }),
})

export type OptionContract = Schema.Schema.Type<typeof OptionContractSchema>

export const OptionContractsResponseSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(NextPageTokenSchema),
  option_contracts: Schema.Array(OptionContractSchema).annotate({
    jsonSchemaExamples: [
      [
        {
          expiration_date: '2025-06-20',
          id: '98359ef7-5124-49f3-85ea-5cf02df6defa',
          multiplier: '100',
          name: 'AAPL Jun 20 2025 100 Call',
          ppind: true,
          root_symbol: 'AAPL',
          size: '100',
          status: 'active',
          strike_price: '100',
          style: 'american',
          symbol: 'AAPL250620C00100000',
          tradable: true,
          type: 'call',
          underlying_asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
          underlying_symbol: 'AAPL',
        },
      ],
    ],
  }),
}).annotate({ description: 'Paginated list of option contracts.' })

export type OptionContractsResponse = Schema.Schema.Type<typeof OptionContractsResponseSchema>

export const OrderGroupRoleSchema = Schema.Literals(['entry', 'take_profit', 'stop_loss']).annotate(
  {
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    jsonSchemaExamples: ['take_profit'],
  },
)

export type OrderGroupRole = Schema.Schema.Type<typeof OrderGroupRoleSchema>

export const OrderStatusSchema = Schema.Literals([
  'new',
  'partially_filled',
  'filled',
  'done_for_day',
  'canceled',
  'expired',
  'replaced',
  'pending_cancel',
  'pending_replace',
  'accepted',
  'pending_new',
  'accepted_for_bidding',
  'pending_review',
  'stopped',
  'rejected',
  'suspended',
  'calculated',
  'held',
]).annotate({
  description:
    "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
  jsonSchemaExamples: ['new'],
})

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const OrderLegSchema = Schema.Struct({
  asset_class: Schema.optionalKey(AssetClassSchema),
  asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Client unique order ID' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expired_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extended_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, eligible for execution outside regular trading hours.',
    }),
  ),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  filled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  filled_avg_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Filled average price' }),
  ),
  filled_qty: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Filled quantity' }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      jsonSchemaExamples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    }),
  ),
  group_role: Schema.optionalKey(OrderGroupRoleSchema),
  hwm: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Order ID' }),
  ),
  legs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({})).check(Schema.isMaxLength(0))).annotate({
      description:
        'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
      jsonSchemaExamples: [null],
    }),
  ),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Limit price' }),
  ),
  notional: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
  }),
  order_class: Schema.optionalKey(OrderClassSchema),
  order_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated in favour of the field "type".',
      jsonSchemaDeprecated: true,
    }),
  ),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
  }),
  replaced_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  replaced_by: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order was replaced by',
    }),
  ),
  replaces: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order replaces',
    }),
  ),
  side: OrderSideSchema,
  status: Schema.optionalKey(OrderStatusSchema),
  stop_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Stop price' }),
  ),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  symbol: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Asset symbol' }),
  time_in_force: TimeInForceSchema,
  trail_percent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The percent value away from the high water mark for trailing stop orders.',
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
    }),
  ),
  type: OrderTypeSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
})

export type OrderLeg = Schema.Schema.Type<typeof OrderLegSchema>

export const OrderSchema = Schema.Struct({
  asset_class: Schema.optionalKey(AssetClassSchema),
  asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Client unique order ID' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expired_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  extended_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, eligible for execution outside regular trading hours.',
    }),
  ),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  filled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  filled_avg_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Filled average price' }),
  ),
  filled_qty: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Filled quantity' }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      jsonSchemaExamples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    }),
  ),
  group_role: Schema.optionalKey(OrderGroupRoleSchema),
  hwm: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Order ID' }),
  ),
  legs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OrderLegSchema)).annotate({
      description:
        'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
      jsonSchemaExamples: [null],
    }),
  ),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Limit price' }),
  ),
  notional: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
  }),
  order_class: Schema.optionalKey(OrderClassSchema),
  order_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated in favour of the field "type".',
      jsonSchemaDeprecated: true,
    }),
  ),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description:
        'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
    }),
  ),
  ratio_qty: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
    }),
  ),
  replaced_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  replaced_by: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order was replaced by',
    }),
  ),
  replaces: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order replaces',
    }),
  ),
  side: Schema.optionalKey(OrderSideSchema),
  status: Schema.optionalKey(OrderStatusSchema),
  stop_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Stop price' }),
  ),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  symbol: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Asset symbol, required for all order classes except for `mleg`' }),
  ),
  time_in_force: TimeInForceSchema,
  trail_percent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The percent value away from the high water mark for trailing stop orders.',
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
    }),
  ),
  type: OrderTypeSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const PatchOrderRequestSchema = Schema.Struct({
  advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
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
        'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
      jsonSchemaExamples: ['4'],
    }),
  ),
  stop_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'required if original order type is limit or stop_limit',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  time_in_force: Schema.optionalKey(TimeInForceSchema),
  trail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
}).annotate({
  description:
    'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
})

export type PatchOrderRequest = Schema.Schema.Type<typeof PatchOrderRequestSchema>

export const PortfolioHistoryTimeframeSchema = Schema.Literals([
  '1D',
  '1H',
  '15Min',
  '5Min',
  '1Min',
]).annotate({
  description: 'An interval, duration, or window of time.',
  jsonSchemaExamples: ['15Min'],
})

export type PortfolioHistoryTimeframe = Schema.Schema.Type<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = Schema.Struct({
  base_value: Schema.NullOr(Schema.Number).annotate({
    description: 'Basis in dollar of the profit loss calculation.',
  }),
  base_value_asof: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
      jsonSchemaExamples: ['2023-10-20'],
    }),
  ),
  cashflow: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Number)).annotate({
      description: 'Accumulated value in dollar amount as of the end of each time window.',
    }),
  ),
  equity: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Equity value of the account in dollar amount as of the end of each time window.',
  }),
  profit_loss: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Profit/loss in dollar from the base value.',
  }),
  profit_loss_pct: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Profit/loss in percentage from the base value.',
    jsonSchemaExamples: [[0.001, 0.002]],
  }),
  timeframe: PortfolioHistoryTimeframeSchema,
  timestamp: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
  }),
}).annotate({
  description: 'Timeseries data for equity and profit loss information of the account.',
  jsonSchemaExamples: [
    {
      base_value: 2774.16,
      base_value_asof: '2023-10-18',
      equity: [2773.79, 2769.04, 2768.65],
      profit_loss: [-0.37, -5.12, -5.51],
      profit_loss_pct: [-0.0001, -0.0018, -0.002],
      timeframe: '15Min',
      timestamp: [1697722200, 1697723100, 1697724000],
    },
  ],
})

export type PortfolioHistory = Schema.Schema.Type<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [40010001] }),
  message: Schema.String.annotate({
    jsonSchemaExamples: ['query: "timeframe": invalid value: "2Min"'],
  }),
}).annotate({ description: 'Error returned by the portfolio history endpoint.' })

export type PortfolioHistoryError = Schema.Schema.Type<typeof PortfolioHistoryErrorSchema>

export const USDPositionValuesSchema = Schema.Struct({
  avg_entry_price: Schema.String.annotate({
    description: 'Average entry price of the position in USD',
    jsonSchemaExamples: ['71.43'],
  }),
  change_today: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percent change from last day price (by a factor of 1)',
      jsonSchemaExamples: ['0.67'],
    }),
  ),
  cost_basis: Schema.String.annotate({
    description: 'Total cost basis in USD',
    jsonSchemaExamples: ['333.33'],
  }),
  current_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current asset price per share in USD',
      jsonSchemaExamples: ['80.0'],
    }),
  ),
  lastday_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Last day's asset price per share based on the closing value of the last trading day in USD",
      jsonSchemaExamples: ['79.33'],
    }),
  ),
  market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total market value of the position in USD',
      jsonSchemaExamples: ['400.00'],
    }),
  ),
  unrealized_intraday_pl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss in USD for the day',
      jsonSchemaExamples: ['6.67'],
    }),
  ),
  unrealized_intraday_plpc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized intraday profit/loss percent (by a factor of 1)',
      jsonSchemaExamples: ['0.0084'],
    }),
  ),
  unrealized_pl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss in USD',
      jsonSchemaExamples: ['66.67'],
    }),
  ),
  unrealized_plpc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss percent (by a factor of 1)',
      jsonSchemaExamples: ['0.2'],
    }),
  ),
}).annotate({
  description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
})

export type USDPositionValues = Schema.Schema.Type<typeof USDPositionValuesSchema>

export const PositionSchema = Schema.Struct({
  asset_class: AssetClassSchema,
  asset_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Asset ID (For options this represents the option contract ID)',
  }),
  asset_marginable: Schema.Boolean,
  avg_entry_price: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Average entry price of the position' }),
  avg_entry_swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The weighted-average exchange rate at the time the position was entered.',
    }),
  ),
  change_today: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Percent change from last day price (by a factor of 1)' }),
  cost_basis: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Total cost basis in dollar' }),
  current_price: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Current asset price per share' }),
  exchange: ExchangeForPositionSchema,
  lastday_price: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      "Last day's asset price per share based on the closing value of the last trading day",
  }),
  market_value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Total dollar amount of the position' }),
  prev_swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The exchange rate as of the previous close (i.e. yesterday's rate)",
    }),
  ),
  qty: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The number of shares' }),
  qty_available: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Total number of shares available minus open orders / locked for options covered call',
    }),
  ),
  side: Schema.Literals(['long', 'short']).annotate({ description: 'long' }),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
    }),
  ),
  symbol: Schema.String.annotate({
    description: 'Symbol name of the asset',
    jsonSchemaExamples: ['AAPL'],
  }),
  unrealized_intraday_pl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Unrealized profit/loss in dollars for the day' }),
  unrealized_intraday_plpc: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Unrealized profit/loss percent (by a factor of 1)' }),
  unrealized_pl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Unrealized profit/loss in dollars' }),
  unrealized_plpc: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Unrealized profit/loss percent (by a factor of 1)' }),
  usd: Schema.optionalKey(USDPositionValuesSchema),
}).annotate({
  description:
    "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API.",
  jsonSchemaExamples: [
    {
      asset_class: 'us_equity',
      asset_id: '904837e3-3b76-47ec-b432-046db621571b',
      asset_marginable: true,
      avg_entry_price: '100.0',
      change_today: '0.0084',
      cost_basis: '500.0',
      current_price: '120.0',
      exchange: 'NASDAQ',
      lastday_price: '119.0',
      market_value: '600.0',
      qty: '5',
      qty_available: '4',
      side: 'long',
      symbol: 'AAPL',
      unrealized_intraday_pl: '10.0',
      unrealized_intraday_plpc: '0.0084',
      unrealized_pl: '100.0',
      unrealized_plpc: '0.20',
    },
    {
      asset_class: 'us_equity',
      asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
      asset_marginable: false,
      avg_entry_price: '174.78',
      change_today: '-0.0018326556325525',
      cost_basis: '349.56',
      current_price: '174.29',
      exchange: 'NASDAQ',
      lastday_price: '174.61',
      market_value: '348.58',
      qty: '2',
      qty_available: '2',
      side: 'long',
      symbol: 'AAPL',
      unrealized_intraday_pl: '-0.98',
      unrealized_intraday_plpc: '-0.0028035244307129',
      unrealized_pl: '-0.98',
      unrealized_plpc: '-0.0028035244307129',
    },
  ],
})

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const PositionClosedResponseSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Union([OrderSchema, ClosePositionErrorSchema]).annotate({
      description:
        'The Order used to close out the position when `status` is 200; otherwise the error object.',
    }),
  ),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code for the attempt to close this position',
  }),
  symbol: Schema.String.annotate({ description: 'Symbol name of the asset' }),
}).annotate({
  description:
    'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  jsonSchemaExamples: [
    {
      body: {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        canceled_at: null,
        client_order_id: '52f8574c-96d5-49b6-94c1-2570a268434e',
        created_at: '2022-02-04T16:53:29.53427917Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        hwm: null,
        id: 'f7f25e89-939a-4587-aaf6-414a6b3c341d',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: '',
        order_type: 'market',
        qty: '2',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        status: 'accepted',
        stop_price: null,
        submitted_at: '2022-02-04T16:53:29.533738219Z',
        symbol: 'AAPL',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: 'market',
        updated_at: '2022-02-04T16:53:29.53427917Z',
      },
      status: 200,
      symbol: 'AAPL',
    },
  ],
})

export type PositionClosedResponse = Schema.Schema.Type<typeof PositionClosedResponseSchema>

export const VASPSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO 3166-1 alpha-2 country code for the VASP.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  did: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^did:[a-zA-Z0-9]*:.*$/)).annotate({
      description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
      jsonSchemaExamples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
    }),
  ),
  emailDomain: Schema.optionalKey(Schema.String),
  id: Schema.String.annotate({
    description: 'Opaque identifier for the VASP directory record.',
    jsonSchemaExamples: ['vasp-1'],
  }),
  name: Schema.String,
  postalCode: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ description: 'Virtual Asset Service Provider returned by the directory search.' })

export type VASP = Schema.Schema.Type<typeof VASPSchema>

export const SearchVASPsResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of matching records.',
      jsonSchemaExamples: [1],
    }),
  ),
  vasps: Schema.Array(VASPSchema).annotate({
    jsonSchemaExamples: [[{ id: 'vasp-1', name: 'Example Exchange' }]],
  }),
}).annotate({ description: 'Paginated VASP directory search results.' })

export type SearchVASPsResponse = Schema.Schema.Type<typeof SearchVASPsResponseSchema>

export const TokenizationIssuerSchema = Schema.Literals([
  'binance',
  'bitget',
  'coinbase',
  'ondo',
  'robinhood',
  'st0x',
  'xstocks',
]).annotate({ description: "The tokenized asset's issuer", jsonSchemaExamples: ['xstocks'] })

export type TokenizationIssuer = Schema.Schema.Type<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = Schema.Literals([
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
]).annotate({ description: "The token's blockchain network", jsonSchemaExamples: ['solana'] })

export type TokenizationNetwork = Schema.Schema.Type<typeof TokenizationNetworkSchema>

export const TokenizationMintRequestSchema = Schema.Struct({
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
})

export type TokenizationMintRequest = Schema.Schema.Type<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = Schema.Literals([
  'pending',
  'rejected',
  'completed',
]).annotate({
  description: 'Status of the tokenization request',
  jsonSchemaExamples: ['completed'],
})

export type TokenizationRequestStatus = Schema.Schema.Type<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = Schema.Struct({
  client_request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert for this tokenization request. It can be fractional.',
  }),
  status: TokenizationRequestStatusSchema,
  token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: Schema.String.annotate({
    description: 'Unique identifier of the tokenization request set by Alpaca',
  }),
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
})

export type TokenizationMintResponse = Schema.Schema.Type<typeof TokenizationMintResponseSchema>

export const TokenizationTransferStatusSchema = Schema.Literals([
  'pending',
  'completed',
  'rejected',
]).annotate({
  description:
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  jsonSchemaExamples: ['completed'],
})

export type TokenizationTransferStatus = Schema.Schema.Type<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestTypeSchema = Schema.Literals(['mint', 'redeem']).annotate({
  description: 'Tokenization request type',
  jsonSchemaExamples: ['mint'],
})

export type TokenizationRequestType = Schema.Schema.Type<typeof TokenizationRequestTypeSchema>

export const TokenizationRequestSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      jsonSchemaExamples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
      jsonSchemaDeprecated: true,
    }),
  ),
  client_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      jsonSchemaExamples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
    }),
  ),
  client_external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      jsonSchemaExamples: ['AP-EXT-001'],
    }),
  ),
  client_request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorized Participant-supplied label associated with this tokenization request',
      jsonSchemaExamples: ['ap-mint-2026-01-05-001'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2026-01-02T15:04:05Z'] }),
  fees: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Fees charged for this tokenization request',
      jsonSchemaExamples: [null],
    }),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      jsonSchemaExamples: ['AP-EXT-001'],
      jsonSchemaDeprecated: true,
    }),
  ),
  issuer_request_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the tokenization request set by the issuer',
      jsonSchemaExamples: [null],
    }),
  ),
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert for this tokenization request. It can be fractional.',
    jsonSchemaExamples: ['10'],
  }),
  status: TokenizationRequestStatusSchema,
  token_symbol: Schema.String.annotate({
    description: 'The tokenized asset symbol',
    jsonSchemaExamples: ['AAPLx'],
  }),
  tokenization_request_id: Schema.String.annotate({
    description: 'Unique identifier of the tokenization request set by Alpaca',
    jsonSchemaExamples: ['5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a'],
  }),
  transfer_status: Schema.optionalKey(TokenizationTransferStatusSchema),
  tx_hash: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Transaction hash of the completed request on the blockchain',
      jsonSchemaExamples: [null],
    }),
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: Schema.String.annotate({
    description: 'The underlying asset symbol',
    jsonSchemaExamples: ['AAPL'],
  }),
  updated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
  ),
  wallet_address: Schema.String.annotate({
    description: 'The wallet address associated with this tokenization request',
    jsonSchemaExamples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
  }),
})

export type TokenizationRequest = Schema.Schema.Type<typeof TokenizationRequestSchema>

export const TradingActivitiesSchema = Schema.Struct({
  activity_type: Schema.optionalKey(ActivityTypeSchema),
  cum_qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cumulative quantity of shares involved in the execution.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
    }),
  ),
  leaves_qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For partially_filled orders, the quantity of shares that are left to be filled.\n',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id for the order that filled.',
    }),
  ),
  order_status: Schema.optionalKey(OrderStatusSchema),
  price: Schema.optionalKey(
    Schema.String.annotate({ description: 'The per-share price that the trade was executed at.' }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of shares involved in the trade execution.',
    }),
  ),
  side: Schema.optionalKey(
    Schema.Literals(['buy', 'sell', 'sell_short']).annotate({
      description: 'Side of the fill. Includes `sell_short` when the fill short-sells.',
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The symbol of the security being traded.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  transaction_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the execution occurred.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['fill', 'partial_fill']).annotate({
      description: 'fill or partial_fill',
      jsonSchemaExamples: ['fill'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      activity_type: 'FILL',
      cum_qty: '2',
      id: '20220202135509981::2d7be4ff-d1f3-43e9-856a-0f5cf5c5088e',
      leaves_qty: '0',
      order_id: 'b5abe576-6a8a-49f3-a353-46b72c1ccae9',
      order_status: 'filled',
      price: '174.78',
      qty: '2',
      side: 'buy',
      symbol: 'AAPL',
      transaction_time: '2022-02-02T18:55:09.981482Z',
      type: 'fill',
    },
  ],
})

export type TradingActivities = Schema.Schema.Type<typeof TradingActivitiesSchema>

export const TravelRuleValidationErrorCodeSchema = Schema.Literals([
  'INVALID_DATA',
  'UNKNOWN_VASP',
  'ADDRESS_BELONGS_TO_VASP',
  'TRAVEL_RULE_ACTION_REQUIRED',
  'BENEFICIARY_NAME_REQUIRED',
]).annotate({
  description: 'Machine-readable code identifying the travel rule validation failure.',
  jsonSchemaExamples: ['BENEFICIARY_NAME_REQUIRED'],
})

export type TravelRuleValidationErrorCode = Schema.Schema.Type<
  typeof TravelRuleValidationErrorCodeSchema
>

export const TravelRuleFieldOptionSchema = Schema.Struct({
  description: Schema.String,
  value: Schema.String,
}).annotate({
  description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
})

export type TravelRuleFieldOption = Schema.Schema.Type<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = Schema.Struct({
  description: Schema.String,
  field: Schema.String,
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TravelRuleFieldOptionSchema)).annotate({
      description: "List of valid choices for 'enum' types. Null for simple strings or booleans.",
    }),
  ),
  value_type: Schema.Literals(['string', 'bool']),
}).annotate({ description: 'Request field required to complete a travel rule action.' })

export type TravelRuleRequiredField = Schema.Schema.Type<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = Schema.Struct({
  description: Schema.String,
  name: Schema.String,
  required_fields: Schema.optionalKey(Schema.Array(TravelRuleRequiredFieldSchema)),
  type: Schema.Literals(['REQUIRED', 'ONE_OF']),
}).annotate({ description: 'Action the client must take to satisfy travel rule requirements.' })

export type TravelRuleNextAction = Schema.Schema.Type<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = Schema.Struct({
  error_code: TravelRuleValidationErrorCodeSchema,
  message: Schema.String.annotate({
    jsonSchemaExamples: [
      "Please provide the beneficiary's name. Select one of the following options.",
    ],
  }),
  next_actions: Schema.Array(TravelRuleNextActionSchema).annotate({
    description: 'A list of actions to be taken to fulfill information requirements.',
    jsonSchemaExamples: [
      [
        {
          description: "Provide the recipient's first and last name.",
          name: 'supply_beneficiaryName_naturalPerson',
          required_fields: [
            {
              description: "The recipient's first name.",
              field: 'beneficiary_given_name',
              value_type: 'string',
            },
            {
              description: "The recipient's last name.",
              field: 'beneficiary_family_name',
              value_type: 'string',
            },
          ],
          type: 'ONE_OF',
        },
        {
          description: "Provide the entity's legal name.",
          name: 'supply_beneficiaryName_legalEntity',
          required_fields: [
            {
              description: 'The legal name of the receiving entity.',
              field: 'beneficiary_entity_name',
              value_type: 'string',
            },
          ],
          type: 'ONE_OF',
        },
      ],
    ],
  }),
}).annotate({
  description: 'Travel rule validation failure and the actions required to correct it.',
})

export type TravelRuleValidationError = Schema.Schema.Type<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({ jsonSchemaExamples: ['travel_rule_info is missing'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'A wallet error response.' })

export type WalletError = Schema.Schema.Type<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = Schema.Union([
  TravelRuleValidationErrorSchema,
  WalletErrorSchema,
]).annotate({ description: 'A wallet or travel rule validation error.' })

export type TravelRuleErrorResponse = Schema.Schema.Type<typeof TravelRuleErrorResponseSchema>

export const UpdateWatchlistRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate(
  {
    description:
      'Request format used for updating an existing watchlist with a set of assets and/or a name.',
  },
)

export type UpdateWatchlistRequest = Schema.Schema.Type<typeof UpdateWatchlistRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = Schema.Struct({
  travel_rule_info: TravelRuleInfoSchema,
}).annotate({ description: 'Travel rule information to associate with a whitelisted address.' })

export type UpdateWhitelistedAddressTravelRuleInfoRequest = Schema.Schema.Type<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WalletFeeEstimateResponseSchema = Schema.Struct({
  fee: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0505'] })),
  network_fee: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0825'] })),
}).annotate({
  description:
    'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
})

export type WalletFeeEstimateResponse = Schema.Schema.Type<typeof WalletFeeEstimateResponseSchema>

export const WatchlistSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'account ID' }),
  assets: Schema.optionalKey(
    Schema.Array(AssetsSchema).annotate({
      description: 'the content of this watchlist, in the order as registered by the client',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'watchlist id' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'user-defined watchlist name (up to 64 characters)' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'The watchlist API provides CRUD operation for the account\'s watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  jsonSchemaExamples: [
    {
      account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
      assets: [
        {
          borrow_status: 'easy_to_borrow',
          class: 'us_equity',
          exchange: 'NASDAQ',
          fractionable: true,
          id: '8ccae427-5dd0-45b3-b5fe-7ba5e422c766',
          marginable: true,
          name: 'Tesla, Inc. Common Stock',
          shortable: true,
          status: 'active',
          symbol: 'TSLA',
          tradable: true,
        },
        {
          attributes: [],
          class: 'us_option',
          exchange: '',
          fractionable: false,
          id: '98359ef7-5124-49f3-85ea-5cf02df6defa',
          maintenance_margin_requirement: 0,
          margin_requirement_long: '0',
          margin_requirement_short: '0',
          marginable: false,
          name: 'AAPL Jun 20 2025 100 Call',
          shortable: false,
          status: 'active',
          symbol: 'AAPL250620C00100000',
          tradable: true,
        },
      ],
      created_at: '2022-01-31T21:49:05.14628Z',
      id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
      name: 'Primary Watchlist',
      updated_at: '2022-01-31T21:49:05.14628Z',
    },
  ],
})

export type Watchlist = Schema.Schema.Type<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'account ID' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'watchlist id' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'user-defined watchlist name (up to 64 characters)' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    "The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name.\n",
  jsonSchemaExamples: [
    {
      account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
      created_at: '2022-01-31T21:49:05.14628Z',
      id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
      name: 'Primary Watchlist',
      updated_at: '2022-01-31T21:49:05.14628Z',
    },
  ],
})

export type WatchlistWithoutAsset = Schema.Schema.Type<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'The whitelisted address' })),
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol of underlying asset for the whitelisted address',
    }),
  ),
  chain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Underlying network this address represents' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp (RFC3339) of account creation.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for whitelisted address' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['APPROVED', 'PENDING']).annotate({
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
    }),
  ),
  travel_rule_info: Schema.optionalKey(
    TravelRuleInfoSchema.annotate({
      description: 'Travel rule information associated with the whitelisted address.',
    }),
  ),
})

export type WhitelistedAddress = Schema.Schema.Type<typeof WhitelistedAddressSchema>

export const BicSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z0-9]{11}$/),
  Schema.makeFilter((input) => [...input].length === 11, { expected: 'a string of 11 characters' }),
).annotate({
  description: 'Business Identifier Code (BIC/SWIFT).',
  jsonSchemaExamples: ['IRVTUS3NXXX'],
})

export type Bic = Schema.Schema.Type<typeof BicSchema>

export const CalendarDaySchema = Schema.Struct({
  core_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end time of the core market session.',
    jsonSchemaExamples: ['2025-01-02T16:00:00-05:00'],
  }),
  core_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start time of the core market session.',
    jsonSchemaExamples: ['2025-01-02T09:30:00-05:00'],
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date of the calendar day.', jsonSchemaExamples: ['2025-01-02'] }),
  lunch_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end time of the lunch session.' }),
  ),
  lunch_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start time of the lunch session.' }),
  ),
  post_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end time of the after-hours session.',
      jsonSchemaExamples: ['2025-01-02T20:00:00-05:00'],
    }),
  ),
  post_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start time of the after-hours session.',
      jsonSchemaExamples: ['2025-01-02T16:00:00-05:00'],
    }),
  ),
  pre_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end time of the pre-market session.',
      jsonSchemaExamples: ['2025-01-02T09:30:00-05:00'],
    }),
  ),
  pre_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start time of the pre-market session.',
      jsonSchemaExamples: ['2025-01-02T04:00:00-05:00'],
    }),
  ),
  settlement_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The settlement date.', jsonSchemaExamples: ['2025-01-03'] }),
  ),
}).annotate({ description: 'A calendar day.' })

export type CalendarDay = Schema.Schema.Type<typeof CalendarDaySchema>

export const MarketAcronymSchema = Schema.String.annotate({
  description: 'The acronym of the market.',
  jsonSchemaExamples: ['NYSE'],
})

export type MarketAcronym = Schema.Schema.Type<typeof MarketAcronymSchema>

export const MicSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z0-9]{4}$/),
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: 'Market identifier code (ISO 10383).', jsonSchemaExamples: ['XNYS'] })

export type Mic = Schema.Schema.Type<typeof MicSchema>

export const MarketNameSchema = Schema.String.annotate({
  description: 'The full name of the market.',
  jsonSchemaExamples: ['New York Stock Exchange'],
})

export type MarketName = Schema.Schema.Type<typeof MarketNameSchema>

export const MarketTimezoneSchema = Schema.String.annotate({
  description: 'The timezone of the market.',
  jsonSchemaExamples: ['America/New_York'],
})

export type MarketTimezone = Schema.Schema.Type<typeof MarketTimezoneSchema>

export const PublicMarketSchema = Schema.Struct({
  acronym: MarketAcronymSchema,
  bic: Schema.optionalKey(BicSchema),
  mic: Schema.optionalKey(MicSchema),
  name: MarketNameSchema,
  timezone: MarketTimezoneSchema,
}).annotate({ description: 'A market.' })

export type PublicMarket = Schema.Schema.Type<typeof PublicMarketSchema>

export const PhaseSchema = Schema.Literals(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = Schema.Schema.Type<typeof PhaseSchema>

export const ClockSchema = Schema.Struct({
  is_market_day: Schema.Boolean.annotate({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market close timestamp' }),
  next_market_open: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end of the current phase.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time on the clock.' }),
})

export type Clock = Schema.Schema.Type<typeof ClockSchema>

export const ClockRespSchema = Schema.Struct({ clocks: Schema.Array(ClockSchema) }).annotate({
  description: 'Clock response.',
})

export type ClockResp = Schema.Schema.Type<typeof ClockRespSchema>

export const LegacyCalendarDaySchema = Schema.Struct({
  close: Schema.String.annotate({
    description: 'The time the market closes at on this date in HH:MM format.',
    jsonSchemaExamples: ['16:00'],
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Date string in YYYY-MM-DD format.',
    jsonSchemaExamples: ['2025-01-02'],
  }),
  open: Schema.String.annotate({
    description: 'The time the market opens at on this date in HH:MM format.',
    jsonSchemaExamples: ['09:30'],
  }),
  session_close: Schema.String.annotate({
    description: 'The time the session closes at on this date in HHMM format.',
    jsonSchemaExamples: ['2000'],
  }),
  session_open: Schema.String.annotate({
    description: 'The time the session opens at on this date in HHMM format.',
    jsonSchemaExamples: ['0400'],
  }),
  settlement_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
    jsonSchemaExamples: ['2025-01-03'],
  }),
}).annotate({ description: 'A calendar day.' })

export type LegacyCalendarDay = Schema.Schema.Type<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = Schema.Struct({
  is_open: Schema.Boolean.annotate({ description: 'Whether or not the market is open.' }),
  next_close: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market close timestamp.' }),
  next_open: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market open timestamp.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Current timestamp.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      is_open: true,
      next_close: '2025-06-24T16:00:00-04:00',
      next_open: '2025-06-25T09:30:00-04:00',
      timestamp: '2025-06-24T14:15:22-04:00',
    },
  ],
})

export type LegacyClock = Schema.Schema.Type<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = Schema.Array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = Schema.Schema.Type<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = Schema.Literals([
  'BMO',
  'BNYM',
  'BOATS',
  'CEUX',
  'CHIX',
  'HKEX',
  'IEX',
  'IEXG',
  'ISE',
  'LSE',
  'MTA',
  'MTAA',
  'NASDAQ',
  'NYSE',
  'OCEA',
  'OPRA',
  'OTC',
  'OTCM',
  'SIFMA',
  'TADAWUL',
  'XAMS',
  'XBRU',
  'XDUB',
  'XETR',
  'XETRA',
  'XHKG',
  'XLIS',
  'XLON',
  'XNAS',
  'XNYS',
  'XPAR',
  'XSAU',
]).annotate({ description: 'The market identifier (MIC, BIC, or acronym).' })

export type Market = Schema.Schema.Type<typeof MarketSchema>

export const PublicCalendarRespSchema = Schema.Struct({
  calendar: Schema.Array(CalendarDaySchema).annotate({ description: 'The market calendar.' }),
  market: PublicMarketSchema,
}).annotate({ description: 'Calendar response.' })

export type PublicCalendarResp = Schema.Schema.Type<typeof PublicCalendarRespSchema>

export const LegacyIdempotencyKeyParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
export const PageTokenParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
})
export const EndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const LegacyDateTypeParamsSchema = Schema.Literals(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const LegacyStartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = Schema.String
export const StartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TimeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const TimezoneParamsSchema = Schema.Literal('UTC')

export const DeprecatedParamsHeaderSchema = Schema.String.annotate({
  jsonSchemaExamples: ['"deprecatedParam", "sort=legacy"'],
})
export const RatelimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitResetHeaderSchema = Schema.Number.check(Schema.isInt())

export const APIKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'APCA-API-KEY-ID',
  type: 'apiKey',
}
export const APISecretSecurityScheme = {
  description: '',
  in: 'header',
  name: 'APCA-API-SECRET-KEY',
  type: 'apiKey',
}

export const _400Response = {
  description: 'One of the request parameters is invalid. See the returned message for details.\n',
  headers: {
    'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
    'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
    'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
  },
}
export const _429Response = {
  description:
    "Too many requests. You hit the rate limit. Use the X-RateLimit-... response headers to make sure you're under the rate limit.\n",
  headers: {
    'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
    'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
    'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
  },
}
export const _500Response = {
  description:
    'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.\n',
}

export const BracketOrderResponseExample = {
  description:
    'A `bracket` order returned with its legs. The entry order and both legs share one `group_id`, and `group_role` identifies each order.',
  value: {
    asset_class: 'us_equity',
    asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    canceled_at: null,
    client_order_id: '5c2e8f1a-9d4b-4a7e-8c3f-6b1d0e9a2f47',
    created_at: '2026-09-28T14:30:12.418372Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
    group_role: 'entry',
    hwm: null,
    id: 'b7d0e2c1-6a4f-4d3b-9e8a-2c5f1a7b9d30',
    legs: [
      {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        canceled_at: null,
        client_order_id: '2d7e9b41-5f3a-4c8e-a1b6-9e0d3c7f2a58',
        created_at: '2026-09-28T14:30:12.418372Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        group_role: 'take_profit',
        hwm: null,
        id: 'c4a9f3e8-1b2d-4e6f-8a7c-5d3e2f1b0a96',
        legs: null,
        limit_price: '170',
        notional: null,
        order_class: 'bracket',
        order_type: 'limit',
        position_intent: 'sell_to_close',
        qty: '10',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'held',
        stop_price: null,
        submitted_at: '2026-09-28T14:30:12.402119Z',
        subtag: null,
        symbol: 'AAPL',
        time_in_force: 'gtc',
        trail_percent: null,
        trail_price: null,
        type: 'limit',
        updated_at: '2026-09-28T14:30:12.418372Z',
      },
      {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        canceled_at: null,
        client_order_id: '8a4c1f6e-3b9d-4e2a-b7c5-1f0e9d8a6b34',
        created_at: '2026-09-28T14:30:12.418372Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        group_role: 'stop_loss',
        hwm: null,
        id: 'e2f8b1a6-7c3d-4a5e-9b8f-0d1c6a4e3b72',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'bracket',
        order_type: 'stop',
        position_intent: 'sell_to_close',
        qty: '10',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'held',
        stop_price: '140',
        submitted_at: '2026-09-28T14:30:12.402119Z',
        subtag: null,
        symbol: 'AAPL',
        time_in_force: 'gtc',
        trail_percent: null,
        trail_price: null,
        type: 'stop',
        updated_at: '2026-09-28T14:30:12.418372Z',
      },
    ],
    limit_price: '150',
    notional: null,
    order_class: 'bracket',
    order_type: 'limit',
    position_intent: 'buy_to_open',
    qty: '10',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2026-09-28T14:30:12.402119Z',
    subtag: null,
    symbol: 'AAPL',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2026-09-28T14:30:12.418372Z',
  },
}
export const CryptoOrderResponseExample = {
  value: {
    asset_class: 'crypto',
    asset_id: 'a1733398-6acc-4e92-af24-0d0667f78713',
    canceled_at: null,
    client_order_id: '5b5d3d67-06ad-4ffa-af65-a117d0fc5a59',
    created_at: '2023-12-12T22:36:51.337711497Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '38e482f3-79a8-4f75-a057-f07a1ec6a397',
    legs: null,
    limit_price: '2100',
    notional: null,
    order_class: '',
    order_type: 'limit',
    qty: '0.02',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'pending_new',
    stop_price: null,
    submitted_at: '2023-12-12T22:36:51.313261061Z',
    subtag: null,
    symbol: 'ETH/USD',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T22:36:51.337754768Z',
  },
}
export const EquityOrderResponseExample = {
  value: {
    asset_class: 'us_equity',
    asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    canceled_at: null,
    client_order_id: '5680c4bc-9ac1-4a12-a44c-df427ba53032',
    created_at: '2023-12-12T22:31:24.668464435Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '7b08df51-c1ac-453c-99f9-323a5f075f0d',
    legs: null,
    limit_price: '150',
    notional: null,
    order_class: '',
    order_type: 'limit',
    qty: '2',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2023-12-12T22:31:24.577215743Z',
    subtag: null,
    symbol: 'AAPL',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T22:31:24.668464435Z',
  },
}
export const IPOOrderResponseExample = {
  value: {
    asset_class: 'ipo',
    asset_id: '9b6c7c1a-9eb2-4d4a-8a3a-1bf4c1d5cbaa',
    canceled_at: null,
    client_order_id: '0b3a90b6-6b5c-4d83-8c0e-9b3eaf4a8d11',
    created_at: '2025-09-15T13:30:42.117344821Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '5e2a8f1a-9c10-4d3a-8c64-7f59c1d18c11',
    legs: null,
    limit_price: null,
    notional: '500',
    order_class: '',
    order_type: 'market',
    qty: null,
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2025-09-15T13:30:42.094518219Z',
    subtag: null,
    symbol: 'FI111225',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'market',
    updated_at: '2025-09-15T13:30:42.117344821Z',
  },
}
export const MultilegOptionsOrderResponseExample = {
  value: {
    asset_class: '',
    asset_id: '',
    canceled_at: null,
    client_order_id: '646b1fe6-b212-4f54-94c6-429e7bcdee04',
    created_at: '2024-12-10T16:15:53.677230742Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: '2024-12-10T16:15:53.694Z',
    filled_avg_price: '1.28',
    filled_qty: '1',
    hwm: null,
    id: '83f37e9f-6b1f-49ed-8fc6-3e6af716323f',
    legs: [
      {
        asset_class: 'us_option',
        asset_id: 'f0ea14b2-8a49-4e9b-89d1-894c6e518a76',
        canceled_at: null,
        client_order_id: 'cc8cc104-fe43-476c-b25c-f62650fb73f9',
        created_at: '2024-12-10T16:15:53.677230742Z',
        expired_at: null,
        expires_at: '2024-12-10T21:00:00Z',
        extended_hours: false,
        failed_at: null,
        filled_at: '2024-12-10T16:15:53.694Z',
        filled_avg_price: '0.43',
        filled_qty: '3',
        hwm: null,
        id: 'df4ff24a-c58a-4e37-8b9f-ef32b83a11f2',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'buy_to_open',
        qty: '3',
        ratio_qty: '3',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'buy',
        source: null,
        status: 'filled',
        stop_price: null,
        submitted_at: '2024-12-10T16:15:53.684952901Z',
        subtag: null,
        symbol: 'AAPL241213C00250000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2024-12-10T16:15:53.725091158Z',
      },
      {
        asset_class: 'us_option',
        asset_id: 'f89940db-eeb1-46e6-8f9b-bb1f27a0b395',
        canceled_at: null,
        client_order_id: '0bd2d36d-4af2-4dfb-8418-333a5d5026fa',
        created_at: '2024-12-10T16:15:53.677230742Z',
        expired_at: null,
        expires_at: '2024-12-10T21:00:00Z',
        extended_hours: false,
        failed_at: null,
        filled_at: '2024-12-10T16:15:53.694Z',
        filled_avg_price: '0.01',
        filled_qty: '1',
        hwm: null,
        id: 'ecd91110-c34d-4e9d-a7bf-a9c27c40f8b5',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'sell_to_open',
        qty: '1',
        ratio_qty: '1',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'filled',
        stop_price: null,
        submitted_at: '2024-12-10T16:15:53.684952901Z',
        subtag: null,
        symbol: 'AAPL241213C00260000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2024-12-10T16:15:53.708983759Z',
      },
    ],
    limit_price: '10',
    notional: null,
    order_class: 'mleg',
    order_type: 'limit',
    qty: '1',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: '',
    source: null,
    status: 'filled',
    stop_price: null,
    submitted_at: '2024-12-10T16:15:53.684952901Z',
    subtag: null,
    symbol: '',
    time_in_force: 'day',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2024-12-10T16:15:53.725139688Z',
  },
}
export const OptionOrderResponseExample = {
  value: {
    asset_class: 'us_option',
    asset_id: '98359ef7-5124-49f3-85ea-5cf02df6defa',
    canceled_at: null,
    client_order_id: '58cd43a7-029e-457e-b77f-cd4f61f00f2a',
    created_at: '2023-12-12T21:35:49.102449524Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '30a077fa-96f6-4f20-a052-4b921ee2f243',
    legs: null,
    limit_price: '10',
    notional: null,
    order_class: 'simple',
    order_type: 'limit',
    qty: '2',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'pending_new',
    stop_price: null,
    submitted_at: '2023-12-12T21:35:49.056332248Z',
    subtag: null,
    symbol: 'AAPL250620C00100000',
    time_in_force: 'day',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T21:35:49.102504673Z',
  },
}
export const TravelRuleValidationErrorExample = {
  description: "The request requires the beneficiary's name before the transfer can proceed.",
  summary: 'Missing beneficiary name',
  value: {
    error_code: 'BENEFICIARY_NAME_REQUIRED',
    message: "Please provide the beneficiary's name. Select one of the following options.",
    next_actions: [
      {
        description: "Provide the recipient's first and last name.",
        name: 'supply_beneficiaryName_naturalPerson',
        required_fields: [
          {
            description: "The recipient's first name.",
            field: 'beneficiary_given_name',
            value_type: 'string',
          },
          {
            description: "The recipient's last name.",
            field: 'beneficiary_family_name',
            value_type: 'string',
          },
        ],
        type: 'ONE_OF',
      },
      {
        description: "Provide the entity's legal name.",
        name: 'supply_beneficiaryName_legalEntity',
        required_fields: [
          {
            description: 'The legal name of the receiving entity.',
            field: 'beneficiary_entity_name',
            value_type: 'string',
          },
        ],
        type: 'ONE_OF',
      },
    ],
  },
}

export const getV1LocatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_token: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
        }),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      status: Schema.optionalKey(LocateStatusSchema),
      symbol: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListLocatesResponseSchema),
})

export const postV1LocatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateLocateRequestSchema),
  response: Schema.toStandardSchemaV1(LocateSchema),
})

export const getV1LocatesLocateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ locate_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(LocateSchema),
})

export const getV1LocatesQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(ListLocateQuotesResponseSchema),
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2AccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV2AccountActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      activity_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ActivityTypeFilterSchema)),
        ),
      ),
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
      direction: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ jsonSchemaExamples: ['desc'] }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([TradingActivitiesSchema, NonTradeActivitiesSchema]).annotate({
        description:
          'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
      }),
    ),
  ),
})

export const getV2AccountActivitiesActivityTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activity_type: ActivityTypeFilterSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      direction: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ jsonSchemaExamples: ['desc'] }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([TradingActivitiesSchema, NonTradeActivitiesSchema]).annotate({
        description:
          'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
      }),
    ),
  ),
})

export const getV2AccountConfigurationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountConfigurationsSchema),
})

export const patchV2AccountConfigurationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountConfigurationsSchema),
  response: Schema.toStandardSchemaV1(AccountConfigurationsSchema),
})

export const getV2AccountPortfolioHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
      ),
      timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
      intraday_reporting: Schema.Literals(['market_hours', 'extended_hours', 'continuous']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('market_hours')),
      ),
      start: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
      pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('per_day')),
      ),
      end: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
      extended_hours: Schema.optionalKey(Schema.String),
      cashflow_types: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioHistorySchema),
})

export const getV2AssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      asset_class: Schema.optionalKey(Schema.String),
      exchange: Schema.optionalKey(Schema.String),
      attributes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(AssetAttributeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetsSchema)),
})

export const getV2AssetsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AssetsSchema),
})

export const getV2CalendarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(LegacyPublicCalendarRespSchema),
})

export const getV2ClockHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LegacyClockSchema),
})

export const getV2CorporateActionsAnnouncementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ca_types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(CorporateActionCaTypeSchema)),
      ),
      since: Schema.String,
      until: Schema.String,
      symbol: Schema.optionalKey(Schema.String),
      cusip: Schema.optionalKey(Schema.String),
      date_type: Schema.Literals([
        'declaration_date',
        'ex_date',
        'record_date',
        'payable_date',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('payable_date'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CorporateAnnouncementSchema)),
})

export const getV2CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CorporateAnnouncementSchema),
})

export const getV2OptionsContractsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      underlying_symbols: Schema.optionalKey(Schema.String),
      show_deliverables: Schema.optionalKey(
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
      type: Schema.optionalKey(OptionContractTypeSchema),
      style: Schema.optionalKey(OptionContractStyleSchema),
      strike_price_gte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page_token: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
        }),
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
          .check(Schema.isInt()),
      ),
      ppind: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionContractsResponseSchema),
})

export const getV2OptionsContractsSymbolOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OptionContractSchema),
})

export const getV2OrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['open', 'closed', 'all']).annotate({ jsonSchemaExamples: ['open'] }),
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
          .check(Schema.isInt()),
      ),
      after: Schema.optionalKey(Schema.String),
      until: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      nested: Schema.optionalKey(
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
      symbols: Schema.optionalKey(Schema.String),
      side: Schema.optionalKey(Schema.String),
      asset_class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'us_equity',
                'us_option',
                'crypto',
                'crypto_perp',
                'treasury',
                'corporate',
                'global_equity',
                'us_index',
                'us_equity_chain',
                'ipo',
                'all',
              ]),
            ),
          ),
        ),
      ),
      before_order_id: Schema.optionalKey(Schema.String),
      after_order_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderSchema)),
})

export const postV2OrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const deleteV2OrdersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CanceledOrderResponseSchema)),
})

export const getV2OrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nested: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const deleteV2OrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchV2OrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PatchOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getV2OrdersByClientOrderIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ client_order_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getV2PositionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PositionSchema)),
})

export const deleteV2PositionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancel_orders: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PositionClosedResponseSchema)),
})

export const getV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PositionSchema),
})

export const deleteV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      qty: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      percentage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postV2PositionsSymbolOrContractIdDoNotExerciseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV2PositionsSymbolOrContractIdExerciseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV2TokenizationMintHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TokenizationMintRequestSchema),
  response: Schema.toStandardSchemaV1(TokenizationMintResponseSchema),
})

export const getV2TokenizationRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(TokenizationRequestTypeSchema),
      status: Schema.optionalKey(TokenizationRequestStatusSchema),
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
  response: Schema.toStandardSchemaV1(Schema.Array(TokenizationRequestSchema)),
})

export const getV2TokenizationRequestsTokenizationRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenization_request_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
})

export const getV2TokenizationRequestsByClientRequestIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_request_id: Schema.String.annotate({
        jsonSchemaExamples: ['ap-request-2025-11-04-001'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
})

export const getV2WalletsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset: Schema.optionalKey(Schema.String),
      chain: Schema.optionalKey(CryptoChainSchema),
      network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CryptoWalletSchema),
})

export const getV2WalletsFeesEstimateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset: Schema.optionalKey(Schema.String),
      from_address: Schema.optionalKey(Schema.String),
      to_address: Schema.optionalKey(Schema.String),
      amount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WalletFeeEstimateResponseSchema),
})

export const getV2WalletsTransfersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CryptoTransferSchema),
})

export const getV2WalletsTransfersTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoTransferSchema),
})

export const getV2WalletsTravelRuleVaspsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      emailDomain: Schema.optionalKey(Schema.String),
      chainalysisName: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.String.check(
        Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('name:ASC')))
        .annotate({ jsonSchemaExamples: ['name:ASC'] }),
      includeSubsidiaryVASPs: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchVASPsResponseSchema),
})

export const getV2WalletsWhitelistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WhitelistedAddressSchema),
})

export const postV2WalletsWhitelistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWhitelistedAddressRequestSchema),
  response: Schema.toStandardSchemaV1(WhitelistedAddressSchema),
})

export const deleteV2WalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ whitelisted_address_id: Schema.String })),
})

export const patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ whitelisted_address_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
})

export const getV2WatchlistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WatchlistWithoutAssetSchema)),
})

export const postV2WatchlistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const getV2WatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const putV2WatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const postV2WatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AddAssetToWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const deleteV2WatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteV2WatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()), symbol: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const getV2WatchlistsByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const putV2WatchlistsByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const postV2WatchlistsByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(AddAssetToWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const deleteV2WatchlistsByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getV3CalendarMarketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ market: MarketSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      timezone: Schema.optionalKey(Schema.Literal('UTC')),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicCalendarRespSchema),
})

export const getV3ClockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      markets: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClockRespSchema),
})
