import { t } from 'elysia'

export const CommonNTAActivityV2Schema = t.Object(
  {
    group_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Optional group ID which can help grouping together related activities',
      }),
    ),
    system_date: t.Date({ description: 'The date when the activity was booked' }),
  },
  { description: 'Shared fields for non-trade (NTA) activity records.' },
)

export const CommonAcatActivityV2Schema = t.Object({
  external_id: t.String({ description: 'The ID that DTCC assigned to this transfer' }),
  hold_date: t.Optional(t.Date({ description: 'Hold date when the transfers settle' })),
  request_id: t.String({ format: 'uuid', description: 'The ID for original ACATS request' }),
})

export const AcatcActivityV2Schema = t.Intersect(
  [CommonNTAActivityV2Schema, CommonAcatActivityV2Schema],
  { description: 'Automated customer account transfer service (cash)' },
)

export const AcatsActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    t.Object({
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Automated customer account transfer service (stock)' },
)

export const AccountStatusSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'ACTIVE',
    examples: ['ACTIVE'],
    title: 'AccountStatus',
    description:
      'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
    default: undefined,
  },
)

export const AccountSchema = t.Object(
  {
    account_blocked: t.Optional(
      t.Boolean({ description: 'If true, the account activity by user is prohibited.' }),
    ),
    account_number: t.Optional(t.Union([t.String({ description: 'Account number.' }), t.Null()])),
    accrued_fees: t.Optional(t.String({ description: 'The fees collected.' })),
    balance_asof: t.Optional(
      t.String({
        example: '2021-04-01',
        description: 'The date of the snapshot for `last_*` fields',
      }),
    ),
    buying_power: t.Optional(
      t.String({
        description:
          'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
      }),
    ),
    cash: t.Optional(t.String({ description: 'Cash Balance\n' })),
    created_at: t.Optional(t.Date({ description: 'Timestamp this account was created at\n' })),
    crypto_status: t.Optional(AccountStatusSchema),
    currency: t.Optional(t.String({ example: 'USD', description: 'USD\n' })),
    equity: t.Optional(t.String({ description: 'Cash + long_market_value + short_market_value' })),
    id: t.String({ format: 'uuid', description: 'Account Id.\n' }),
    initial_margin: t.Optional(
      t.String({ description: 'Reg T initial margin requirement (continuously updated value)' }),
    ),
    intraday_adjustments: t.Optional(
      t.String({
        example: '0',
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
      }),
    ),
    last_equity: t.Optional(
      t.String({ description: 'Equity as of previous trading day at 16:00:00 ET' }),
    ),
    last_maintenance_margin: t.Optional(
      t.String({ description: 'Your maintenance margin requirement on the previous trading day' }),
    ),
    long_market_value: t.Optional(
      t.String({ description: 'Real-time MtM value of all long positions held in the account\n' }),
    ),
    maintenance_margin: t.Optional(
      t.String({ description: 'Maintenance margin requirement (continuously updated value)' }),
    ),
    multiplier: t.Optional(
      t.String({
        description:
          'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
      }),
    ),
    non_marginable_buying_power: t.Optional(
      t.String({ description: 'Current available non-margin dollar buying power' }),
    ),
    options_approved_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        example: 3,
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        default: undefined,
      }),
    ),
    options_buying_power: t.Optional(
      t.String({ description: 'Your buying power for options trading\n' }),
    ),
    options_trading_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        example: 3,
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        default: undefined,
      }),
    ),
    pending_reg_taf_fees: t.Optional(
      t.String({ description: 'Pending regulatory fees for the account.\n' }),
    ),
    pending_transfer_in: t.Optional(t.String({ description: 'Cash pending transfer in.' })),
    pending_transfer_out: t.Optional(t.String({ description: 'Cash pending transfer out.' })),
    portfolio_value: t.Optional(
      t.String({
        description:
          'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
      }),
    ),
    regt_buying_power: t.Optional(
      t.String({
        description:
          'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
      }),
    ),
    short_market_value: t.Optional(
      t.String({ description: 'Real-time MtM value of all short positions held in the account' }),
    ),
    shorting_enabled: t.Optional(
      t.Boolean({ description: 'Flag to denote whether or not the account is permitted to short' }),
    ),
    sma: t.Optional(
      t.String({
        description:
          'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
      }),
    ),
    status: AccountStatusSchema,
    trade_suspended_by_user: t.Optional(
      t.Boolean({
        description: 'User setting. If true, the account is not allowed to place orders.',
      }),
    ),
    trading_blocked: t.Optional(
      t.Boolean({ description: 'If true, the account is not allowed to place orders.\n' }),
    ),
    transfers_blocked: t.Optional(
      t.Boolean({ description: 'If true, the account is not allowed to request money transfers.' }),
    ),
  },
  {
    examples: [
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
    title: 'Account',
    description:
      "The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only.\n",
  },
)

export const AccountConfigurationsSchema = t.Object(
  {
    disable_overnight_trading: t.Optional(
      t.Boolean({ description: 'If true, overnight trading is disabled.' }),
    ),
    fractional_trading: t.Optional(
      t.Boolean({ description: 'If true, account is able to participate in fractional trading' }),
    ),
    max_margin_multiplier: t.Optional(
      t.String({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      }),
    ),
    max_options_trading_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        default: undefined,
      }),
    ),
    no_shorting: t.Optional(t.Boolean({ description: 'If true, account becomes long-only mode.' })),
    ptp_no_exception_entry: t.Optional(
      t.Boolean({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      }),
    ),
    suspend_trade: t.Optional(t.Boolean({ description: 'If true, new orders are blocked.' })),
    trade_confirm_email: t.Optional(
      t.UnionEnum(['all', 'none'], {
        description: 'all or none. If none, emails for order fills are not sent.',
        default: undefined,
      }),
    ),
  },
  {
    examples: [
      {
        disable_overnight_trading: false,
        fractional_trading: true,
        max_margin_multiplier: '4',
        no_shorting: false,
        suspend_trade: false,
        trade_confirm_email: 'all',
      },
    ],
    title: 'AccountConfigurations',
    description:
      'The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs.',
  },
)

export const ActivityEventV2AssetSchema = t.Object(
  {
    cusip: t.Optional(
      t.String({
        example: '037833100',
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '790f3f26-4e7c-4f46-93f4-0425a28873da',
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
      }),
    ),
    isin: t.Optional(
      t.String({
        example: 'US0378331005',
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
      }),
    ),
    symbol: t.Optional(
      t.String({ example: 'AAPL', description: 'Symbol. For options, the contract symbol.' }),
    ),
  },
  {
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  },
)

export const ActivityEventV2CommonFieldsSchema = t.Object(
  {
    activity_subtype: t.Optional(
      t.String({ description: 'Sub category for activity type, if any' }),
    ),
    activity_type: t.String({
      description:
        'The type of the activity, which can be trade or any of the non trade activities',
    }),
    asset: t.Optional(ActivityEventV2AssetSchema),
    at: t.Date({ description: 'Timestamp of event' }),
    currency: t.String({ description: 'Currency code in ISO format' }),
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'Lexically sortable, monotonically increasing character string',
    }),
    executed_at: t.Date({ description: 'Execution time for the activity event' }),
    net_amount: t.Optional(
      t.String({
        description: 'The net amount of money (positive or negative) associated with the activity',
      }),
    ),
    previous_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      }),
    ),
    price: t.Optional(
      t.String({ description: 'The price of the security involved with the activity' }),
    ),
    qty: t.Optional(
      t.String({ description: 'The quantity of the security involved with the activity' }),
    ),
    ref_id: t.String({
      format: 'uuid',
      description:
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
    }),
    settle_date: t.Date({ description: 'Date when the activity settled' }),
    status: t.String({ description: 'Status of the activity' }),
    swap_fee_bps: t.Optional(
      t.String({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      }),
    ),
    swap_rate: t.Optional(
      t.String({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      }),
    ),
  },
  { description: 'Represents the common fields for all Activity V2 Events' },
)

export const ActivityV2DetailTRDSchema = t.Object(
  {
    asset_id: t.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    client_order_id: t.Optional(t.String({ description: 'Order ID provided by the customer' })),
    commission: t.Optional(
      t.String({ description: 'Commission to collect from the account holder' }),
    ),
    cum_qty: t.String({ description: 'Total filled quantity on the order' }),
    cusip: t.Optional(
      t.String({ description: 'CUSIP of the security involved with the activity' }),
    ),
    execution_type: t.UnionEnum(['fill', 'partial_fill', 'trade_correct', 'trade_bust'], {
      description: 'The execution type',
      default: undefined,
    }),
    leaves_qty: t.String({
      description: 'Unfilled quantity on the order, when order is filled value could be 0',
    }),
    order_id: t.String({ format: 'uuid', description: 'Order ID generated by Alpaca' }),
    order_status: t.String({ description: 'Identifies the current status of the order' }),
    settlement_currency: t.Optional(
      t.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: t.UnionEnum(['buy', 'sell'], {
      description: 'Represents what side of the transaction an order was on',
      default: undefined,
    }),
    symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { description: 'Activity details for a fill or partial_fill event' },
)

export const CommonCaActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  t.Object({
    ca_id: t.Optional(
      t.String({ format: 'uuid', description: 'The unique identifier for this corporate action' }),
    ),
    position_date: t.Date({ description: 'The position_date for this corporate action' }),
    reorg_id: t.Optional(
      t.String({
        description: 'The reorg identifier, if present in the source corporate action definition',
      }),
    ),
  }),
])

export const DIVSPDActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Total cash amount paid' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: t.Optional(
        t.Date({ description: 'When due bills stop applying for this event' }),
      ),
      due_bill_on_date: t.Optional(
        t.Date({ description: 'When due bills begin to apply for this event' }),
      ),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive cash in lieu',
      }),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      foreign: t.UnionEnum(['true', 'false'], {
        example: 'false',
        description:
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        default: undefined,
      }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'Cash payout per share' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      special: t.UnionEnum(['true', 'false'], {
        example: 'false',
        description:
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        default: undefined,
      }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Substitute payment in lieu of dividend' },
)

export const CommonCDIVActivityV2Schema = t.Object({
  cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
  due_bill_off_date: t.Optional(
    t.Date({ description: 'When due bills stop applying for this event' }),
  ),
  due_bill_on_date: t.Optional(
    t.Date({ description: 'When due bills begin to apply for this event' }),
  ),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  foreign: t.UnionEnum(['true', 'false'], {
    example: 'false',
    description:
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    default: undefined,
  }),
  isin: t.Optional(
    t.String({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  rate: t.String({ description: 'Dividend rate per share' }),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  special: t.UnionEnum(['true', 'false'], {
    example: 'false',
    description:
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    default: undefined,
  }),
  symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
})

export const CDIVActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Total cash amount paid' }),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the dividend or return of capital',
      }),
    }),
  ],
  {
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  },
)

export const CommonSDIVActivityV2Schema = t.Object({
  cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  isin: t.Optional(
    t.String({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  rate: t.String({ description: 'Dividend rate per share' }),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
})

export const SDIVActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    t.Object({
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the dividend',
      }),
      new_qty: t.String({ description: 'The total number of shares after the dividend' }),
      paid_qty: t.String({ description: 'The paid quantity' }),
    }),
  ],
  { description: 'Stock dividend' },
)

export const CGDActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Cash amount paid for this leg' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the capital gains distribution',
      }),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      long_term_rate: t.Optional(
        t.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      short_term_rate: t.Optional(
        t.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  },
)

export const CommonSplitActivityV2Schema = t.Object({
  new_cusip: t.String({ description: 'CUSIP of the new security after the split' }),
  new_isin: t.Optional(t.String({ description: 'ISIN of the new security after the split' })),
  new_rate: t.String({ description: 'Ratio of new shares received' }),
  old_cusip: t.String({ description: 'CUSIP of the old security before the split' }),
  old_isin: t.Optional(t.String({ description: 'ISIN of the old security before the split' })),
  old_rate: t.String({ description: 'Ratio of old shares exchanged' }),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
})

export const CommonSplitStockActivityV2Schema = t.Intersect([
  CommonCaActivityV2Schema,
  CommonSplitActivityV2Schema,
  t.Object({
    new_qty: t.String({ description: 'The new quantity after the split' }),
    old_qty: t.String({ description: 'The old quantity before the split' }),
  }),
])

export const ForwardSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      due_bill_redemption_date: t.Optional(
        t.Date({ description: 'When due bills related to the split are redeemed' }),
      ),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security being split' }),
    }),
  ],
  { description: 'Forward stock split' },
)

export const ReverseSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      new_symbol: t.Optional(
        t.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Reverse stock split' },
)

export const UnitSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      alternate_cusip: t.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_isin: t.Optional(
        t.String({ description: 'ISIN for the alternate security after the split' }),
      ),
      alternate_qty: t.String({ description: 'Quantity of alternate shares received' }),
      alternate_rate: t.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: t.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: t.Date({ description: 'When the unit split becomes effective' }),
      new_symbol: t.String({ description: 'Symbol of the new security after the split' }),
      old_symbol: t.String({ description: 'Symbol of the old security before the split' }),
    }),
  ],
  { description: 'Unit split' },
)

export const CommonSpinoffActivityV2Schema = t.Object({
  due_bill_redemption_date: t.Optional(
    t.Date({ description: 'When due bills related to the spinoff are redeemed' }),
  ),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  new_cusip: t.String({ description: 'CUSIP of the new security' }),
  new_isin: t.Optional(t.String({ description: 'ISIN of the new security' })),
  new_price: t.String({ description: 'Market price of new shares after the spinoff' }),
  new_rate: t.String({ description: 'Ratio of new shares received' }),
  new_symbol: t.String({ description: 'Symbol of the new security' }),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  source_cusip: t.String({ description: 'CUSIP of the parent security' }),
  source_isin: t.Optional(t.String({ description: 'ISIN of the parent security' })),
  source_price: t.String({ description: 'Market price of parent shares before the spinoff' }),
  source_rate: t.String({ description: 'Ratio of parent shares' }),
  source_symbol: t.String({ description: 'Symbol of the parent security' }),
})

export const SpinoffActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    t.Object({
      new_qty: t.String({ description: 'The new quantity' }),
      source_qty: t.String({ description: 'The source quantity' }),
    }),
  ],
  { description: 'Spinoff' },
)

export const CommonMAActivityV2Schema = t.Object({
  acquiree_cusip: t.String({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: t.Optional(t.String({ description: 'ISIN of the acquiree' })),
  acquiree_rate: t.Optional(t.String({ description: 'Rate of the acquiree' })),
  acquiree_symbol: t.String({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: t.Optional(t.String({ description: 'CUSIP of the acquirer' })),
  acquirer_isin: t.Optional(t.String({ description: 'ISIN of the acquirer' })),
  acquirer_rate: t.Optional(t.String({ description: 'Rate of the acquirer' })),
  acquirer_symbol: t.Optional(t.String({ description: 'Symbol of the acquirer' })),
  effective_date: t.Date({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: t.Date({ description: 'The payable date' }),
})

export const MAActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    t.Object({
      acquiree_qty: t.String({ description: 'Quantity of the acquiree' }),
      acquirer_qty: t.Optional(t.String({ description: 'Quantity of the acquirer' })),
      cash_payout: t.Optional(t.String({ description: 'The cash payout' })),
      cash_rate: t.Optional(t.String({ description: 'The cash rate' })),
    }),
  ],
  { description: 'Merger and acquisition' },
)

export const CommonNCActivityV2Schema = t.Object({
  new_cusip: t.String({ description: 'New CUSIP for the name change' }),
  new_symbol: t.String({ description: 'New symbol for the name change' }),
  old_cusip: t.String({ description: 'Old CUSIP for the name change' }),
  old_symbol: t.String({ description: 'Old symbol for the name change' }),
})

export const NCActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    t.Object({ position_qty: t.String({ description: 'The position quantity' }) }),
  ],
  { description: 'Name change' },
)

export const FixedIncomeRedemptionActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      ca_id: t.String({
        format: 'uuid',
        description: 'The unique identifier for this corporate action',
      }),
      cash_payout: t.String({ description: 'The cash payout' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: t.Date({ description: 'The payment date' }),
      qty: t.String({ description: 'Quantity for the redemption' }),
    }),
  ],
  { description: 'Redemption' },
)

export const FixedIncomeInterestTypeSchema = t.UnionEnum(['coupon', 'accrued'], {
  example: 'accrued',
  title: 'FixedIncomeInterestType',
  description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
  default: undefined,
})

export const CommonFixedIncomeInterestActivityV2Schema = t.Object(
  {
    accrued_interest_rate: t.Optional(
      t.String({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      }),
    ),
    cash_payout: t.String({ description: 'The cash payout for this interest activity' }),
    cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: t.String({
      example: '1000',
      description: 'The entitled quantity (principal / face amount)',
    }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: t.Optional(
      t.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '257bf308-a6b7-4777-8cf6-00dc441dc4d3',
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
      }),
    ),
    parent_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '46aecae1-4629-4bcf-b441-0d8c847a1787',
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
      }),
    ),
    payment_date: t.Optional(t.Date({ description: 'The payment date' })),
    price: t.Optional(
      t.String({ description: 'Call price used for accrued-interest-on-call variants' }),
    ),
    rate: t.Optional(
      t.String({ description: 'Coupon rate amount (present for regular coupon payments)' }),
    ),
    record_date: t.Optional(t.Date({ description: 'The record date' })),
  },
  {
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  },
)

export const FixedIncomeInterestActivityV2Schema = t.Intersect(
  [CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema],
  { description: 'Fixed income interest (INT/FI)' },
)

export const CommonREOActivityV2Schema = t.Object(
  {
    cash_payout: t.Optional(t.String({ description: 'Cash payout amount' })),
    cash_rate: t.Optional(t.String({ description: 'Cash rate per share' })),
    cusip: t.Optional(t.String({ description: 'CUSIP received on this stock leg' })),
    effective_date: t.Optional(t.Date({ description: 'Effective date of the reorganization' })),
    isin: t.Optional(t.String({ description: 'ISIN received on this stock leg' })),
    new_rate: t.Optional(t.String({ description: 'New ratio for this stock leg' })),
    payable_date: t.Date({ description: 'Payable date of the reorganization' }),
    qty: t.Optional(t.String({ description: 'Quantity received on this stock leg' })),
    removed_qty: t.Optional(
      t.String({ description: 'Positive quantity removed from the source position' }),
    ),
    source_cusip: t.String({ description: 'CUSIP of the source security' }),
    source_isin: t.Optional(t.String({ description: 'ISIN of the source security' })),
    source_qty: t.Optional(t.String({ description: 'Source position quantity' })),
    source_rate: t.Optional(t.String({ description: 'Source ratio for this stock leg' })),
    source_symbol: t.String({ example: 'CEPT', description: 'Symbol of the source security' }),
    symbol: t.Optional(
      t.String({ example: 'SECZ', description: 'Symbol received on this stock leg' }),
    ),
  },
  {
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  },
)

export const REOActivityV2Schema = t.Intersect(
  [CommonCaActivityV2Schema, CommonREOActivityV2Schema],
  { description: 'Reorganization (REO)' },
)

export const RightsDistributionActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      expiration_date: t.Optional(
        t.Date({ description: 'The expiration date for the rights distribution' }),
      ),
      new_cusip: t.String({ description: 'The new CUSIP' }),
      new_qty: t.String({ description: 'The new quantity' }),
      new_symbol: t.String({ description: 'The new symbol' }),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'The rate for the rights distribution' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      source_cusip: t.String({ description: 'The source CUSIP' }),
      source_qty: t.String({ description: 'The source quantity' }),
      source_symbol: t.String({ description: 'The source symbol' }),
    }),
  ],
  { description: 'Rights distribution' },
)

export const CommonVOFSubtypeActivityV2Schema = t.Object({
  new_cusip: t.Optional(t.String({ description: 'CUSIP of the new security' })),
  new_symbol: t.Optional(t.String({ description: 'Symbol of the new security' })),
  source_cusip: t.String({ description: 'CUSIP of the parent security' }),
  source_symbol: t.String({ description: 'Symbol of the parent security' }),
})

export const RightsSubscriptionElectionActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const TenderOfferActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const ExchangeOfferActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const WarrantExerciseElectionActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const WRMActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      removed_qty: t.String({ description: 'The removed quantity' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Worthless Removal' },
)

export const CommonOPCAActivityV2Schema = t.Intersect([
  CommonCaActivityV2Schema,
  t.Object({
    new_contract_symbol: t.String({ description: 'The new contract symbol' }),
    new_qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    old_contract_symbol: t.String({ description: 'The old contract symbol' }),
    old_qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      }),
    ),
  }),
])

export const OpcaCDIVActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema],
  { description: 'Options corporate action of cash dividend or return of capital' },
)

export const OpcaSDIVActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema],
  { description: 'Options corporate action of stock dividend' },
)

export const OpcaMAActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonMAActivityV2Schema],
  { description: 'Options corporate action of Mergers & Acquisitions' },
)

export const OpcaNCActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonNCActivityV2Schema],
  { description: 'Options corporate action of name changes' },
)

export const OpcaSPINActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema],
  { description: 'Options corporate action of spin-offs' },
)

export const OpcaFSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      due_bill_redemption_date: t.Optional(
        t.Date({ description: 'When due bills related to the split are redeemed' }),
      ),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Options corporate action of forward-splits' },
)

export const OpcaUSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      alternate_cusip: t.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_rate: t.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: t.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: t.Date({ description: 'When the unit split becomes effective' }),
      new_symbol: t.String({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: t.String({
        description: 'The old symbol of the security involved with the activity',
      }),
    }),
  ],
  { description: 'Options corporate action of unit-splits' },
)

export const OpcaRSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      new_symbol: t.Optional(
        t.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Options corporate action of reverse-splits' },
)

export const OpcaCGDActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the underlying security' }),
      ex_date: t.Optional(
        t.Date({ description: 'The ex_date for the underlying capital gains distribution' }),
      ),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the underlying security, when applicable' }),
      ),
      long_term_rate: t.Optional(
        t.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for the underlying capital gains distribution' }),
      ),
      rate: t.String({
        description:
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      }),
      record_date: t.Optional(
        t.Date({ description: 'The record_date for the underlying capital gains distribution' }),
      ),
      short_term_rate: t.Optional(
        t.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the underlying security' }),
    }),
  ],
  {
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  },
)

export const CommonOptionsActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  t.Object(
    {
      contract_symbol: t.Optional(
        t.String({ description: 'The contract symbol of the security involved with the activity' }),
      ),
      cusip: t.Optional(
        t.String({ description: 'The CUSIP of the security involved with the activity' }),
      ),
      symbol: t.Optional(
        t.String({ description: 'The symbol of the security involved with the activity' }),
      ),
    },
    { description: 'Shared fields for option-related non-trade activity records.' },
  ),
])

export const OPASNActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option assignment',
})

export const OPEXCActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option exercise',
})

export const OPEXPActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option expiry',
})

export const OPTRDActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Trading activity that is paired with the assignment/exercise',
})

export const OPCSHActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option cash deliverable for non-standard contracts',
})

export const FOPTActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      contra: t.String({ description: 'Contra for the transfer' }),
      external_id: t.String({ description: 'External ID of the transfer' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Free-of-payment (FOP) transfers' },
)

export const DIVNRAActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: t.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
      tax_country: t.Optional(
        t.String({
          example: 'THA',
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
        }),
      ),
      tax_rate: t.Optional(
        t.String({
          example: '0.15',
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
        }),
      ),
    }),
  ],
  { description: 'Dividend withholding for non resident aliens' },
)

export const DIVWHActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      parent_id: t.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Dividend tax withholding (e.g. foreign withholding on global securities)' },
)

export const CommonJournalActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      journal_id: t.Optional(t.String({ format: 'uuid', description: "The journal's ID" })),
    }),
  ],
  { description: 'Shared fields for journal non-trade activity records.' },
)

export const JNLSActivityV2Schema = t.Intersect(
  [
    CommonJournalActivityV2Schema,
    t.Object({
      issuer: t.Optional(
        t.String({
          example: 'xstocks',
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Journal entry (stock)' },
)

export const JNLCActivityV2Schema = t.Intersect([CommonJournalActivityV2Schema, t.Object({})], {
  description: 'Journal entry (cash)',
})

export const CSWActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      bank_transaction_id: t.Optional(
        t.String({ format: 'uuid', description: "The bank transaction's ID" }),
      ),
    }),
  ],
  { description: 'Cash withdrawal' },
)

export const FEEActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      execution_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      order_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      parent_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        }),
      ),
      swap_rate: t.Optional(
        t.String({
          description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
        }),
      ),
    }),
  ],
  { description: 'Fee' },
)

export const MEMActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({ transfer_id: t.String({ format: 'uuid', description: "The transfer's ID" }) }),
  ],
  { description: 'Instant funding memopost' },
)

export const OCTActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      symbol: t.String({
        description: 'The symbol of the asset involved with the on chain transaction',
      }),
      transfer_id: t.String({
        format: 'uuid',
        description: 'The transfer ID of the associated deposit or withdrawal',
      }),
    }),
  ],
  {
    example: {
      symbol: 'USDCUSD',
      system_date: '2026-07-31',
      transfer_id: '08d7a129-bd3e-4480-94ff-1a7288166845',
    },
    description: 'On chain transaction (blockchain deposit/withdrawal)',
  },
)

export const FXTRDActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      order_id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Order ID of the conversion, when the activity has one.',
        }),
      ),
      swap_rate: t.Optional(
        t.String({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        }),
      ),
    }),
  ],
  { description: 'Currency conversion.' },
)

export const ActivityV2DetailNTASchema = t.Union([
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

export const ActivityEventV2Schema = t.Intersect(
  [
    ActivityEventV2CommonFieldsSchema,
    t.Object({ details: t.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ],
  {
    title: 'ActivityEventV2',
    description: 'Represents an account activity, sent over the Event Streaming API.',
  },
)

export const ActivitySubTypeSchema = t.String({
  title: 'ActivitySubType',
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export const ActivityTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    examples: ['FILL'],
    title: 'ActivityType',
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
    default: undefined,
  },
)

export const ActivityTypeFilterSchema = t.UnionEnum(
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
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
    default: undefined,
  },
)

export const AddAssetToWatchlistRequestSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description:
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      }),
    ),
  },
  {
    title: 'AddAssetToWatchlistRequest',
    description: 'Request format used for appending an asset to an existing watchlist.',
  },
)

export const AdvancedInstructionsSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(['DMA', 'TWAP', 'VWAP'], {
        example: 'DMA',
        description: 'The advanced routing algorithm to use for the order',
        default: undefined,
      }),
    ),
    destination: t.Optional(
      t.UnionEnum(['NYSE', 'NASDAQ', 'ARCA', 'IEX', 'MEMX'], {
        example: 'NYSE',
        description: 'Target exchange for order execution',
        default: undefined,
      }),
    ),
    display_qty: t.Optional(
      t.String({
        example: '100',
        description:
          'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
      }),
    ),
    end_time: t.Optional(
      t.Date({
        example: '2025-07-21T15:30:00-04:00',
        description:
          'When the algorithm is to be done executing. Must be within current market trading hours',
      }),
    ),
    max_percentage: t.Optional(
      t.String({
        example: '0.314',
        description:
          "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
      }),
    ),
    start_time: t.Optional(
      t.Date({
        example: '2025-07-21T09:30:00-04:00',
        description:
          'When the algorithm is to start executing. Must be within current market trading hours',
      }),
    ),
  },
  {
    examples: [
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
    title: 'AdvancedInstructions',
    description:
      'Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router',
  },
)

export const AssetAttributeSchema = t.UnionEnum(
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
  {
    example: 'ptp_no_exception',
    description:
      "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
    default: undefined,
  },
)

export const AssetClassSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'us_equity',
    examples: ['us_equity'],
    title: 'AssetClass',
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
    default: undefined,
  },
)

export const ExchangeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'NYSE',
    title: 'Exchange',
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    default: undefined,
  },
)

export const AssetsSchema = t.Object(
  {
    attributes: t.Optional(t.Array(AssetAttributeSchema, { example: ['ptp_no_exception', 'ipo'] })),
    borrow_status: t.Optional(
      t.UnionEnum(['easy_to_borrow', 'hard_to_borrow'], {
        example: 'easy_to_borrow',
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        default: undefined,
      }),
    ),
    class: AssetClassSchema,
    cusip: t.Optional(
      t.Union([
        t.String({
          example: '987654321',
          description:
            'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
        }),
        t.Null(),
      ]),
    ),
    exchange: ExchangeSchema,
    fractionable: t.Boolean({ description: 'Asset is fractionable or not' }),
    id: t.String({
      format: 'uuid',
      description:
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
    }),
    maintenance_margin_requirement: t.Optional(
      t.Number({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      }),
    ),
    margin_requirement_long: t.Optional(
      t.String({
        example: '100',
        description:
          "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
      }),
    ),
    margin_requirement_short: t.Optional(
      t.String({
        example: '30',
        description:
          "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
      }),
    ),
    marginable: t.Boolean({ description: 'Asset is marginable or not' }),
    min_order_size: t.Optional(
      t.String({ description: 'Minimum order size. Field available for crypto only.' }),
    ),
    min_trade_increment: t.Optional(
      t.String({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      }),
    ),
    name: t.String({ minLength: 1, description: 'The official name of the asset' }),
    price_increment: t.Optional(
      t.String({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      }),
    ),
    shortable: t.Boolean({ description: 'Asset is shortable or not' }),
    status: t.UnionEnum(['active', 'inactive'], {
      example: 'active',
      description: 'active or inactive',
      default: undefined,
    }),
    symbol: t.String({ example: 'AAPL', description: 'The symbol of the asset' }),
    tradable: t.Boolean({ description: 'Asset is tradable on Alpaca or not' }),
  },
  {
    examples: [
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
    title: 'Assets',
    description:
      'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false.\n',
  },
)

export const CanceledOrderResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'orderId' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 200, description: 'http response code' }),
    ),
  },
  {
    examples: [{ id: 'd56ba3ea-6d04-48ce-8175-817e242ee608', status: 200 }],
    title: 'CanceledOrderResponse',
    description: 'Represents the result of a request to cancel and order',
  },
)

export const ClosePositionErrorSchema = t.Object(
  {
    available: t.Optional(
      t.String({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: t.Integer({
      maximum: 9007199254740991,
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: t.Optional(
      t.String({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: t.Optional(
      t.String({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: t.Optional(
      t.String({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: t.String({ description: 'Human-readable reason for the rejection.' }),
    symbol: t.Optional(
      t.String({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  },
  {
    additionalProperties: t.String(),
    title: 'Close Position Error',
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  },
)

export const CorporateActionCaTypeSchema = t.UnionEnum(
  ['Spinoff', 'Merger', 'Split', 'Reorg', 'Dividend'],
  {
    example: 'Dividend',
    title: 'CorporateActionCaType',
    description: 'The type of corporate action.',
    default: undefined,
  },
)

export const CorporateAnnouncementSchema = t.Object(
  {
    ca_sub_type: t.Optional(t.String()),
    ca_type: t.Optional(CorporateActionCaTypeSchema),
    cash: t.Optional(t.String()),
    corporate_action_id: t.Optional(t.String()),
    declaration_date: t.Optional(t.Date()),
    effective_date: t.Optional(t.Date()),
    ex_date: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    initiating_original_cusip: t.Optional(t.String()),
    initiating_symbol: t.Optional(t.String()),
    new_rate: t.Optional(t.String()),
    old_rate: t.Optional(t.String()),
    payable_date: t.Optional(t.Date()),
    record_date: t.Optional(t.Date()),
    target_original_cusip: t.Optional(t.String()),
    target_symbol: t.Optional(t.String()),
  },
  {
    examples: [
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
    title: 'CorporateAnnouncement',
    description: 'A corporate action announcement.',
  },
)

export const CreateLocateRequestSchema = t.Object(
  {
    all_or_none: t.Optional(
      t.Boolean({
        example: false,
        description: 'Reject the locate unless the full requested quantity is available.',
        default: false,
      }),
    ),
    limit_price: t.Optional(
      t.Union([
        t.String({
          example: '0.05',
          description:
            'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
        }),
        t.Null(),
      ]),
    ),
    qty: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 100,
      description:
        'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
    }),
    symbol: t.String({ example: 'TSLA', description: 'Stock symbol.' }),
  },
  {
    example: { all_or_none: false, limit_price: '0.05', qty: 100, symbol: 'TSLA' },
    description: 'Request to locate shares for a short sale.',
  },
)

export const PositionIntentSchema = t.UnionEnum(
  ['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'],
  {
    example: 'buy_to_open',
    title: 'PositionIntent',
    description: 'Represents the desired position strategy.',
    default: undefined,
  },
)

export const OrderSideSchema = t.UnionEnum(['buy', 'sell'], {
  example: 'buy',
  title: 'OrderSide',
  description:
    'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
  default: undefined,
})

export const MLegOrderLegSchema = t.Object(
  {
    position_intent: t.Optional(PositionIntentSchema),
    ratio_qty: t.String({
      description:
        'proportional quantity of this leg in relation to the overall multi-leg order qty',
    }),
    side: t.Optional(OrderSideSchema),
    symbol: t.String({ description: 'symbol or asset ID to identify the asset to trade' }),
  },
  {
    title: 'MLegOrderLeg',
    description: 'Represents an individual leg of a multi-leg options order.',
  },
)

export const OrderClassSchema = t.UnionEnum(['simple', 'bracket', 'oco', 'oto', 'mleg', ''], {
  example: 'bracket',
  title: 'OrderClass',
  description:
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  default: undefined,
})

export const TimeInForceSchema = t.UnionEnum(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok'], {
  example: 'day',
  title: 'TimeInForce',
  description:
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
  default: undefined,
})

export const OrderTypeSchema = t.UnionEnum(
  ['market', 'limit', 'stop', 'stop_limit', 'trailing_stop'],
  {
    example: 'market',
    title: 'OrderType',
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    default: undefined,
  },
)

export const CreateOrderRequestSchema = t.Object(
  {
    advanced_instructions: t.Optional(AdvancedInstructionsSchema),
    client_order_id: t.Optional(
      t.String({
        maxLength: 128,
        example: '5680c4bc-9ac1-4a12-a44c-df427ba53032',
        description:
          'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
      }),
    ),
    extended_hours: t.Optional(
      t.Boolean({
        example: false,
        description:
          '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
      }),
    ),
    legs: t.Optional(
      t.Array(MLegOrderLegSchema, {
        maxItems: 4,
        example: [
          {
            position_intent: 'buy_to_open',
            ratio_qty: '3',
            side: 'buy',
            symbol: 'AAPL241213C00250000',
          },
        ],
        description: 'list of order legs (<= 4)',
      }),
    ),
    limit_price: t.Optional(
      t.String({
        example: '150',
        description:
          'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
      }),
    ),
    notional: t.Optional(
      t.String({
        example: '500',
        description:
          'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
      }),
    ),
    order_class: t.Optional(OrderClassSchema),
    position_intent: t.Optional(PositionIntentSchema),
    qty: t.Optional(
      t.String({
        example: '2',
        description:
          'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
      }),
    ),
    side: t.Optional(OrderSideSchema),
    stop_loss: t.Optional(
      t.Object(
        {
          limit_price: t.Optional(t.String({ example: '3.14' })),
          stop_price: t.Optional(t.String({ example: '3.14' })),
        },
        { description: 'Takes in string/number values for stop_price and limit_price' },
      ),
    ),
    stop_price: t.Optional(
      t.String({ example: '140', description: 'required if type is `stop` or `stop_limit`' }),
    ),
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description:
          'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
      }),
    ),
    take_profit: t.Optional(
      t.Object(
        { limit_price: t.Optional(t.String({ example: '3.14' })) },
        { description: 'Takes in a string/number value for limit_price' },
      ),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: t.Optional(
      t.String({
        example: '1.5',
        description: 'this or `trail_price` is required if type is `trailing_stop`',
      }),
    ),
    trail_price: t.Optional(
      t.String({
        example: '1.00',
        description: 'this or `trail_percent` is required if type is `trailing_stop`',
      }),
    ),
    type: OrderTypeSchema,
  },
  { title: 'CreateOrderRequest', description: 'Represents a request to create an order.' },
)

export const CreateWatchlistRequestSchema = t.Object(
  {
    name: t.String({ example: 'Tech Stocks', description: 'The watchlist name.' }),
    symbols: t.Optional(
      t.Array(t.String(), {
        example: ['AAPL', 'TSLA', 'AAPL250620C00100000'],
        description:
          'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      }),
    ),
  },
  {
    title: 'PostWatchlistRequest',
    description: 'Request format used for creating a new watchlist with a set of assets and name.',
  },
)

export const CryptoChainSchema = t.UnionEnum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'], {
  example: 'ETH',
  description: 'Chain identifier for multi-chain crypto assets.',
  default: undefined,
})

export const TravelRuleManualEntrySchema = t.Object(
  {
    vasp_name: t.String({ example: 'Alpaca', description: 'The name of the receiving exchange.' }),
    vasp_website: t.String({
      format: 'uri',
      example: 'https://alpaca.markets',
      description: "The receiving exchange's website.",
    }),
  },
  {
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  },
)

export const TravelRuleInfoSchema = t.Object(
  {
    beneficiary_country_of_residence: t.Optional(
      t.String({
        example: 'US',
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
      }),
    ),
    beneficiary_entity_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'Alpaca Crypto LLC',
        description: "The beneficiary's legal entity name (required for legal entities)",
      }),
    ),
    beneficiary_family_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'Doe',
        description: "The beneficiary's last name (required for natural persons)",
      }),
    ),
    beneficiary_geographic_address_building_number: t.Optional(
      t.String({
        example: '1',
        description: "Building number in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_country: t.Optional(
      t.String({
        example: 'US',
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_post_code: t.Optional(
      t.String({
        example: '10001',
        description: "Postal code in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_street_name: t.Optional(
      t.String({
        example: 'Main Street',
        description: "Street name in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_town_name: t.Optional(
      t.String({
        example: 'New York',
        description: "Town or city in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_given_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'John',
        description: "The beneficiary's first name (required for natural persons)",
      }),
    ),
    beneficiary_is_self_hosted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
      }),
    ),
    beneficiary_manual_entry: t.Optional(TravelRuleManualEntrySchema),
    beneficiary_vasp_id: t.Optional(
      t.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        example: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
      }),
    ),
  },
  {
    title: 'TravelRuleInfo',
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  },
)

export const CreateWhitelistedAddressRequestSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
        description: 'The address to be whitelisted',
      }),
    ),
    asset: t.Optional(
      t.String({
        example: 'USDT',
        description: 'Symbol of underlying asset for the whitelisted address',
      }),
    ),
    chain: t.Optional(CryptoChainSchema),
    travel_rule_info: t.Optional(TravelRuleInfoSchema),
  },
  {
    title: 'CreateWhitelistedAddressRequest',
    description: 'Request format used for whitelisting a crypto address for transfers.',
  },
)

export const TransferDirectionSchema = t.UnionEnum(['INCOMING', 'OUTGOING'], {
  example: 'INCOMING',
  default: undefined,
})

export const CryptoTransferStatusSchema = t.UnionEnum(['PROCESSING', 'FAILED', 'COMPLETE'], {
  example: 'PROCESSING',
  default: undefined,
})

export const CryptoTransferSchema = t.Object(
  {
    amount: t.Optional(
      t.String({ description: 'Amount of transfer denominated in the underlying crypto asset' }),
    ),
    asset: t.Optional(
      t.String({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
    ),
    chain: t.Optional(t.String({ description: 'Underlying network for given transfer' })),
    created_at: t.Optional(t.Date({ description: 'Timestamp when transfer was created' })),
    direction: t.Optional(TransferDirectionSchema),
    fees: t.Optional(t.String()),
    from_address: t.Optional(t.String({ description: 'Originating address of the transfer' })),
    id: t.Optional(t.String({ format: 'uuid', description: 'The crypto transfer ID' })),
    network_fee: t.Optional(t.String()),
    status: t.Optional(CryptoTransferStatusSchema),
    to_address: t.Optional(t.String({ description: 'Destination address of the transfer' })),
    tx_hash: t.Optional(t.String({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' })),
    usd_value: t.Optional(t.String({ description: 'Equivalent USD value at time of transfer' })),
  },
  {
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  },
)

export const CryptoWalletSchema = t.Object({
  address: t.Optional(t.String()),
  chain: t.Optional(t.String()),
  created_at: t.Optional(t.Date({ description: 'Timestamp (RFC3339) of account creation.' })),
})

export const ErrorSchema = t.Object(
  {
    code: t.Number({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
    message: t.String({ description: 'Human-readable reason for the rejection.' }),
  },
  { title: 'Error' },
)

export const ErrorResponseSchema = t.Object(
  { message: t.Optional(t.String({ example: 'Internal Server Error' })) },
  { description: 'API error response.' },
)

export const ExchangeForPositionSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'NYSE',
    title: 'Exchange',
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
    default: undefined,
  },
)

export const LocateQuoteErrorSchema = t.Object(
  {
    code: t.UnionEnum(
      [
        'symbol_not_found',
        'easy_to_borrow',
        'threshold_security',
        'corporate_action',
        'quote_unavailable',
      ],
      { example: 'symbol_not_found', description: 'Error code.', default: undefined },
    ),
    message: t.String({ example: 'symbol not found', description: 'Error message.' }),
    symbol: t.String({
      example: 'FB',
      description: 'Requested stock symbol that could not be quoted.',
    }),
  },
  {
    example: { code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' },
    description: 'Error returned for a symbol that could not be quoted.',
  },
)

export const LocateQuoteSchema = t.Object(
  {
    available_qty: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1000,
      description: 'Available locate quantity.',
    }),
    price: t.Optional(
      t.String({
        example: '0.0123',
        description: 'Locate fee per share. Omitted when no quantity is available.',
      }),
    ),
    quoted_at: t.Date({
      example: '2026-01-02T15:04:05Z',
      description: 'Time when the quote was issued.',
    }),
    symbol: t.String({ example: 'TSLA', description: 'Stock symbol.' }),
  },
  {
    example: {
      available_qty: 1000,
      price: '0.0123',
      quoted_at: '2026-01-02T15:04:05Z',
      symbol: 'TSLA',
    },
    description: 'Current locate pricing and availability for a symbol.',
  },
)

export const ListLocateQuotesResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(LocateQuoteErrorSchema, { description: 'Symbols that could not be quoted.' }),
    ),
    quotes: t.Array(LocateQuoteSchema, {
      description: 'Locate quotes returned for requested symbols.',
    }),
  },
  {
    example: {
      errors: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
      quotes: [
        { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
      ],
    },
    description: 'Response to a successful request for locate quotes.',
  },
)

export const LocateStatusSchema = t.UnionEnum(['active', 'expired', 'rejected'], {
  example: 'active',
  description: 'Locate status.',
  default: undefined,
})

export const LocateSchema = t.Object(
  {
    all_or_none: t.Boolean({
      example: false,
      description: 'Whether the request required the full quantity.',
    }),
    created_at: t.Date({
      example: '2026-01-02T15:04:05Z',
      description: 'Time when the locate was created.',
    }),
    expires_at: t.Optional(
      t.Union([
        t.Date({
          example: '2026-01-03T01:00:00Z',
          description: 'Time when the active locate expires. Omitted when rejected.',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Locate ID.',
    }),
    limit_price: t.Optional(
      t.Union([
        t.String({
          example: '0.05',
          description: 'Maximum acceptable fee per share from the request.',
        }),
        t.Null(),
      ]),
    ),
    located_price: t.Optional(
      t.Union([
        t.String({
          example: '0.05',
          description: 'Locate fee per share in USD. Omitted when rejected.',
        }),
        t.Null(),
      ]),
    ),
    located_qty: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: 'Number of shares located. Omitted when rejected.',
        }),
        t.Null(),
      ]),
    ),
    rejection_reason: t.Optional(
      t.Union([
        t.String({
          example: 'inventory_unavailable',
          description: 'Machine-readable rejection reason.',
        }),
        t.Null(),
      ]),
    ),
    requested_qty: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100,
      description: 'Number of shares requested.',
    }),
    status: LocateStatusSchema,
    symbol: t.String({ example: 'TSLA', description: 'Stock symbol.' }),
    total_fee: t.Optional(
      t.Union([
        t.String({
          example: '5.00',
          description: 'Total locate fee in USD. Omitted when rejected.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'A locate request and its current lifecycle status.',
  },
)

export const ListLocatesResponseSchema = t.Object(
  {
    locates: t.Array(LocateSchema, { description: 'Locates matching the filter criteria.' }),
    next_page_token: t.Union([
      t.String({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    description: 'Response to a successful request for a list of locates.',
  },
)

export const LocateErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'invalid_symbols',
          description:
            'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
          default: undefined,
        },
      ),
    ),
    message: t.String({
      example: 'symbols must contain at most 100 unique symbols',
      description: 'Error message.',
    }),
  },
  {
    description:
      'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
  },
)

export const NextPageTokenSchema = t.Union([
  t.String({
    example: 'MTAwMA==',
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  }),
  t.Null(),
])

export const NonTradeActivitiesSchema = t.Object(
  {
    activity_sub_type: t.Optional(ActivitySubTypeSchema),
    activity_type: t.Optional(ActivityTypeSchema),
    created_at: t.Optional(
      t.Date({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    currency: t.Optional(
      t.String({
        example: 'USD',
        description:
          'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
      }),
    ),
    cusip: t.Optional(
      t.String({
        description:
          'The CUSIP of the security involved with the activity. Not present for all activity types.',
      }),
    ),
    date: t.Optional(
      t.Date({
        description:
          'The date on which the activity occurred or on which the transaction associated with the activity settled.',
      }),
    ),
    group_id: t.Optional(
      t.String({ description: 'ID used to link activities who share a sibling relationship.' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      }),
    ),
    net_amount: t.Optional(
      t.String({
        description: 'The net amount of money (positive or negative) associated with the activity.',
      }),
    ),
    per_share_amount: t.Optional(
      t.String({
        description:
          'For dividend activities, the average amount paid per share. Not present for other activity types.',
      }),
    ),
    qty: t.Optional(
      t.String({
        description:
          'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['executed', 'correct', 'canceled'], {
        description: 'The activity status.',
        default: undefined,
      }),
    ),
    symbol: t.Optional(
      t.String({
        description:
          'The symbol of the security involved with the activity. Not present for all activity types.',
      }),
    ),
  },
  {
    examples: [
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
    title: 'AccountNonTradeActivities',
  },
)

export const OptionDeliverableSchema = t.Object({
  allocation_percentage: t.String({
    example: '100',
    description:
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
  }),
  amount: t.String({
    example: '100',
    description:
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
  }),
  asset_id: t.Optional(
    t.String({
      format: 'uuid',
      example: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
    }),
  ),
  delayed_settlement: t.Boolean({
    example: false,
    description:
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
  }),
  settlement_method: t.UnionEnum(['BTOB', 'CADF', 'CAFX', 'CCC'], {
    example: 'CCC',
    description:
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    default: undefined,
  }),
  settlement_type: t.UnionEnum(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5'], {
    example: 'T+2',
    description:
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    default: undefined,
  }),
  symbol: t.String({
    example: 'AAPL',
    description:
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
  }),
  type: t.UnionEnum(['cash', 'equity'], {
    example: 'equity',
    description:
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    default: undefined,
  }),
})

export const OptionContractStyleSchema = t.UnionEnum(['american', 'european'], {
  example: 'american',
  description: 'The style of the option contract.',
  default: undefined,
})

export const OptionContractTypeSchema = t.UnionEnum(['call', 'put'], {
  example: 'call',
  description: 'The type of the option contract.',
  default: undefined,
})

export const OptionContractSchema = t.Object({
  close_price: t.Optional(
    t.String({ example: '148.38', description: 'The close price of the option contract.' }),
  ),
  close_price_date: t.Optional(
    t.Date({ example: '2023-12-11', description: 'The date of the close price data.' }),
  ),
  deliverables: t.Optional(
    t.Array(OptionDeliverableSchema, {
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    }),
  ),
  expiration_date: t.Date({
    example: '2025-06-20',
    description: 'The expiration date of the option contract.',
  }),
  id: t.String({
    format: 'uuid',
    example: '98359ef7-5124-49f3-85ea-5cf02df6defa',
    description: 'The unique identifier of the option contract.',
  }),
  multiplier: t.String({
    example: '100',
    description:
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
  }),
  name: t.String({
    example: 'AAPL Jun 20 2025 100 Call',
    description: 'The name of the option contract.',
  }),
  open_interest: t.Optional(
    t.String({ example: '237', description: 'The open interest of the option contract.' }),
  ),
  open_interest_date: t.Optional(
    t.Date({ example: '2023-12-11', description: 'The date of the open interest data.' }),
  ),
  ppind: t.Boolean({
    example: true,
    description:
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
  }),
  root_symbol: t.Optional(
    t.String({ example: 'AAPL', description: 'The root symbol of the option contract.' }),
  ),
  size: t.String({
    example: '100',
    description:
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
  }),
  status: t.UnionEnum(['active', 'inactive'], {
    example: 'active',
    description: 'The status of the option contract.',
    default: undefined,
  }),
  strike_price: t.String({
    example: '100',
    description: 'The strike price of the option contract.',
  }),
  style: OptionContractStyleSchema,
  symbol: t.String({
    example: 'AAPL250620C00100000',
    description: 'The symbol representing the option contract.',
  }),
  tradable: t.Boolean({
    example: true,
    description: 'Indicates whether the option contract is tradable.',
  }),
  type: OptionContractTypeSchema,
  underlying_asset_id: t.String({
    format: 'uuid',
    example: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    description: 'The unique identifier of the underlying asset.',
  }),
  underlying_symbol: t.String({
    example: 'AAPL',
    description: 'The underlying symbol of the option contract.',
  }),
})

export const OptionContractsResponseSchema = t.Object(
  {
    next_page_token: t.Optional(NextPageTokenSchema),
    option_contracts: t.Array(OptionContractSchema, {
      example: [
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
    }),
  },
  { title: 'OptionContractsResponse', description: 'Paginated list of option contracts.' },
)

export const OrderGroupRoleSchema = t.UnionEnum(['entry', 'take_profit', 'stop_loss'], {
  example: 'take_profit',
  title: 'OrderGroupRole',
  description:
    'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
  default: undefined,
})

export const OrderStatusSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'new',
    title: 'OrderStatus',
    description:
      "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
    default: undefined,
  },
)

export const OrderLegSchema = t.Object(
  {
    asset_class: t.Optional(AssetClassSchema),
    asset_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Asset ID (For options this represents the option contract ID)',
      }),
    ),
    canceled_at: t.Optional(t.Union([t.Date(), t.Null()])),
    client_order_id: t.Optional(
      t.String({ maxLength: 128, description: 'Client unique order ID' }),
    ),
    created_at: t.Optional(t.Date()),
    expired_at: t.Optional(t.Union([t.Date(), t.Null()])),
    extended_hours: t.Optional(
      t.Boolean({ description: 'If true, eligible for execution outside regular trading hours.' }),
    ),
    failed_at: t.Optional(t.Union([t.Date(), t.Null()])),
    filled_at: t.Optional(t.Union([t.Date(), t.Null()])),
    filled_avg_price: t.Optional(
      t.Union([t.String({ description: 'Filled average price' }), t.Null()]),
    ),
    filled_qty: t.Optional(t.String({ minLength: 1, description: 'Filled quantity' })),
    group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      }),
    ),
    group_role: t.Optional(OrderGroupRoleSchema),
    hwm: t.Optional(
      t.Union([
        t.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Order ID' })),
    legs: t.Optional(
      t.Union([
        t.Array(t.Object({}), {
          maxItems: 0,
          example: null,
          description:
            'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
        }),
        t.Null(),
      ]),
    ),
    limit_price: t.Optional(t.Union([t.String({ description: 'Limit price' }), t.Null()])),
    notional: t.Union([
      t.String({
        minLength: 1,
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
      t.Null(),
    ]),
    order_class: t.Optional(OrderClassSchema),
    order_type: t.Optional(
      t.String({ description: 'Deprecated in favour of the field "type".', deprecated: true }),
    ),
    position_intent: t.Optional(PositionIntentSchema),
    qty: t.Union([
      t.String({
        minLength: 1,
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
      }),
      t.Null(),
    ]),
    replaced_at: t.Optional(t.Union([t.Date(), t.Null()])),
    replaced_by: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The order ID that this order was replaced by' }),
        t.Null(),
      ]),
    ),
    replaces: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The order ID that this order replaces' }),
        t.Null(),
      ]),
    ),
    side: OrderSideSchema,
    status: t.Optional(OrderStatusSchema),
    stop_price: t.Optional(t.Union([t.String({ description: 'Stop price' }), t.Null()])),
    submitted_at: t.Optional(t.Date()),
    symbol: t.String({ minLength: 1, description: 'Asset symbol' }),
    time_in_force: TimeInForceSchema,
    trail_percent: t.Optional(
      t.Union([
        t.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
        }),
        t.Null(),
      ]),
    ),
    trail_price: t.Optional(
      t.Union([
        t.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
        }),
        t.Null(),
      ]),
    ),
    type: OrderTypeSchema,
    updated_at: t.Optional(t.Date()),
  },
  {
    title: 'Order',
    description:
      'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
  },
)

export const OrderSchema = t.Object(
  {
    asset_class: t.Optional(AssetClassSchema),
    asset_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Asset ID (For options this represents the option contract ID)',
      }),
    ),
    canceled_at: t.Optional(t.Union([t.Date(), t.Null()])),
    client_order_id: t.Optional(
      t.String({ maxLength: 128, description: 'Client unique order ID' }),
    ),
    created_at: t.Optional(t.Date()),
    expired_at: t.Optional(t.Union([t.Date(), t.Null()])),
    expires_at: t.Optional(t.Date()),
    extended_hours: t.Optional(
      t.Boolean({ description: 'If true, eligible for execution outside regular trading hours.' }),
    ),
    failed_at: t.Optional(t.Union([t.Date(), t.Null()])),
    filled_at: t.Optional(t.Union([t.Date(), t.Null()])),
    filled_avg_price: t.Optional(
      t.Union([t.String({ description: 'Filled average price' }), t.Null()]),
    ),
    filled_qty: t.Optional(t.String({ minLength: 1, description: 'Filled quantity' })),
    group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      }),
    ),
    group_role: t.Optional(OrderGroupRoleSchema),
    hwm: t.Optional(
      t.Union([
        t.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Order ID' })),
    legs: t.Optional(
      t.Union([
        t.Array(OrderLegSchema, {
          example: null,
          description:
            'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
        }),
        t.Null(),
      ]),
    ),
    limit_price: t.Optional(t.Union([t.String({ description: 'Limit price' }), t.Null()])),
    notional: t.Union([
      t.String({
        minLength: 1,
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
      t.Null(),
    ]),
    order_class: t.Optional(OrderClassSchema),
    order_type: t.Optional(
      t.String({ description: 'Deprecated in favour of the field "type".', deprecated: true }),
    ),
    position_intent: t.Optional(PositionIntentSchema),
    qty: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
        }),
        t.Null(),
      ]),
    ),
    ratio_qty: t.Optional(
      t.Union([
        t.String({
          description:
            'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
        }),
        t.Null(),
      ]),
    ),
    replaced_at: t.Optional(t.Union([t.Date(), t.Null()])),
    replaced_by: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The order ID that this order was replaced by' }),
        t.Null(),
      ]),
    ),
    replaces: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The order ID that this order replaces' }),
        t.Null(),
      ]),
    ),
    side: t.Optional(OrderSideSchema),
    status: t.Optional(OrderStatusSchema),
    stop_price: t.Optional(t.Union([t.String({ description: 'Stop price' }), t.Null()])),
    submitted_at: t.Optional(t.Date()),
    symbol: t.Optional(
      t.String({
        minLength: 1,
        description: 'Asset symbol, required for all order classes except for `mleg`',
      }),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: t.Optional(
      t.Union([
        t.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
        }),
        t.Null(),
      ]),
    ),
    trail_price: t.Optional(
      t.Union([
        t.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
        }),
        t.Null(),
      ]),
    ),
    type: OrderTypeSchema,
    updated_at: t.Optional(t.Date()),
  },
  {
    title: 'Order',
    description:
      'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
  },
)

export const PatchOrderRequestSchema = t.Object(
  {
    advanced_instructions: t.Optional(AdvancedInstructionsSchema),
    client_order_id: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
      }),
    ),
    limit_price: t.Optional(
      t.String({
        example: '3.14',
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
      }),
    ),
    notional: t.Optional(
      t.String({
        example: '750',
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
      }),
    ),
    qty: t.Optional(
      t.String({
        example: '4',
        description:
          'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
      }),
    ),
    stop_price: t.Optional(
      t.String({
        example: '3.14',
        description: 'required if original order type is limit or stop_limit',
      }),
    ),
    time_in_force: t.Optional(TimeInForceSchema),
    trail: t.Optional(
      t.String({
        example: '3.14',
        description:
          'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
      }),
    ),
  },
  {
    title: 'PatchOrderRequest',
    description:
      'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  },
)

export const PortfolioHistoryTimeframeSchema = t.UnionEnum(['1D', '1H', '15Min', '5Min', '1Min'], {
  example: '15Min',
  description: 'An interval, duration, or window of time.',
  default: undefined,
})

export const PortfolioHistorySchema = t.Object(
  {
    base_value: t.Union([
      t.Number({ description: 'Basis in dollar of the profit loss calculation.' }),
      t.Null(),
    ]),
    base_value_asof: t.Optional(
      t.Date({
        example: '2023-10-20',
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
      }),
    ),
    cashflow: t.Optional(
      t.Record(t.String(), t.Array(t.Number()), {
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      }),
    ),
    equity: t.Array(t.Union([t.Number(), t.Null()]), {
      description:
        'Equity value of the account in dollar amount as of the end of each time window.',
    }),
    profit_loss: t.Array(t.Union([t.Number(), t.Null()]), {
      description: 'Profit/loss in dollar from the base value.',
    }),
    profit_loss_pct: t.Array(t.Union([t.Number(), t.Null()]), {
      example: [0.001, 0.002],
      description: 'Profit/loss in percentage from the base value.',
    }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    }),
  },
  {
    example: {
      base_value: 2774.16,
      base_value_asof: '2023-10-18',
      equity: [2773.79, 2769.04, 2768.65],
      profit_loss: [-0.37, -5.12, -5.51],
      profit_loss_pct: [-0.0001, -0.0018, -0.002],
      timeframe: '15Min',
      timestamp: [1697722200, 1697723100, 1697724000],
    },
    title: 'PortfolioHistory',
    description: 'Timeseries data for equity and profit loss information of the account.',
  },
)

export const PortfolioHistoryErrorSchema = t.Object(
  {
    code: t.Integer({ maximum: 9007199254740991, example: 40010001 }),
    message: t.String({ example: 'query: "timeframe": invalid value: "2Min"' }),
  },
  {
    title: 'Portfolio History Error',
    description: 'Error returned by the portfolio history endpoint.',
  },
)

export const USDPositionValuesSchema = t.Object(
  {
    avg_entry_price: t.String({
      example: '71.43',
      description: 'Average entry price of the position in USD',
    }),
    change_today: t.Optional(
      t.String({
        example: '0.67',
        description: 'Percent change from last day price (by a factor of 1)',
      }),
    ),
    cost_basis: t.String({ example: '333.33', description: 'Total cost basis in USD' }),
    current_price: t.Optional(
      t.String({ example: '80.0', description: 'Current asset price per share in USD' }),
    ),
    lastday_price: t.Optional(
      t.String({
        example: '79.33',
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
      }),
    ),
    market_value: t.Optional(
      t.String({ example: '400.00', description: 'Total market value of the position in USD' }),
    ),
    unrealized_intraday_pl: t.Optional(
      t.String({ example: '6.67', description: 'Unrealized profit/loss in USD for the day' }),
    ),
    unrealized_intraday_plpc: t.Optional(
      t.String({
        example: '0.0084',
        description: 'Unrealized intraday profit/loss percent (by a factor of 1)',
      }),
    ),
    unrealized_pl: t.Optional(
      t.String({ example: '66.67', description: 'Unrealized profit/loss in USD' }),
    ),
    unrealized_plpc: t.Optional(
      t.String({
        example: '0.2',
        description: 'Unrealized profit/loss percent (by a factor of 1)',
      }),
    ),
  },
  {
    title: 'USDPositionValues',
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  },
)

export const PositionSchema = t.Object(
  {
    asset_class: AssetClassSchema,
    asset_id: t.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    asset_marginable: t.Boolean(),
    avg_entry_price: t.String({ minLength: 1, description: 'Average entry price of the position' }),
    avg_entry_swap_rate: t.Optional(
      t.String({
        description: 'The weighted-average exchange rate at the time the position was entered.',
      }),
    ),
    change_today: t.String({
      minLength: 1,
      description: 'Percent change from last day price (by a factor of 1)',
    }),
    cost_basis: t.String({ minLength: 1, description: 'Total cost basis in dollar' }),
    current_price: t.String({ minLength: 1, description: 'Current asset price per share' }),
    exchange: ExchangeForPositionSchema,
    lastday_price: t.String({
      minLength: 1,
      description:
        "Last day's asset price per share based on the closing value of the last trading day",
    }),
    market_value: t.String({ minLength: 1, description: 'Total dollar amount of the position' }),
    prev_swap_rate: t.Optional(
      t.String({
        description: "The exchange rate as of the previous close (i.e. yesterday's rate)",
      }),
    ),
    qty: t.String({ minLength: 1, description: 'The number of shares' }),
    qty_available: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Total number of shares available minus open orders / locked for options covered call',
      }),
    ),
    side: t.UnionEnum(['long', 'short'], { description: 'long', default: undefined }),
    swap_rate: t.Optional(
      t.String({
        description:
          'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
      }),
    ),
    symbol: t.String({ example: 'AAPL', description: 'Symbol name of the asset' }),
    unrealized_intraday_pl: t.String({
      minLength: 1,
      description: 'Unrealized profit/loss in dollars for the day',
    }),
    unrealized_intraday_plpc: t.String({
      minLength: 1,
      description: 'Unrealized profit/loss percent (by a factor of 1)',
    }),
    unrealized_pl: t.String({ minLength: 1, description: 'Unrealized profit/loss in dollars' }),
    unrealized_plpc: t.String({
      minLength: 1,
      description: 'Unrealized profit/loss percent (by a factor of 1)',
    }),
    usd: t.Optional(USDPositionValuesSchema),
  },
  {
    examples: [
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
    title: 'Position',
    description:
      "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API.",
  },
)

export const PositionClosedResponseSchema = t.Object(
  {
    body: t.Optional(
      t.Union([OrderSchema, ClosePositionErrorSchema], {
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      }),
    ),
    status: t.Integer({
      maximum: 9007199254740991,
      description: 'HTTP status code for the attempt to close this position',
    }),
    symbol: t.String({ description: 'Symbol name of the asset' }),
  },
  {
    examples: [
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
    title: 'PositionClosedResponse',
    description:
      'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  },
)

export const VASPSchema = t.Object(
  {
    address: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(
      t.String({ example: 'US', description: 'ISO 3166-1 alpha-2 country code for the VASP.' }),
    ),
    did: t.Optional(
      t.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        example: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
      }),
    ),
    emailDomain: t.Optional(t.String()),
    id: t.String({
      example: 'vasp-1',
      description: 'Opaque identifier for the VASP directory record.',
    }),
    name: t.String(),
    postalCode: t.Optional(t.String()),
    state: t.Optional(t.String()),
    website: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'Virtual Asset Service Provider returned by the directory search.' },
)

export const SearchVASPsResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Total count of matching records.',
      }),
    ),
    vasps: t.Array(VASPSchema, { example: [{ id: 'vasp-1', name: 'Example Exchange' }] }),
  },
  { description: 'Paginated VASP directory search results.' },
)

export const TokenizationIssuerSchema = t.UnionEnum(
  ['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks'],
  {
    example: 'xstocks',
    title: 'TokenizationIssuer',
    description: "The tokenized asset's issuer",
    default: undefined,
  },
)

export const TokenizationNetworkSchema = t.UnionEnum(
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
)

export const TokenizationMintRequestSchema = t.Object(
  {
    client_request_id: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      }),
    ),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: t.String({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
    wallet_address: t.String({ description: 'The wallet address to receive the tokenized asset' }),
  },
  { title: 'TokenizationMintRequest' },
)

export const TokenizationRequestStatusSchema = t.UnionEnum(['pending', 'rejected', 'completed'], {
  example: 'completed',
  title: 'TokenizationRequestStatus',
  description: 'Status of the tokenization request',
  default: undefined,
})

export const TokenizationMintResponseSchema = t.Object(
  {
    client_request_id: t.Optional(
      t.String({
        description:
          'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      }),
    ),
    created_at: t.Date(),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: t.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: t.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: t.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
  },
  { title: 'TokenizationMintResponse' },
)

export const TokenizationTransferStatusSchema = t.UnionEnum(['pending', 'completed', 'rejected'], {
  example: 'completed',
  title: 'TokenizationTransferStatus',
  description:
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  default: undefined,
})

export const TokenizationRequestTypeSchema = t.UnionEnum(['mint', 'redeem'], {
  example: 'mint',
  title: 'TokenizationRequestType',
  description: 'Tokenization request type',
  default: undefined,
})

export const TokenizationRequestSchema = t.Object(
  {
    account: t.Optional(
      t.String({
        example: '06b9d76e-1733-460c-844e-48d1ae0f10c3',
        description:
          '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
        deprecated: true,
      }),
    ),
    client_account_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '06b9d76e-1733-460c-844e-48d1ae0f10c3',
        description:
          'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_external_account_id: t.Optional(
      t.String({
        example: 'AP-EXT-001',
        description:
          'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_request_id: t.Optional(
      t.String({
        example: 'ap-mint-2026-01-05-001',
        description:
          'Authorized Participant-supplied label associated with this tokenization request',
      }),
    ),
    created_at: t.Date({ example: '2026-01-02T15:04:05Z' }),
    fees: t.Optional(
      t.Union([
        t.String({ example: null, description: 'Fees charged for this tokenization request' }),
        t.Null(),
      ]),
    ),
    issuer: TokenizationIssuerSchema,
    issuer_account: t.Optional(
      t.String({
        example: 'AP-EXT-001',
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
        deprecated: true,
      }),
    ),
    issuer_request_id: t.Optional(
      t.Union([
        t.String({
          example: null,
          description: 'Unique identifier of the tokenization request set by the issuer',
        }),
        t.Null(),
      ]),
    ),
    network: TokenizationNetworkSchema,
    qty: t.String({
      example: '10',
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: t.String({ example: 'AAPLx', description: 'The tokenized asset symbol' }),
    tokenization_request_id: t.String({
      example: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    transfer_status: t.Optional(TokenizationTransferStatusSchema),
    tx_hash: t.Optional(
      t.Union([
        t.String({
          example: null,
          description: 'Transaction hash of the completed request on the blockchain',
        }),
        t.Null(),
      ]),
    ),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: t.String({ example: 'AAPL', description: 'The underlying asset symbol' }),
    updated_at: t.Optional(t.Union([t.Date({ example: null }), t.Null()])),
    wallet_address: t.String({
      example: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
      description: 'The wallet address associated with this tokenization request',
    }),
  },
  { title: 'TokenizationRequest' },
)

export const TradingActivitiesSchema = t.Object(
  {
    activity_type: t.Optional(ActivityTypeSchema),
    cum_qty: t.Optional(
      t.String({ description: 'The cumulative quantity of shares involved in the execution.' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      }),
    ),
    leaves_qty: t.Optional(
      t.String({
        description:
          'For partially_filled orders, the quantity of shares that are left to be filled.\n',
      }),
    ),
    order_id: t.Optional(
      t.String({ format: 'uuid', description: 'The id for the order that filled.' }),
    ),
    order_status: t.Optional(OrderStatusSchema),
    price: t.Optional(
      t.String({ description: 'The per-share price that the trade was executed at.' }),
    ),
    qty: t.Optional(
      t.String({ description: 'The number of shares involved in the trade execution.' }),
    ),
    side: t.Optional(
      t.UnionEnum(['buy', 'sell', 'sell_short'], {
        description: 'Side of the fill. Includes `sell_short` when the fill short-sells.',
        default: undefined,
      }),
    ),
    symbol: t.Optional(
      t.String({ example: 'AAPL', description: 'The symbol of the security being traded.' }),
    ),
    transaction_time: t.Optional(
      t.Date({ description: 'The time at which the execution occurred.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['fill', 'partial_fill'], {
        example: 'fill',
        description: 'fill or partial_fill',
        default: undefined,
      }),
    ),
  },
  {
    examples: [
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
    title: 'AccountTradingActivities',
  },
)

export const TravelRuleValidationErrorCodeSchema = t.UnionEnum(
  [
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ],
  {
    example: 'BENEFICIARY_NAME_REQUIRED',
    description: 'Machine-readable code identifying the travel rule validation failure.',
    default: undefined,
  },
)

export const TravelRuleFieldOptionSchema = t.Object(
  { description: t.String(), value: t.String() },
  { description: 'Allowed value for a travel rule field that accepts a fixed set of choices.' },
)

export const TravelRuleRequiredFieldSchema = t.Object(
  {
    description: t.String(),
    field: t.String(),
    options: t.Optional(
      t.Union([
        t.Array(TravelRuleFieldOptionSchema, {
          description:
            "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        }),
        t.Null(),
      ]),
    ),
    value_type: t.UnionEnum(['string', 'bool'], { default: undefined }),
  },
  { description: 'Request field required to complete a travel rule action.' },
)

export const TravelRuleNextActionSchema = t.Object(
  {
    description: t.String(),
    name: t.String(),
    required_fields: t.Optional(t.Array(TravelRuleRequiredFieldSchema)),
    type: t.UnionEnum(['REQUIRED', 'ONE_OF'], { default: undefined }),
  },
  { description: 'Action the client must take to satisfy travel rule requirements.' },
)

export const TravelRuleValidationErrorSchema = t.Object(
  {
    error_code: TravelRuleValidationErrorCodeSchema,
    message: t.String({
      example: "Please provide the beneficiary's name. Select one of the following options.",
    }),
    next_actions: t.Array(TravelRuleNextActionSchema, {
      example: [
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
      description: 'A list of actions to be taken to fulfill information requirements.',
    }),
  },
  { description: 'Travel rule validation failure and the actions required to correct it.' },
)

export const WalletErrorSchema = t.Object(
  { message: t.String({ example: 'travel_rule_info is missing' }) },
  { additionalProperties: false, description: 'A wallet error response.' },
)

export const TravelRuleErrorResponseSchema = t.Union(
  [TravelRuleValidationErrorSchema, WalletErrorSchema],
  { description: 'A wallet or travel rule validation error.' },
)

export const UpdateWatchlistRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  title: 'PutWatchlistRequest',
  description:
    'Request format used for updating an existing watchlist with a set of assets and/or a name.',
})

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = t.Object(
  { travel_rule_info: TravelRuleInfoSchema },
  { description: 'Travel rule information to associate with a whitelisted address.' },
)

export const WalletFeeEstimateResponseSchema = t.Object(
  {
    fee: t.Optional(t.String({ example: '0.0505' })),
    network_fee: t.Optional(t.String({ example: '0.0825' })),
  },
  {
    description:
      'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
  },
)

export const WatchlistSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'account ID' }),
    assets: t.Optional(
      t.Array(AssetsSchema, {
        description: 'the content of this watchlist, in the order as registered by the client',
      }),
    ),
    created_at: t.Date(),
    id: t.String({ format: 'uuid', description: 'watchlist id' }),
    name: t.String({
      minLength: 1,
      description: 'user-defined watchlist name (up to 64 characters)',
    }),
    updated_at: t.Date(),
  },
  {
    examples: [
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
    title: 'Watchlist',
    description:
      'The watchlist API provides CRUD operation for the account\'s watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  },
)

export const WatchlistWithoutAssetSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'account ID' }),
    created_at: t.Date(),
    id: t.String({ format: 'uuid', description: 'watchlist id' }),
    name: t.String({
      minLength: 1,
      description: 'user-defined watchlist name (up to 64 characters)',
    }),
    updated_at: t.Date(),
  },
  {
    examples: [
      {
        account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
        created_at: '2022-01-31T21:49:05.14628Z',
        id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
        name: 'Primary Watchlist',
        updated_at: '2022-01-31T21:49:05.14628Z',
      },
    ],
    title: 'Watchlist',
    description:
      "The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name.\n",
  },
)

export const WhitelistedAddressSchema = t.Object({
  address: t.Optional(t.String({ description: 'The whitelisted address' })),
  asset: t.Optional(
    t.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
  ),
  chain: t.Optional(t.String({ description: 'Underlying network this address represents' })),
  created_at: t.Optional(t.Date({ description: 'Timestamp (RFC3339) of account creation.' })),
  id: t.Optional(t.String({ description: 'Unique ID for whitelisted address' })),
  status: t.Optional(
    t.UnionEnum(['APPROVED', 'PENDING'], {
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      default: undefined,
    }),
  ),
  travel_rule_info: t.Optional(TravelRuleInfoSchema),
})

export const BicSchema = t.String({
  pattern: '^[A-Z0-9]{11}$',
  minLength: 11,
  maxLength: 11,
  example: 'IRVTUS3NXXX',
  description: 'Business Identifier Code (BIC/SWIFT).',
})

export const CalendarDaySchema = t.Object(
  {
    core_end: t.Date({
      example: '2025-01-02T16:00:00-05:00',
      description: 'The end time of the core market session.',
    }),
    core_start: t.Date({
      example: '2025-01-02T09:30:00-05:00',
      description: 'The start time of the core market session.',
    }),
    date: t.Date({ example: '2025-01-02', description: 'The date of the calendar day.' }),
    lunch_end: t.Optional(t.Date({ description: 'The end time of the lunch session.' })),
    lunch_start: t.Optional(t.Date({ description: 'The start time of the lunch session.' })),
    post_end: t.Optional(
      t.Date({
        example: '2025-01-02T20:00:00-05:00',
        description: 'The end time of the after-hours session.',
      }),
    ),
    post_start: t.Optional(
      t.Date({
        example: '2025-01-02T16:00:00-05:00',
        description: 'The start time of the after-hours session.',
      }),
    ),
    pre_end: t.Optional(
      t.Date({
        example: '2025-01-02T09:30:00-05:00',
        description: 'The end time of the pre-market session.',
      }),
    ),
    pre_start: t.Optional(
      t.Date({
        example: '2025-01-02T04:00:00-05:00',
        description: 'The start time of the pre-market session.',
      }),
    ),
    settlement_date: t.Optional(
      t.Date({ example: '2025-01-03', description: 'The settlement date.' }),
    ),
  },
  { description: 'A calendar day.' },
)

export const MarketAcronymSchema = t.String({
  example: 'NYSE',
  description: 'The acronym of the market.',
})

export const MicSchema = t.String({
  pattern: '^[A-Z0-9]{4}$',
  minLength: 4,
  maxLength: 4,
  example: 'XNYS',
  description: 'Market identifier code (ISO 10383).',
})

export const MarketNameSchema = t.String({
  example: 'New York Stock Exchange',
  description: 'The full name of the market.',
})

export const MarketTimezoneSchema = t.String({
  example: 'America/New_York',
  description: 'The timezone of the market.',
})

export const PublicMarketSchema = t.Object(
  {
    acronym: MarketAcronymSchema,
    bic: t.Optional(BicSchema),
    mic: t.Optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  },
  { description: 'A market.' },
)

export const PhaseSchema = t.UnionEnum(['closed', 'pre', 'core', 'lunch', 'post'], {
  default: undefined,
})

export const ClockSchema = t.Object({
  is_market_day: t.Boolean({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: t.Date({ description: 'Next market close timestamp' }),
  next_market_open: t.Date({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: t.Date({ description: 'The end of the current phase.' }),
  timestamp: t.Date({ description: 'The time on the clock.' }),
})

export const ClockRespSchema = t.Object(
  { clocks: t.Array(ClockSchema) },
  { description: 'Clock response.' },
)

export const LegacyCalendarDaySchema = t.Object(
  {
    close: t.String({
      example: '16:00',
      description: 'The time the market closes at on this date in HH:MM format.',
    }),
    date: t.Date({ example: '2025-01-02', description: 'Date string in YYYY-MM-DD format.' }),
    open: t.String({
      example: '09:30',
      description: 'The time the market opens at on this date in HH:MM format.',
    }),
    session_close: t.String({
      example: '2000',
      description: 'The time the session closes at on this date in HHMM format.',
    }),
    session_open: t.String({
      example: '0400',
      description: 'The time the session opens at on this date in HHMM format.',
    }),
    settlement_date: t.Date({
      example: '2025-01-03',
      description:
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
    }),
  },
  { description: 'A calendar day.' },
)

export const LegacyClockSchema = t.Object(
  {
    is_open: t.Boolean({ description: 'Whether or not the market is open.' }),
    next_close: t.Date({ description: 'Next market close timestamp.' }),
    next_open: t.Date({ description: 'Next market open timestamp.' }),
    timestamp: t.Date({ description: 'Current timestamp.' }),
  },
  {
    example: {
      is_open: true,
      next_close: '2025-06-24T16:00:00-04:00',
      next_open: '2025-06-25T09:30:00-04:00',
      timestamp: '2025-06-24T14:15:22-04:00',
    },
    title: 'Clock',
  },
)

export const LegacyPublicCalendarRespSchema = t.Array(LegacyCalendarDaySchema)

export const MarketSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The market identifier (MIC, BIC, or acronym).', default: undefined },
)

export const PublicCalendarRespSchema = t.Object(
  {
    calendar: t.Array(CalendarDaySchema, { description: 'The market calendar.' }),
    market: PublicMarketSchema,
  },
  { description: 'Calendar response.' },
)
