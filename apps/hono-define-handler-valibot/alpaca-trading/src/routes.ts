import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CommonNTAActivityV2Schema = v.pipe(
  v.object({
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optional group ID which can help grouping together related activities'),
      ),
    ),
    system_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The date when the activity was booked'),
    ),
  }),
  v.description('Shared fields for non-trade (NTA) activity records.'),
)

export type CommonNTAActivityV2 = v.InferOutput<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = v.object({
  external_id: v.pipe(v.string(), v.description('The ID that DTCC assigned to this transfer')),
  hold_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Hold date when the transfers settle'),
    ),
  ),
  request_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID for original ACATS request'),
  ),
})

export type CommonAcatActivityV2 = v.InferOutput<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = v.pipe(
  v.intersect([CommonNTAActivityV2Schema, CommonAcatActivityV2Schema]),
  v.description('Automated customer account transfer service (cash)'),
)

export type AcatcActivityV2 = v.InferOutput<typeof AcatcActivityV2Schema>

export const AcatsActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Automated customer account transfer service (stock)'),
)

export type AcatsActivityV2 = v.InferOutput<typeof AcatsActivityV2Schema>

export const AccountStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
  ),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountSchema = v.pipe(
  v.object({
    account_blocked: v.optional(
      v.pipe(v.boolean(), v.description('If true, the account activity by user is prohibited.')),
    ),
    account_number: v.optional(v.pipe(v.nullable(v.string()), v.description('Account number.'))),
    accrued_fees: v.optional(v.pipe(v.string(), v.description('The fees collected.'))),
    balance_asof: v.optional(
      v.pipe(
        v.string(),
        v.description('The date of the snapshot for `last_*` fields'),
        v.metadata({ examples: ['2021-04-01'] }),
      ),
    ),
    buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
        ),
      ),
    ),
    cash: v.optional(v.pipe(v.string(), v.description('Cash Balance\n'))),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp this account was created at\n'),
      ),
    ),
    crypto_status: v.optional(AccountStatusSchema),
    currency: v.optional(
      v.pipe(v.string(), v.description('USD\n'), v.metadata({ examples: ['USD'] })),
    ),
    equity: v.optional(
      v.pipe(v.string(), v.description('Cash + long_market_value + short_market_value')),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account Id.\n'),
    ),
    initial_margin: v.optional(
      v.pipe(
        v.string(),
        v.description('Reg T initial margin requirement (continuously updated value)'),
      ),
    ),
    intraday_adjustments: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        ),
        v.metadata({ examples: ['0'] }),
      ),
    ),
    last_equity: v.optional(
      v.pipe(v.string(), v.description('Equity as of previous trading day at 16:00:00 ET')),
    ),
    last_maintenance_margin: v.optional(
      v.pipe(
        v.string(),
        v.description('Your maintenance margin requirement on the previous trading day'),
      ),
    ),
    long_market_value: v.optional(
      v.pipe(
        v.string(),
        v.description('Real-time MtM value of all long positions held in the account\n'),
      ),
    ),
    maintenance_margin: v.optional(
      v.pipe(
        v.string(),
        v.description('Maintenance margin requirement (continuously updated value)'),
      ),
    ),
    multiplier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
        ),
      ),
    ),
    non_marginable_buying_power: v.optional(
      v.pipe(v.string(), v.description('Current available non-margin dollar buying power')),
    ),
    options_approved_level: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    options_buying_power: v.optional(
      v.pipe(v.string(), v.description('Your buying power for options trading\n')),
    ),
    options_trading_level: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    pending_reg_taf_fees: v.optional(
      v.pipe(v.string(), v.description('Pending regulatory fees for the account.\n')),
    ),
    pending_transfer_in: v.optional(v.pipe(v.string(), v.description('Cash pending transfer in.'))),
    pending_transfer_out: v.optional(
      v.pipe(v.string(), v.description('Cash pending transfer out.')),
    ),
    portfolio_value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
        ),
      ),
    ),
    regt_buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
        ),
      ),
    ),
    short_market_value: v.optional(
      v.pipe(
        v.string(),
        v.description('Real-time MtM value of all short positions held in the account'),
      ),
    ),
    shorting_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Flag to denote whether or not the account is permitted to short'),
      ),
    ),
    sma: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
        ),
      ),
    ),
    status: AccountStatusSchema,
    trade_suspended_by_user: v.optional(
      v.pipe(
        v.boolean(),
        v.description('User setting. If true, the account is not allowed to place orders.'),
      ),
    ),
    trading_blocked: v.optional(
      v.pipe(v.boolean(), v.description('If true, the account is not allowed to place orders.\n')),
    ),
    transfers_blocked: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, the account is not allowed to request money transfers.'),
      ),
    ),
  }),
  v.description(
    "The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only.\n",
  ),
  v.metadata({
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
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      disable_overnight_trading: v.pipe(
        v.boolean(),
        v.description('If true, overnight trading is disabled.'),
      ),
      fractional_trading: v.pipe(
        v.boolean(),
        v.description('If true, account is able to participate in fractional trading'),
      ),
      max_margin_multiplier: v.pipe(
        v.string(),
        v.description(
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
        ),
      ),
      max_options_trading_level: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
      ),
      no_shorting: v.pipe(v.boolean(), v.description('If true, account becomes long-only mode.')),
      ptp_no_exception_entry: v.pipe(
        v.boolean(),
        v.description(
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
        ),
      ),
      suspend_trade: v.pipe(v.boolean(), v.description('If true, new orders are blocked.')),
      trade_confirm_email: v.pipe(
        v.picklist(['all', 'none']),
        v.description('all or none. If none, emails for order fills are not sent.'),
      ),
    }),
  ),
  v.description(
    'The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs.',
  ),
  v.metadata({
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
  }),
)

export type AccountConfigurations = v.InferOutput<typeof AccountConfigurationsSchema>

export const ActivityEventV2AssetSchema = v.pipe(
  v.partial(
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('CUSIP. Only present for US assets when permitted by licensing.'),
        v.metadata({ examples: ['037833100'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        ),
        v.metadata({ examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'] }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        ),
        v.metadata({ examples: ['US0378331005'] }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('Symbol. For options, the contract symbol.'),
        v.metadata({ examples: ['AAPL'] }),
      ),
    }),
  ),
  v.description(
    'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  ),
  v.metadata({
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  }),
)

export type ActivityEventV2Asset = v.InferOutput<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = v.pipe(
  v.object({
    activity_subtype: v.optional(
      v.pipe(v.string(), v.description('Sub category for activity type, if any')),
    ),
    activity_type: v.pipe(
      v.string(),
      v.description(
        'The type of the activity, which can be trade or any of the non trade activities',
      ),
    ),
    asset: v.optional(ActivityEventV2AssetSchema),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Timestamp of event'),
    ),
    currency: v.pipe(v.string(), v.description('Currency code in ISO format')),
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('Lexically sortable, monotonically increasing character string'),
    ),
    executed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Execution time for the activity event'),
    ),
    net_amount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The net amount of money (positive or negative) associated with the activity',
        ),
      ),
    ),
    previous_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
        ),
      ),
    ),
    price: v.optional(
      v.pipe(v.string(), v.description('The price of the security involved with the activity')),
    ),
    qty: v.optional(
      v.pipe(v.string(), v.description('The quantity of the security involved with the activity')),
    ),
    ref_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
      ),
    ),
    settle_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Date when the activity settled'),
    ),
    status: v.pipe(v.string(), v.description('Status of the activity')),
    swap_fee_bps: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
        ),
      ),
    ),
    swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
        ),
      ),
    ),
  }),
  v.description('Represents the common fields for all Activity V2 Events'),
)

export type ActivityEventV2CommonFields = v.InferOutput<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = v.pipe(
  v.object({
    asset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Asset ID (For options this represents the option contract ID)'),
    ),
    client_order_id: v.optional(
      v.pipe(v.string(), v.description('Order ID provided by the customer')),
    ),
    commission: v.optional(
      v.pipe(v.string(), v.description('Commission to collect from the account holder')),
    ),
    cum_qty: v.pipe(v.string(), v.description('Total filled quantity on the order')),
    cusip: v.optional(
      v.pipe(v.string(), v.description('CUSIP of the security involved with the activity')),
    ),
    execution_type: v.pipe(
      v.picklist(['fill', 'partial_fill', 'trade_correct', 'trade_bust']),
      v.description('The execution type'),
    ),
    leaves_qty: v.pipe(
      v.string(),
      v.description('Unfilled quantity on the order, when order is filled value could be 0'),
    ),
    order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Order ID generated by Alpaca'),
    ),
    order_status: v.pipe(v.string(), v.description('Identifies the current status of the order')),
    settlement_currency: v.optional(
      v.pipe(
        v.string(),
        v.description('Settlement currency of the order. Omitted when the order has none.'),
      ),
    ),
    side: v.pipe(
      v.picklist(['buy', 'sell']),
      v.description('Represents what side of the transaction an order was on'),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The symbol of the security involved with the activity'),
    ),
  }),
  v.description('Activity details for a fill or partial_fill event'),
)

export type ActivityV2DetailTRD = v.InferOutput<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  v.object({
    ca_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for this corporate action'),
      ),
    ),
    position_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The position_date for this corporate action'),
    ),
    reorg_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The reorg identifier, if present in the source corporate action definition'),
      ),
    ),
  }),
])

export type CommonCaActivityV2 = v.InferOutput<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Total cash amount paid')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      due_bill_off_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills stop applying for this event'),
        ),
      ),
      due_bill_on_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills begin to apply for this event'),
        ),
      ),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive cash in lieu'),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      foreign: v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        ),
        v.metadata({ examples: ['false'] }),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(v.string(), v.description('Cash payout per share')),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      special: v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        ),
        v.metadata({ examples: ['false'] }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Substitute payment in lieu of dividend'),
)

export type DIVSPDActivityV2 = v.InferOutput<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = v.object({
  cusip: v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
  due_bill_off_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills stop applying for this event'),
    ),
  ),
  due_bill_on_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills begin to apply for this event'),
    ),
  ),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  foreign: v.pipe(
    v.picklist(['true', 'false']),
    v.description(
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    ),
    v.metadata({ examples: ['false'] }),
  ),
  isin: v.optional(
    v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
  ),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  rate: v.pipe(v.string(), v.description('Dividend rate per share')),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  special: v.pipe(
    v.picklist(['true', 'false']),
    v.description(
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    ),
    v.metadata({ examples: ['false'] }),
  ),
  symbol: v.pipe(
    v.string(),
    v.description('The symbol of the security involved with the activity'),
  ),
})

export type CommonCDIVActivityV2 = v.InferOutput<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Total cash amount paid')),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the dividend or return of capital'),
      ),
    }),
  ]),
  v.description(
    'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  ),
)

export type CDIVActivityV2 = v.InferOutput<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = v.object({
  cusip: v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  isin: v.optional(
    v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
  ),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  rate: v.pipe(v.string(), v.description('Dividend rate per share')),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  symbol: v.pipe(
    v.string(),
    v.description('The symbol of the security involved with the activity'),
  ),
})

export type CommonSDIVActivityV2 = v.InferOutput<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    v.object({
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the dividend'),
      ),
      new_qty: v.pipe(v.string(), v.description('The total number of shares after the dividend')),
      paid_qty: v.pipe(v.string(), v.description('The paid quantity')),
    }),
  ]),
  v.description('Stock dividend'),
)

export type SDIVActivityV2 = v.InferOutput<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Cash amount paid for this leg')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the capital gains distribution'),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      long_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Long-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(
        v.string(),
        v.description('Distribution rate per share for this leg (LTCG or STCG)'),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      short_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Short-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description(
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  ),
)

export type CGDActivityV2 = v.InferOutput<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = v.object({
  new_cusip: v.pipe(v.string(), v.description('CUSIP of the new security after the split')),
  new_isin: v.optional(
    v.pipe(v.string(), v.description('ISIN of the new security after the split')),
  ),
  new_rate: v.pipe(v.string(), v.description('Ratio of new shares received')),
  old_cusip: v.pipe(v.string(), v.description('CUSIP of the old security before the split')),
  old_isin: v.optional(
    v.pipe(v.string(), v.description('ISIN of the old security before the split')),
  ),
  old_rate: v.pipe(v.string(), v.description('Ratio of old shares exchanged')),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
})

export type CommonSplitActivityV2 = v.InferOutput<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = v.intersect([
  CommonCaActivityV2Schema,
  CommonSplitActivityV2Schema,
  v.object({
    new_qty: v.pipe(v.string(), v.description('The new quantity after the split')),
    old_qty: v.pipe(v.string(), v.description('The old quantity before the split')),
  }),
])

export type CommonSplitStockActivityV2 = v.InferOutput<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      due_bill_redemption_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills related to the split are redeemed'),
        ),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('The symbol of the security being split')),
    }),
  ]),
  v.description('Forward stock split'),
)

export type ForwardSplitActivityV2 = v.InferOutput<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      new_symbol: v.optional(
        v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Reverse stock split'),
)

export type ReverseSplitActivityV2 = v.InferOutput<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      alternate_cusip: v.pipe(
        v.string(),
        v.description('CUSIP for the alternate security after the split'),
      ),
      alternate_isin: v.optional(
        v.pipe(v.string(), v.description('ISIN for the alternate security after the split')),
      ),
      alternate_qty: v.pipe(v.string(), v.description('Quantity of alternate shares received')),
      alternate_rate: v.pipe(v.string(), v.description('Ratio of alternate shares received')),
      alternate_symbol: v.pipe(
        v.string(),
        v.description('Symbol for the alternate security after the split'),
      ),
      effective_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('When the unit split becomes effective'),
      ),
      new_symbol: v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      old_symbol: v.pipe(v.string(), v.description('Symbol of the old security before the split')),
    }),
  ]),
  v.description('Unit split'),
)

export type UnitSplitActivityV2 = v.InferOutput<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = v.object({
  due_bill_redemption_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills related to the spinoff are redeemed'),
    ),
  ),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  new_cusip: v.pipe(v.string(), v.description('CUSIP of the new security')),
  new_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the new security'))),
  new_price: v.pipe(v.string(), v.description('Market price of new shares after the spinoff')),
  new_rate: v.pipe(v.string(), v.description('Ratio of new shares received')),
  new_symbol: v.pipe(v.string(), v.description('Symbol of the new security')),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  source_cusip: v.pipe(v.string(), v.description('CUSIP of the parent security')),
  source_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the parent security'))),
  source_price: v.pipe(
    v.string(),
    v.description('Market price of parent shares before the spinoff'),
  ),
  source_rate: v.pipe(v.string(), v.description('Ratio of parent shares')),
  source_symbol: v.pipe(v.string(), v.description('Symbol of the parent security')),
})

export type CommonSpinoffActivityV2 = v.InferOutput<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    v.object({
      new_qty: v.pipe(v.string(), v.description('The new quantity')),
      source_qty: v.pipe(v.string(), v.description('The source quantity')),
    }),
  ]),
  v.description('Spinoff'),
)

export type SpinoffActivityV2 = v.InferOutput<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = v.object({
  acquiree_cusip: v.pipe(v.string(), v.description('CUSIP of the acquiree')),
  acquiree_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the acquiree'))),
  acquiree_rate: v.optional(v.pipe(v.string(), v.description('Rate of the acquiree'))),
  acquiree_symbol: v.pipe(v.string(), v.description('Symbol of the acquiree')),
  acquirer_cusip: v.optional(v.pipe(v.string(), v.description('CUSIP of the acquirer'))),
  acquirer_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the acquirer'))),
  acquirer_rate: v.optional(v.pipe(v.string(), v.description('Rate of the acquirer'))),
  acquirer_symbol: v.optional(v.pipe(v.string(), v.description('Symbol of the acquirer'))),
  effective_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.minCodePoints(1),
    ),
    v.description('When the merger/acquisition becomes effective'),
  ),
  payable_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.minCodePoints(1),
    ),
    v.description('The payable date'),
  ),
})

export type CommonMAActivityV2 = v.InferOutput<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    v.object({
      acquiree_qty: v.pipe(v.string(), v.description('Quantity of the acquiree')),
      acquirer_qty: v.optional(v.pipe(v.string(), v.description('Quantity of the acquirer'))),
      cash_payout: v.optional(v.pipe(v.string(), v.description('The cash payout'))),
      cash_rate: v.optional(v.pipe(v.string(), v.description('The cash rate'))),
    }),
  ]),
  v.description('Merger and acquisition'),
)

export type MAActivityV2 = v.InferOutput<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = v.object({
  new_cusip: v.pipe(v.string(), v.description('New CUSIP for the name change')),
  new_symbol: v.pipe(v.string(), v.description('New symbol for the name change')),
  old_cusip: v.pipe(v.string(), v.description('Old CUSIP for the name change')),
  old_symbol: v.pipe(v.string(), v.description('Old symbol for the name change')),
})

export type CommonNCActivityV2 = v.InferOutput<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    v.object({ position_qty: v.pipe(v.string(), v.description('The position quantity')) }),
  ]),
  v.description('Name change'),
)

export type NCActivityV2 = v.InferOutput<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      ca_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for this corporate action'),
      ),
      cash_payout: v.pipe(v.string(), v.description('The cash payout')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      payment_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The payment date'),
      ),
      qty: v.pipe(v.string(), v.description('Quantity for the redemption')),
    }),
  ]),
  v.description('Redemption'),
)

export type FixedIncomeRedemptionActivityV2 = v.InferOutput<
  typeof FixedIncomeRedemptionActivityV2Schema
>

export const FixedIncomeInterestTypeSchema = v.pipe(
  v.picklist(['coupon', 'accrued']),
  v.description('Distinguishes coupon payments from accrued interest on INT/FI activities.'),
  v.metadata({ examples: ['accrued'] }),
)

export type FixedIncomeInterestType = v.InferOutput<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = v.pipe(
  v.object({
    accrued_interest_rate: v.optional(
      v.pipe(
        v.string(),
        v.description('Accrued interest rate (present for accrued-interest-on-call variants)'),
      ),
    ),
    cash_payout: v.pipe(v.string(), v.description('The cash payout for this interest activity')),
    cusip: v.pipe(
      v.string(),
      v.description('The CUSIP of the security involved with the activity'),
    ),
    entitled_qty: v.pipe(
      v.string(),
      v.description('The entitled quantity (principal / face amount)'),
      v.metadata({ examples: ['1000'] }),
    ),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: v.optional(
      v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
    ),
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        ),
        v.metadata({ examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'] }),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        ),
        v.metadata({ examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'] }),
      ),
    ),
    payment_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The payment date'),
      ),
    ),
    price: v.optional(
      v.pipe(v.string(), v.description('Call price used for accrued-interest-on-call variants')),
    ),
    rate: v.optional(
      v.pipe(v.string(), v.description('Coupon rate amount (present for regular coupon payments)')),
    ),
    record_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The record date'),
      ),
    ),
  }),
  v.description(
    'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  ),
)

export type CommonFixedIncomeInterestActivityV2 = v.InferOutput<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = v.pipe(
  v.intersect([CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema]),
  v.description('Fixed income interest (INT/FI)'),
)

export type FixedIncomeInterestActivityV2 = v.InferOutput<
  typeof FixedIncomeInterestActivityV2Schema
>

export const CommonREOActivityV2Schema = v.pipe(
  v.object({
    cash_payout: v.optional(v.pipe(v.string(), v.description('Cash payout amount'))),
    cash_rate: v.optional(v.pipe(v.string(), v.description('Cash rate per share'))),
    cusip: v.optional(v.pipe(v.string(), v.description('CUSIP received on this stock leg'))),
    effective_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Effective date of the reorganization'),
      ),
    ),
    isin: v.optional(v.pipe(v.string(), v.description('ISIN received on this stock leg'))),
    new_rate: v.optional(v.pipe(v.string(), v.description('New ratio for this stock leg'))),
    payable_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Payable date of the reorganization'),
    ),
    qty: v.optional(v.pipe(v.string(), v.description('Quantity received on this stock leg'))),
    removed_qty: v.optional(
      v.pipe(v.string(), v.description('Positive quantity removed from the source position')),
    ),
    source_cusip: v.pipe(v.string(), v.description('CUSIP of the source security')),
    source_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the source security'))),
    source_qty: v.optional(v.pipe(v.string(), v.description('Source position quantity'))),
    source_rate: v.optional(v.pipe(v.string(), v.description('Source ratio for this stock leg'))),
    source_symbol: v.pipe(
      v.string(),
      v.description('Symbol of the source security'),
      v.metadata({ examples: ['CEPT'] }),
    ),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description('Symbol received on this stock leg'),
        v.metadata({ examples: ['SECZ'] }),
      ),
    ),
  }),
  v.description(
    'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  ),
)

export type CommonREOActivityV2 = v.InferOutput<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = v.pipe(
  v.intersect([CommonCaActivityV2Schema, CommonREOActivityV2Schema]),
  v.description('Reorganization (REO)'),
)

export type REOActivityV2 = v.InferOutput<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      expiration_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The expiration date for the rights distribution'),
        ),
      ),
      new_cusip: v.pipe(v.string(), v.description('The new CUSIP')),
      new_qty: v.pipe(v.string(), v.description('The new quantity')),
      new_symbol: v.pipe(v.string(), v.description('The new symbol')),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(v.string(), v.description('The rate for the rights distribution')),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      source_cusip: v.pipe(v.string(), v.description('The source CUSIP')),
      source_qty: v.pipe(v.string(), v.description('The source quantity')),
      source_symbol: v.pipe(v.string(), v.description('The source symbol')),
    }),
  ]),
  v.description('Rights distribution'),
)

export type RightsDistributionActivityV2 = v.InferOutput<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = v.object({
  new_cusip: v.optional(v.pipe(v.string(), v.description('CUSIP of the new security'))),
  new_symbol: v.optional(v.pipe(v.string(), v.description('Symbol of the new security'))),
  source_cusip: v.pipe(v.string(), v.description('CUSIP of the parent security')),
  source_symbol: v.pipe(v.string(), v.description('Symbol of the parent security')),
})

export type CommonVOFSubtypeActivityV2 = v.InferOutput<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type RightsSubscriptionElectionActivityV2 = v.InferOutput<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type TenderOfferActivityV2 = v.InferOutput<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type ExchangeOfferActivityV2 = v.InferOutput<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type WarrantExerciseElectionActivityV2 = v.InferOutput<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      removed_qty: v.pipe(v.string(), v.description('The removed quantity')),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Worthless Removal'),
)

export type WRMActivityV2 = v.InferOutput<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = v.intersect([
  CommonCaActivityV2Schema,
  v.object({
    new_contract_symbol: v.pipe(v.string(), v.description('The new contract symbol')),
    new_qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        ),
      ),
    ),
    old_contract_symbol: v.pipe(v.string(), v.description('The old contract symbol')),
    old_qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        ),
      ),
    ),
    qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
        ),
      ),
    ),
  }),
])

export type CommonOPCAActivityV2 = v.InferOutput<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema]),
  v.description('Options corporate action of cash dividend or return of capital'),
)

export type OpcaCDIVActivityV2 = v.InferOutput<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema]),
  v.description('Options corporate action of stock dividend'),
)

export type OpcaSDIVActivityV2 = v.InferOutput<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonMAActivityV2Schema]),
  v.description('Options corporate action of Mergers & Acquisitions'),
)

export type OpcaMAActivityV2 = v.InferOutput<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonNCActivityV2Schema]),
  v.description('Options corporate action of name changes'),
)

export type OpcaNCActivityV2 = v.InferOutput<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema]),
  v.description('Options corporate action of spin-offs'),
)

export type OpcaSPINActivityV2 = v.InferOutput<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      due_bill_redemption_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills related to the split are redeemed'),
        ),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of forward-splits'),
)

export type OpcaFSPLITActivityV2 = v.InferOutput<typeof OpcaFSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      alternate_cusip: v.pipe(
        v.string(),
        v.description('CUSIP for the alternate security after the split'),
      ),
      alternate_rate: v.pipe(v.string(), v.description('Ratio of alternate shares received')),
      alternate_symbol: v.pipe(
        v.string(),
        v.description('Symbol for the alternate security after the split'),
      ),
      effective_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('When the unit split becomes effective'),
      ),
      new_symbol: v.pipe(
        v.string(),
        v.description('Symbol of the new security after the unit split'),
      ),
      old_symbol: v.pipe(
        v.string(),
        v.description('The old symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of unit-splits'),
)

export type OpcaUSPLITActivityV2 = v.InferOutput<typeof OpcaUSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      new_symbol: v.optional(
        v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of reverse-splits'),
)

export type OpcaRSPLITActivityV2 = v.InferOutput<typeof OpcaRSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    v.object({
      cusip: v.pipe(v.string(), v.description('The CUSIP of the underlying security')),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for the underlying capital gains distribution'),
        ),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the underlying security, when applicable')),
      ),
      long_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Long-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for the underlying capital gains distribution'),
        ),
      ),
      rate: v.pipe(
        v.string(),
        v.description(
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for the underlying capital gains distribution'),
        ),
      ),
      short_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Short-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('The symbol of the underlying security')),
    }),
  ]),
  v.description(
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  ),
)

export type OpcaCGDActivityV2 = v.InferOutput<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  v.pipe(
    v.pipe(
      v.looseObject({
        contract_symbol: v.optional(
          v.pipe(
            v.string(),
            v.description('The contract symbol of the security involved with the activity'),
          ),
        ),
        cusip: v.optional(
          v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
        ),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description('The symbol of the security involved with the activity'),
          ),
        ),
      }),
      v.check((input) => ['group_id'].every((key) => key in input)),
    ),
    v.description('Shared fields for option-related non-trade activity records.'),
  ),
])

export type CommonOptionsActivityV2 = v.InferOutput<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option assignment'),
)

export type OPASNActivityV2 = v.InferOutput<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option exercise'),
)

export type OPEXCActivityV2 = v.InferOutput<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option expiry'),
)

export type OPEXPActivityV2 = v.InferOutput<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Trading activity that is paired with the assignment/exercise'),
)

export type OPTRDActivityV2 = v.InferOutput<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option cash deliverable for non-standard contracts'),
)

export type OPCSHActivityV2 = v.InferOutput<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      contra: v.pipe(v.string(), v.description('Contra for the transfer')),
      external_id: v.pipe(v.string(), v.description('External ID of the transfer')),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Free-of-payment (FOP) transfers'),
)

export type FOPTActivityV2 = v.InferOutput<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      parent_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ref_id of the parent dividend'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
      tax_country: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          ),
          v.metadata({ examples: ['THA'] }),
        ),
      ),
      tax_rate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          ),
          v.metadata({ examples: ['0.15'] }),
        ),
      ),
    }),
  ]),
  v.description('Dividend withholding for non resident aliens'),
)

export type DIVNRAActivityV2 = v.InferOutput<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      parent_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ref_id of the parent dividend'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Dividend tax withholding (e.g. foreign withholding on global securities)'),
)

export type DIVWHActivityV2 = v.InferOutput<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        journal_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The journal's ID"),
        ),
      }),
    ),
  ]),
  v.description('Shared fields for journal non-trade activity records.'),
)

export type CommonJournalActivityV2 = v.InferOutput<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = v.pipe(
  v.intersect([
    CommonJournalActivityV2Schema,
    v.object({
      issuer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          ),
          v.metadata({ examples: ['xstocks'] }),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Journal entry (stock)'),
)

export type JNLSActivityV2 = v.InferOutput<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = v.pipe(
  v.intersect([CommonJournalActivityV2Schema, v.object({})]),
  v.description('Journal entry (cash)'),
)

export type JNLCActivityV2 = v.InferOutput<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        bank_transaction_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The bank transaction's ID"),
        ),
      }),
    ),
  ]),
  v.description('Cash withdrawal'),
)

export type CSWActivityV2 = v.InferOutput<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        execution_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
          ),
        ),
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
          ),
        ),
        parent_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
          ),
        ),
        swap_rate: v.pipe(
          v.string(),
          v.description('Exchange rate on the fee. Sent when the fee has a non-zero rate.'),
        ),
      }),
    ),
  ]),
  v.description('Fee'),
)

export type FEEActivityV2 = v.InferOutput<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      transfer_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("The transfer's ID"),
      ),
    }),
  ]),
  v.description('Instant funding memopost'),
)

export type MEMActivityV2 = v.InferOutput<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the asset involved with the on chain transaction'),
      ),
      transfer_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The transfer ID of the associated deposit or withdrawal'),
      ),
    }),
  ]),
  v.description('On chain transaction (blockchain deposit/withdrawal)'),
  v.metadata({
    examples: [
      {
        symbol: 'USDCUSD',
        system_date: '2026-07-31',
        transfer_id: '08d7a129-bd3e-4480-94ff-1a7288166845',
      },
    ],
  }),
)

export type OCTActivityV2 = v.InferOutput<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Order ID of the conversion, when the activity has one.'),
        ),
        swap_rate: v.pipe(
          v.string(),
          v.description(
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
          ),
        ),
      }),
    ),
  ]),
  v.description('Currency conversion.'),
)

export type FXTRDActivityV2 = v.InferOutput<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = v.union([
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

export type ActivityV2DetailNTA = v.InferOutput<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = v.pipe(
  v.intersect([
    ActivityEventV2CommonFieldsSchema,
    v.object({ details: v.union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ]),
  v.description('Represents an account activity, sent over the Event Streaming API.'),
)

export type ActivityEventV2 = v.InferOutput<typeof ActivityEventV2Schema>

export const ActivitySubTypeSchema = v.pipe(
  v.string(),
  v.description(
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
  ),
)

export type ActivitySubType = v.InferOutput<typeof ActivitySubTypeSchema>

export const ActivityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
  ),
  v.metadata({ examples: ['FILL'] }),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const ActivityTypeFilterSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  ),
)

export type ActivityTypeFilter = v.InferOutput<typeof ActivityTypeFilterSchema>

export const AddAssetToWatchlistRequestSchema = v.pipe(
  v.partial(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description(
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
        v.metadata({ examples: ['AAPL'] }),
      ),
    }),
  ),
  v.description('Request format used for appending an asset to an existing watchlist.'),
)

export type AddAssetToWatchlistRequest = v.InferOutput<typeof AddAssetToWatchlistRequestSchema>

export const AdvancedInstructionsSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist(['DMA', 'TWAP', 'VWAP']),
        v.description('The advanced routing algorithm to use for the order'),
        v.metadata({ examples: ['DMA'] }),
      ),
      destination: v.pipe(
        v.picklist(['NYSE', 'NASDAQ', 'ARCA', 'IEX', 'MEMX']),
        v.description('Target exchange for order execution'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      display_qty: v.pipe(
        v.string(),
        v.description(
          'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
        ),
        v.metadata({ examples: ['100'] }),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the algorithm is to be done executing. Must be within current market trading hours',
        ),
        v.metadata({ examples: ['2025-07-21T15:30:00-04:00'] }),
      ),
      max_percentage: v.pipe(
        v.string(),
        v.description(
          "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
        ),
        v.metadata({ examples: ['0.314'] }),
      ),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the algorithm is to start executing. Must be within current market trading hours',
        ),
        v.metadata({ examples: ['2025-07-21T09:30:00-04:00'] }),
      ),
    }),
  ),
  v.description(
    'Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router',
  ),
  v.metadata({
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
  }),
)

export type AdvancedInstructions = v.InferOutput<typeof AdvancedInstructionsSchema>

export const AssetAttributeSchema = v.pipe(
  v.picklist([
    'ptp_no_exception',
    'ptp_with_exception',
    'ipo',
    'has_options',
    'options_late_close',
    'fractional_eh_enabled',
    'overnight_tradable',
    'overnight_halted',
  ]),
  v.description(
    "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
  ),
  v.metadata({ examples: ['ptp_no_exception'] }),
)

export type AssetAttribute = v.InferOutput<typeof AssetAttributeSchema>

export const AssetClassSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
  ),
  v.metadata({ examples: ['us_equity'] }),
)

export type AssetClass = v.InferOutput<typeof AssetClassSchema>

export const ExchangeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
  ),
  v.metadata({ examples: ['NYSE'] }),
)

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const AssetsSchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.pipe(
        v.array(AssetAttributeSchema),
        v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
      ),
    ),
    borrow_status: v.optional(
      v.pipe(
        v.picklist(['easy_to_borrow', 'hard_to_borrow']),
        v.description(
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        ),
        v.metadata({ examples: ['easy_to_borrow'] }),
      ),
    ),
    class: AssetClassSchema,
    cusip: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
        ),
        v.metadata({ examples: ['987654321'] }),
      ),
    ),
    exchange: ExchangeSchema,
    fractionable: v.pipe(v.boolean(), v.description('Asset is fractionable or not')),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
      ),
    ),
    maintenance_margin_requirement: v.optional(
      v.pipe(
        v.number(),
        v.description(
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    margin_requirement_long: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
        ),
        v.metadata({ examples: ['100'] }),
      ),
    ),
    margin_requirement_short: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
        ),
        v.metadata({ examples: ['30'] }),
      ),
    ),
    marginable: v.pipe(v.boolean(), v.description('Asset is marginable or not')),
    min_order_size: v.optional(
      v.pipe(v.string(), v.description('Minimum order size. Field available for crypto only.')),
    ),
    min_trade_increment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The official name of the asset'),
    ),
    price_increment: v.optional(
      v.pipe(
        v.string(),
        v.description('Amount the price can be incremented by. Field available for crypto only.'),
      ),
    ),
    shortable: v.pipe(v.boolean(), v.description('Asset is shortable or not')),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('active or inactive'),
      v.metadata({ examples: ['active'] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The symbol of the asset'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    tradable: v.pipe(v.boolean(), v.description('Asset is tradable on Alpaca or not')),
  }),
  v.description(
    'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false.\n',
  ),
  v.metadata({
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
  }),
)

export type Assets = v.InferOutput<typeof AssetsSchema>

export const CanceledOrderResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('orderId'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('http response code'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description('Represents the result of a request to cancel and order'),
  v.metadata({ examples: [{ id: 'd56ba3ea-6d04-48ce-8175-817e242ee608', status: 200 }] }),
)

export type CanceledOrderResponse = v.InferOutput<typeof CanceledOrderResponseSchema>

export const ClosePositionErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      available: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
          ),
        ),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
        ),
      ),
      existing_qty: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
          ),
        ),
      ),
      held_for_options: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
          ),
        ),
      ),
      held_for_orders: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
          ),
        ),
      ),
      message: v.pipe(v.string(), v.description('Human-readable reason for the rejection.')),
      symbol: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
          ),
        ),
      ),
    }),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(v.string(), value).success,
      ),
    ),
  ),
  v.description(
    "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  ),
)

export type ClosePositionError = v.InferOutput<typeof ClosePositionErrorSchema>

export const CorporateActionCaTypeSchema = v.pipe(
  v.picklist(['Spinoff', 'Merger', 'Split', 'Reorg', 'Dividend']),
  v.description('The type of corporate action.'),
  v.metadata({ examples: ['Dividend'] }),
)

export type CorporateActionCaType = v.InferOutput<typeof CorporateActionCaTypeSchema>

export const CorporateAnnouncementSchema = v.pipe(
  v.partial(
    v.object({
      ca_sub_type: v.string(),
      ca_type: CorporateActionCaTypeSchema,
      cash: v.string(),
      corporate_action_id: v.string(),
      declaration_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      effective_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ex_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      id: v.string(),
      initiating_original_cusip: v.string(),
      initiating_symbol: v.string(),
      new_rate: v.string(),
      old_rate: v.string(),
      payable_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      record_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      target_original_cusip: v.string(),
      target_symbol: v.string(),
    }),
  ),
  v.description('A corporate action announcement.'),
  v.metadata({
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
  }),
)

export type CorporateAnnouncement = v.InferOutput<typeof CorporateAnnouncementSchema>

export const CreateLocateRequestSchema = v.pipe(
  v.object({
    all_or_none: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Reject the locate unless the full requested quantity is available.'),
      v.metadata({ examples: [false] }),
    ),
    limit_price: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
        ),
        v.metadata({ examples: ['0.05'] }),
      ),
    ),
    qty: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description(
        'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
      ),
      v.metadata({ examples: [100] }),
    ),
    symbol: v.pipe(v.string(), v.description('Stock symbol.'), v.metadata({ examples: ['TSLA'] })),
  }),
  v.description('Request to locate shares for a short sale.'),
  v.metadata({ examples: [{ all_or_none: false, limit_price: '0.05', qty: 100, symbol: 'TSLA' }] }),
)

export type CreateLocateRequest = v.InferOutput<typeof CreateLocateRequestSchema>

export const PositionIntentSchema = v.pipe(
  v.picklist(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close']),
  v.description('Represents the desired position strategy.'),
  v.metadata({ examples: ['buy_to_open'] }),
)

export type PositionIntent = v.InferOutput<typeof PositionIntentSchema>

export const OrderSideSchema = v.pipe(
  v.picklist(['buy', 'sell']),
  v.description(
    'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
  ),
  v.metadata({ examples: ['buy'] }),
)

export type OrderSide = v.InferOutput<typeof OrderSideSchema>

export const MLegOrderLegSchema = v.pipe(
  v.object({
    position_intent: v.optional(PositionIntentSchema),
    ratio_qty: v.pipe(
      v.string(),
      v.description(
        'proportional quantity of this leg in relation to the overall multi-leg order qty',
      ),
    ),
    side: v.optional(OrderSideSchema),
    symbol: v.pipe(v.string(), v.description('symbol or asset ID to identify the asset to trade')),
  }),
  v.description('Represents an individual leg of a multi-leg options order.'),
)

export type MLegOrderLeg = v.InferOutput<typeof MLegOrderLegSchema>

export const OrderClassSchema = v.pipe(
  v.picklist(['simple', 'bracket', 'oco', 'oto', 'mleg', '']),
  v.description(
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  ),
  v.metadata({ examples: ['bracket'] }),
)

export type OrderClass = v.InferOutput<typeof OrderClassSchema>

export const TimeInForceSchema = v.pipe(
  v.picklist(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok']),
  v.description(
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
  ),
  v.metadata({ examples: ['day'] }),
)

export type TimeInForce = v.InferOutput<typeof TimeInForceSchema>

export const OrderTypeSchema = v.pipe(
  v.picklist(['market', 'limit', 'stop', 'stop_limit', 'trailing_stop']),
  v.description(
    "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
  ),
  v.metadata({ examples: ['market'] }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = v.pipe(
  v.object({
    advanced_instructions: v.optional(AdvancedInstructionsSchema),
    client_order_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
        ),
        v.metadata({ examples: ['5680c4bc-9ac1-4a12-a44c-df427ba53032'] }),
      ),
    ),
    extended_hours: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    legs: v.optional(
      v.pipe(
        v.pipe(v.array(MLegOrderLegSchema), v.maxLength(4)),
        v.description('list of order legs (<= 4)'),
        v.metadata({
          examples: [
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
    ),
    limit_price: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
        ),
        v.metadata({ examples: ['150'] }),
      ),
    ),
    notional: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
        ),
        v.metadata({ examples: ['500'] }),
      ),
    ),
    order_class: v.optional(OrderClassSchema),
    position_intent: v.optional(PositionIntentSchema),
    qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
        ),
        v.metadata({ examples: ['2'] }),
      ),
    ),
    side: v.optional(OrderSideSchema),
    stop_loss: v.optional(
      v.pipe(
        v.partial(
          v.object({
            limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
            stop_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
          }),
        ),
        v.description('Takes in string/number values for stop_price and limit_price'),
      ),
    ),
    stop_price: v.optional(
      v.pipe(
        v.string(),
        v.description('required if type is `stop` or `stop_limit`'),
        v.metadata({ examples: ['140'] }),
      ),
    ),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
        ),
        v.metadata({ examples: ['AAPL'] }),
      ),
    ),
    take_profit: v.optional(
      v.pipe(
        v.partial(
          v.object({ limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })) }),
        ),
        v.description('Takes in a string/number value for limit_price'),
      ),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: v.optional(
      v.pipe(
        v.string(),
        v.description('this or `trail_price` is required if type is `trailing_stop`'),
        v.metadata({ examples: ['1.5'] }),
      ),
    ),
    trail_price: v.optional(
      v.pipe(
        v.string(),
        v.description('this or `trail_percent` is required if type is `trailing_stop`'),
        v.metadata({ examples: ['1.00'] }),
      ),
    ),
    type: OrderTypeSchema,
  }),
  v.description('Represents a request to create an order.'),
)

export type CreateOrderRequest = v.InferOutput<typeof CreateOrderRequestSchema>

export const CreateWatchlistRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The watchlist name.'),
      v.metadata({ examples: ['Tech Stocks'] }),
    ),
    symbols: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
        v.metadata({ examples: [['AAPL', 'TSLA', 'AAPL250620C00100000']] }),
      ),
    ),
  }),
  v.description('Request format used for creating a new watchlist with a set of assets and name.'),
)

export type CreateWatchlistRequest = v.InferOutput<typeof CreateWatchlistRequestSchema>

export const CryptoChainSchema = v.pipe(
  v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
  v.description('Chain identifier for multi-chain crypto assets.'),
  v.metadata({ examples: ['ETH'] }),
)

export type CryptoChain = v.InferOutput<typeof CryptoChainSchema>

export const TravelRuleManualEntrySchema = v.pipe(
  v.object({
    vasp_name: v.pipe(
      v.string(),
      v.description('The name of the receiving exchange.'),
      v.metadata({ examples: ['Alpaca'] }),
    ),
    vasp_website: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The receiving exchange's website."),
      v.metadata({ examples: ['https://alpaca.markets'] }),
    ),
  }),
  v.description(
    'Information about a beneficiary VASP that is not available in the VASP directory.',
  ),
)

export type TravelRuleManualEntry = v.InferOutput<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = v.pipe(
  v.partial(
    v.object({
      beneficiary_country_of_residence: v.pipe(
        v.string(),
        v.description("ISO 3166-1 country code for the beneficiary's country of residence."),
        v.metadata({ examples: ['US'] }),
      ),
      beneficiary_entity_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's legal entity name (required for legal entities)"),
        v.metadata({ examples: ['Alpaca Crypto LLC'] }),
      ),
      beneficiary_family_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's last name (required for natural persons)"),
        v.metadata({ examples: ['Doe'] }),
      ),
      beneficiary_geographic_address_building_number: v.pipe(
        v.string(),
        v.description("Building number in the beneficiary's geographic address."),
        v.metadata({ examples: ['1'] }),
      ),
      beneficiary_geographic_address_country: v.pipe(
        v.string(),
        v.description(
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        ),
        v.metadata({ examples: ['US'] }),
      ),
      beneficiary_geographic_address_post_code: v.pipe(
        v.string(),
        v.description("Postal code in the beneficiary's geographic address."),
        v.metadata({ examples: ['10001'] }),
      ),
      beneficiary_geographic_address_street_name: v.pipe(
        v.string(),
        v.description("Street name in the beneficiary's geographic address."),
        v.metadata({ examples: ['Main Street'] }),
      ),
      beneficiary_geographic_address_town_name: v.pipe(
        v.string(),
        v.description("Town or city in the beneficiary's geographic address."),
        v.metadata({ examples: ['New York'] }),
      ),
      beneficiary_given_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's first name (required for natural persons)"),
        v.metadata({ examples: ['John'] }),
      ),
      beneficiary_is_self_hosted: v.pipe(
        v.boolean(),
        v.description('Beneficiary is receiving funds to a self-hosted / non-custodial wallet'),
        v.metadata({ examples: [true] }),
      ),
      beneficiary_manual_entry: TravelRuleManualEntrySchema,
      beneficiary_vasp_id: v.pipe(
        v.pipe(v.string(), v.regex(/^did:[a-zA-Z0-9]*:.*$/)),
        v.description(
          "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        ),
        v.metadata({ examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'] }),
      ),
    }),
  ),
  v.description(
    'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  ),
)

export type TravelRuleInfo = v.InferOutput<typeof TravelRuleInfoSchema>

export const CreateWhitelistedAddressRequestSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('The address to be whitelisted'),
        v.metadata({ examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'] }),
      ),
      asset: v.pipe(
        v.string(),
        v.description('Symbol of underlying asset for the whitelisted address'),
        v.metadata({ examples: ['USDT'] }),
      ),
      chain: CryptoChainSchema,
      travel_rule_info: TravelRuleInfoSchema,
    }),
  ),
  v.description('Request format used for whitelisting a crypto address for transfers.'),
)

export type CreateWhitelistedAddressRequest = v.InferOutput<
  typeof CreateWhitelistedAddressRequestSchema
>

export const TransferDirectionSchema = v.pipe(
  v.picklist(['INCOMING', 'OUTGOING']),
  v.metadata({ examples: ['INCOMING'] }),
)

export type TransferDirection = v.InferOutput<typeof TransferDirectionSchema>

export const CryptoTransferStatusSchema = v.pipe(
  v.picklist(['PROCESSING', 'FAILED', 'COMPLETE']),
  v.metadata({ examples: ['PROCESSING'] }),
)

export type CryptoTransferStatus = v.InferOutput<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('Amount of transfer denominated in the underlying crypto asset'),
      ),
      asset: v.pipe(
        v.string(),
        v.description('Symbol of crypto asset for given transfer (e.g. BTC)'),
      ),
      chain: v.pipe(v.string(), v.description('Underlying network for given transfer')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when transfer was created'),
      ),
      direction: TransferDirectionSchema,
      fees: v.string(),
      from_address: v.pipe(v.string(), v.description('Originating address of the transfer')),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The crypto transfer ID'),
      ),
      network_fee: v.string(),
      status: CryptoTransferStatusSchema,
      to_address: v.pipe(v.string(), v.description('Destination address of the transfer')),
      tx_hash: v.pipe(v.string(), v.description('On-chain transaction hash (e.g. 0xabc...xyz)')),
      usd_value: v.pipe(v.string(), v.description('Equivalent USD value at time of transfer')),
    }),
  ),
  v.description(
    "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  ),
)

export type CryptoTransfer = v.InferOutput<typeof CryptoTransferSchema>

export const CryptoWalletSchema = v.partial(
  v.object({
    address: v.string(),
    chain: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp (RFC3339) of account creation.'),
    ),
  }),
)

export type CryptoWallet = v.InferOutput<typeof CryptoWalletSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.number(),
    v.description(
      'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    ),
  ),
  message: v.pipe(v.string(), v.description('Human-readable reason for the rejection.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Internal Server Error'] })) }),
  ),
  v.description('API error response.'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExchangeForPositionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
  ),
  v.metadata({ examples: ['NYSE'] }),
)

export type ExchangeForPosition = v.InferOutput<typeof ExchangeForPositionSchema>

export const LocateQuoteErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
        'symbol_not_found',
        'easy_to_borrow',
        'threshold_security',
        'corporate_action',
        'quote_unavailable',
      ]),
      v.description('Error code.'),
      v.metadata({ examples: ['symbol_not_found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message.'),
      v.metadata({ examples: ['symbol not found'] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('Requested stock symbol that could not be quoted.'),
      v.metadata({ examples: ['FB'] }),
    ),
  }),
  v.description('Error returned for a symbol that could not be quoted.'),
  v.metadata({
    examples: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
  }),
)

export type LocateQuoteError = v.InferOutput<typeof LocateQuoteErrorSchema>

export const LocateQuoteSchema = v.pipe(
  v.object({
    available_qty: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Available locate quantity.'),
      v.metadata({ examples: [1000] }),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.description('Locate fee per share. Omitted when no quantity is available.'),
        v.metadata({ examples: ['0.0123'] }),
      ),
    ),
    quoted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the quote was issued.'),
      v.metadata({ examples: ['2026-01-02T15:04:05Z'] }),
    ),
    symbol: v.pipe(v.string(), v.description('Stock symbol.'), v.metadata({ examples: ['TSLA'] })),
  }),
  v.description('Current locate pricing and availability for a symbol.'),
  v.metadata({
    examples: [
      { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
    ],
  }),
)

export type LocateQuote = v.InferOutput<typeof LocateQuoteSchema>

export const ListLocateQuotesResponseSchema = v.pipe(
  v.object({
    errors: v.optional(
      v.pipe(v.array(LocateQuoteErrorSchema), v.description('Symbols that could not be quoted.')),
    ),
    quotes: v.pipe(
      v.array(LocateQuoteSchema),
      v.description('Locate quotes returned for requested symbols.'),
    ),
  }),
  v.description('Response to a successful request for locate quotes.'),
  v.metadata({
    examples: [
      {
        errors: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
        quotes: [
          {
            available_qty: 1000,
            price: '0.0123',
            quoted_at: '2026-01-02T15:04:05Z',
            symbol: 'TSLA',
          },
        ],
      },
    ],
  }),
)

export type ListLocateQuotesResponse = v.InferOutput<typeof ListLocateQuotesResponseSchema>

export const LocateStatusSchema = v.pipe(
  v.picklist(['active', 'expired', 'rejected']),
  v.description('Locate status.'),
  v.metadata({ examples: ['active'] }),
)

export type LocateStatus = v.InferOutput<typeof LocateStatusSchema>

export const LocateSchema = v.pipe(
  v.object({
    all_or_none: v.pipe(
      v.boolean(),
      v.description('Whether the request required the full quantity.'),
      v.metadata({ examples: [false] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the locate was created.'),
      v.metadata({ examples: ['2026-01-02T15:04:05Z'] }),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Time when the active locate expires. Omitted when rejected.'),
        v.metadata({ examples: ['2026-01-03T01:00:00Z'] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Locate ID.'),
      v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
    ),
    limit_price: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Maximum acceptable fee per share from the request.'),
        v.metadata({ examples: ['0.05'] }),
      ),
    ),
    located_price: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Locate fee per share in USD. Omitted when rejected.'),
        v.metadata({ examples: ['0.05'] }),
      ),
    ),
    located_qty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Number of shares located. Omitted when rejected.'),
        v.metadata({ examples: [100] }),
      ),
    ),
    rejection_reason: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Machine-readable rejection reason.'),
        v.metadata({ examples: ['inventory_unavailable'] }),
      ),
    ),
    requested_qty: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of shares requested.'),
      v.metadata({ examples: [100] }),
    ),
    status: LocateStatusSchema,
    symbol: v.pipe(v.string(), v.description('Stock symbol.'), v.metadata({ examples: ['TSLA'] })),
    total_fee: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Total locate fee in USD. Omitted when rejected.'),
        v.metadata({ examples: ['5.00'] }),
      ),
    ),
  }),
  v.description('A locate request and its current lifecycle status.'),
  v.metadata({
    examples: [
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
  }),
)

export type Locate = v.InferOutput<typeof LocateSchema>

export const ListLocatesResponseSchema = v.pipe(
  v.object({
    locates: v.pipe(v.array(LocateSchema), v.description('Locates matching the filter criteria.')),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
      ),
    ),
  }),
  v.description('Response to a successful request for a list of locates.'),
  v.metadata({
    examples: [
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
  }),
)

export type ListLocatesResponse = v.InferOutput<typeof ListLocatesResponseSchema>

export const LocateErrorSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
        ),
        v.metadata({ examples: ['invalid_symbols'] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message.'),
      v.metadata({ examples: ['symbols must contain at most 100 unique symbols'] }),
    ),
  }),
  v.description(
    'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
  ),
)

export type LocateError = v.InferOutput<typeof LocateErrorSchema>

export const NextPageTokenSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  ),
  v.metadata({ examples: ['MTAwMA=='] }),
)

export type NextPageToken = v.InferOutput<typeof NextPageTokenSchema>

export const NonTradeActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      activity_sub_type: ActivitySubTypeSchema,
      activity_type: ActivityTypeSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Valid only for non-trading activity types. Null for trading activities.'),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      cusip: v.pipe(
        v.string(),
        v.description(
          'The CUSIP of the security involved with the activity. Not present for all activity types.',
        ),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date on which the activity occurred or on which the transaction associated with the activity settled.',
        ),
      ),
      group_id: v.pipe(
        v.string(),
        v.description('ID used to link activities who share a sibling relationship.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
        ),
      ),
      net_amount: v.pipe(
        v.string(),
        v.description(
          'The net amount of money (positive or negative) associated with the activity.',
        ),
      ),
      per_share_amount: v.pipe(
        v.string(),
        v.description(
          'For dividend activities, the average amount paid per share. Not present for other activity types.',
        ),
      ),
      qty: v.pipe(
        v.string(),
        v.description(
          'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
        ),
      ),
      status: v.pipe(
        v.picklist(['executed', 'correct', 'canceled']),
        v.description('The activity status.'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security involved with the activity. Not present for all activity types.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type NonTradeActivities = v.InferOutput<typeof NonTradeActivitiesSchema>

export const OptionDeliverableSchema = v.object({
  allocation_percentage: v.pipe(
    v.string(),
    v.description(
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  amount: v.pipe(
    v.string(),
    v.description(
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  asset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      ),
      v.metadata({ examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'] }),
    ),
  ),
  delayed_settlement: v.pipe(
    v.boolean(),
    v.description(
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
    ),
    v.metadata({ examples: [false] }),
  ),
  settlement_method: v.pipe(
    v.picklist(['BTOB', 'CADF', 'CAFX', 'CCC']),
    v.description(
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    ),
    v.metadata({ examples: ['CCC'] }),
  ),
  settlement_type: v.pipe(
    v.picklist(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5']),
    v.description(
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    ),
    v.metadata({ examples: ['T+2'] }),
  ),
  symbol: v.pipe(
    v.string(),
    v.description(
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
    ),
    v.metadata({ examples: ['AAPL'] }),
  ),
  type: v.pipe(
    v.picklist(['cash', 'equity']),
    v.description(
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    ),
    v.metadata({ examples: ['equity'] }),
  ),
})

export type OptionDeliverable = v.InferOutput<typeof OptionDeliverableSchema>

export const OptionContractStyleSchema = v.pipe(
  v.picklist(['american', 'european']),
  v.description('The style of the option contract.'),
  v.metadata({ examples: ['american'] }),
)

export type OptionContractStyle = v.InferOutput<typeof OptionContractStyleSchema>

export const OptionContractTypeSchema = v.pipe(
  v.picklist(['call', 'put']),
  v.description('The type of the option contract.'),
  v.metadata({ examples: ['call'] }),
)

export type OptionContractType = v.InferOutput<typeof OptionContractTypeSchema>

export const OptionContractSchema = v.object({
  close_price: v.optional(
    v.pipe(
      v.string(),
      v.description('The close price of the option contract.'),
      v.metadata({ examples: ['148.38'] }),
    ),
  ),
  close_price_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the close price data.'),
      v.metadata({ examples: ['2023-12-11'] }),
    ),
  ),
  deliverables: v.optional(
    v.pipe(
      v.array(OptionDeliverableSchema),
      v.description(
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
      ),
    ),
  ),
  expiration_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The expiration date of the option contract.'),
    v.metadata({ examples: ['2025-06-20'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the option contract.'),
    v.metadata({ examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'] }),
  ),
  multiplier: v.pipe(
    v.string(),
    v.description(
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the option contract.'),
    v.metadata({ examples: ['AAPL Jun 20 2025 100 Call'] }),
  ),
  open_interest: v.optional(
    v.pipe(
      v.string(),
      v.description('The open interest of the option contract.'),
      v.metadata({ examples: ['237'] }),
    ),
  ),
  open_interest_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the open interest data.'),
      v.metadata({ examples: ['2023-12-11'] }),
    ),
  ),
  ppind: v.pipe(
    v.boolean(),
    v.description(
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
    ),
    v.metadata({ examples: [true] }),
  ),
  root_symbol: v.optional(
    v.pipe(
      v.string(),
      v.description('The root symbol of the option contract.'),
      v.metadata({ examples: ['AAPL'] }),
    ),
  ),
  size: v.pipe(
    v.string(),
    v.description(
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  status: v.pipe(
    v.picklist(['active', 'inactive']),
    v.description('The status of the option contract.'),
    v.metadata({ examples: ['active'] }),
  ),
  strike_price: v.pipe(
    v.string(),
    v.description('The strike price of the option contract.'),
    v.metadata({ examples: ['100'] }),
  ),
  style: OptionContractStyleSchema,
  symbol: v.pipe(
    v.string(),
    v.description('The symbol representing the option contract.'),
    v.metadata({ examples: ['AAPL250620C00100000'] }),
  ),
  tradable: v.pipe(
    v.boolean(),
    v.description('Indicates whether the option contract is tradable.'),
    v.metadata({ examples: [true] }),
  ),
  type: OptionContractTypeSchema,
  underlying_asset_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the underlying asset.'),
    v.metadata({ examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'] }),
  ),
  underlying_symbol: v.pipe(
    v.string(),
    v.description('The underlying symbol of the option contract.'),
    v.metadata({ examples: ['AAPL'] }),
  ),
})

export type OptionContract = v.InferOutput<typeof OptionContractSchema>

export const OptionContractsResponseSchema = v.pipe(
  v.object({
    next_page_token: v.optional(NextPageTokenSchema),
    option_contracts: v.pipe(
      v.array(OptionContractSchema),
      v.metadata({
        examples: [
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
    ),
  }),
  v.description('Paginated list of option contracts.'),
)

export type OptionContractsResponse = v.InferOutput<typeof OptionContractsResponseSchema>

export const OrderGroupRoleSchema = v.pipe(
  v.picklist(['entry', 'take_profit', 'stop_loss']),
  v.description(
    'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
  ),
  v.metadata({ examples: ['take_profit'] }),
)

export type OrderGroupRole = v.InferOutput<typeof OrderGroupRoleSchema>

export const OrderStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
  ),
  v.metadata({ examples: ['new'] }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const OrderLegSchema = v.pipe(
  v.object({
    asset_class: v.optional(AssetClassSchema),
    asset_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Asset ID (For options this represents the option contract ID)'),
      ),
    ),
    canceled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    client_order_id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Client unique order ID')),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expired_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    extended_hours: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, eligible for execution outside regular trading hours.'),
      ),
    ),
    failed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    filled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    filled_avg_price: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Filled average price')),
    ),
    filled_qty: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Filled quantity')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        ),
        v.metadata({ examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'] }),
      ),
    ),
    group_role: v.optional(OrderGroupRoleSchema),
    hwm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Order ID'),
      ),
    ),
    legs: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(v.object({})), v.maxLength(0))),
        v.description(
          'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    limit_price: v.optional(v.pipe(v.nullable(v.string()), v.description('Limit price'))),
    notional: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      ),
    ),
    order_class: v.optional(OrderClassSchema),
    order_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Deprecated in favour of the field "type".'),
        v.metadata({ deprecated: true }),
      ),
    ),
    position_intent: v.optional(PositionIntentSchema),
    qty: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
      ),
    ),
    replaced_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    replaced_by: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The order ID that this order was replaced by'),
      ),
    ),
    replaces: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The order ID that this order replaces'),
      ),
    ),
    side: OrderSideSchema,
    status: v.optional(OrderStatusSchema),
    stop_price: v.optional(v.pipe(v.nullable(v.string()), v.description('Stop price'))),
    submitted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    symbol: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Asset symbol')),
    time_in_force: TimeInForceSchema,
    trail_percent: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The percent value away from the high water mark for trailing stop orders.'),
      ),
    ),
    trail_price: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The dollar value away from the high water mark for trailing stop orders.'),
      ),
    ),
    type: OrderTypeSchema,
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description(
    'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
  ),
)

export type OrderLeg = v.InferOutput<typeof OrderLegSchema>

export const OrderSchema = v.pipe(
  v.object({
    asset_class: v.optional(AssetClassSchema),
    asset_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Asset ID (For options this represents the option contract ID)'),
      ),
    ),
    canceled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    client_order_id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Client unique order ID')),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expired_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    extended_hours: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, eligible for execution outside regular trading hours.'),
      ),
    ),
    failed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    filled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    filled_avg_price: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Filled average price')),
    ),
    filled_qty: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Filled quantity')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        ),
        v.metadata({ examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'] }),
      ),
    ),
    group_role: v.optional(OrderGroupRoleSchema),
    hwm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Order ID'),
      ),
    ),
    legs: v.optional(
      v.pipe(
        v.nullable(v.array(OrderLegSchema)),
        v.description(
          'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    limit_price: v.optional(v.pipe(v.nullable(v.string()), v.description('Limit price'))),
    notional: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      ),
    ),
    order_class: v.optional(OrderClassSchema),
    order_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Deprecated in favour of the field "type".'),
        v.metadata({ deprecated: true }),
      ),
    ),
    position_intent: v.optional(PositionIntentSchema),
    qty: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
        ),
      ),
    ),
    ratio_qty: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
        ),
      ),
    ),
    replaced_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    replaced_by: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The order ID that this order was replaced by'),
      ),
    ),
    replaces: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The order ID that this order replaces'),
      ),
    ),
    side: v.optional(OrderSideSchema),
    status: v.optional(OrderStatusSchema),
    stop_price: v.optional(v.pipe(v.nullable(v.string()), v.description('Stop price'))),
    submitted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    symbol: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Asset symbol, required for all order classes except for `mleg`'),
      ),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The percent value away from the high water mark for trailing stop orders.'),
      ),
    ),
    trail_price: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The dollar value away from the high water mark for trailing stop orders.'),
      ),
    ),
    type: OrderTypeSchema,
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description(
    'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
  ),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const PatchOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      advanced_instructions: AdvancedInstructionsSchema,
      client_order_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
        ),
      ),
      limit_price: v.pipe(
        v.string(),
        v.description(
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        ),
        v.metadata({ examples: ['3.14'] }),
      ),
      notional: v.pipe(
        v.string(),
        v.description(
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        ),
        v.metadata({ examples: ['750'] }),
      ),
      qty: v.pipe(
        v.string(),
        v.description(
          'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
        ),
        v.metadata({ examples: ['4'] }),
      ),
      stop_price: v.pipe(
        v.string(),
        v.description('required if original order type is limit or stop_limit'),
        v.metadata({ examples: ['3.14'] }),
      ),
      time_in_force: TimeInForceSchema,
      trail: v.pipe(
        v.string(),
        v.description(
          'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
        ),
        v.metadata({ examples: ['3.14'] }),
      ),
    }),
  ),
  v.description(
    'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  ),
)

export type PatchOrderRequest = v.InferOutput<typeof PatchOrderRequestSchema>

export const PortfolioHistoryTimeframeSchema = v.pipe(
  v.picklist(['1D', '1H', '15Min', '5Min', '1Min']),
  v.description('An interval, duration, or window of time.'),
  v.metadata({ examples: ['15Min'] }),
)

export type PortfolioHistoryTimeframe = v.InferOutput<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = v.pipe(
  v.object({
    base_value: v.pipe(
      v.nullable(v.number()),
      v.description('Basis in dollar of the profit loss calculation.'),
    ),
    base_value_asof: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        ),
        v.metadata({ examples: ['2023-10-20'] }),
      ),
    ),
    cashflow: v.optional(
      v.pipe(
        v.record(v.string(), v.array(v.number())),
        v.description('Accumulated value in dollar amount as of the end of each time window.'),
      ),
    ),
    equity: v.pipe(
      v.array(v.nullable(v.number())),
      v.description(
        'Equity value of the account in dollar amount as of the end of each time window.',
      ),
    ),
    profit_loss: v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Profit/loss in dollar from the base value.'),
    ),
    profit_loss_pct: v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Profit/loss in percentage from the base value.'),
      v.metadata({ examples: [[0.001, 0.002]] }),
    ),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
      ),
    ),
  }),
  v.description('Timeseries data for equity and profit loss information of the account.'),
  v.metadata({
    examples: [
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
  }),
)

export type PortfolioHistory = v.InferOutput<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [40010001] })),
    message: v.pipe(
      v.string(),
      v.metadata({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
    ),
  }),
  v.description('Error returned by the portfolio history endpoint.'),
)

export type PortfolioHistoryError = v.InferOutput<typeof PortfolioHistoryErrorSchema>

export const USDPositionValuesSchema = v.pipe(
  v.object({
    avg_entry_price: v.pipe(
      v.string(),
      v.description('Average entry price of the position in USD'),
      v.metadata({ examples: ['71.43'] }),
    ),
    change_today: v.optional(
      v.pipe(
        v.string(),
        v.description('Percent change from last day price (by a factor of 1)'),
        v.metadata({ examples: ['0.67'] }),
      ),
    ),
    cost_basis: v.pipe(
      v.string(),
      v.description('Total cost basis in USD'),
      v.metadata({ examples: ['333.33'] }),
    ),
    current_price: v.optional(
      v.pipe(
        v.string(),
        v.description('Current asset price per share in USD'),
        v.metadata({ examples: ['80.0'] }),
      ),
    ),
    lastday_price: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        ),
        v.metadata({ examples: ['79.33'] }),
      ),
    ),
    market_value: v.optional(
      v.pipe(
        v.string(),
        v.description('Total market value of the position in USD'),
        v.metadata({ examples: ['400.00'] }),
      ),
    ),
    unrealized_intraday_pl: v.optional(
      v.pipe(
        v.string(),
        v.description('Unrealized profit/loss in USD for the day'),
        v.metadata({ examples: ['6.67'] }),
      ),
    ),
    unrealized_intraday_plpc: v.optional(
      v.pipe(
        v.string(),
        v.description('Unrealized intraday profit/loss percent (by a factor of 1)'),
        v.metadata({ examples: ['0.0084'] }),
      ),
    ),
    unrealized_pl: v.optional(
      v.pipe(
        v.string(),
        v.description('Unrealized profit/loss in USD'),
        v.metadata({ examples: ['66.67'] }),
      ),
    ),
    unrealized_plpc: v.optional(
      v.pipe(
        v.string(),
        v.description('Unrealized profit/loss percent (by a factor of 1)'),
        v.metadata({ examples: ['0.2'] }),
      ),
    ),
  }),
  v.description('Position values in USD. This is returned for LCT (non-USD) accounts only.'),
)

export type USDPositionValues = v.InferOutput<typeof USDPositionValuesSchema>

export const PositionSchema = v.pipe(
  v.object({
    asset_class: AssetClassSchema,
    asset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Asset ID (For options this represents the option contract ID)'),
    ),
    asset_marginable: v.boolean(),
    avg_entry_price: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Average entry price of the position'),
    ),
    avg_entry_swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description('The weighted-average exchange rate at the time the position was entered.'),
      ),
    ),
    change_today: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Percent change from last day price (by a factor of 1)'),
    ),
    cost_basis: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Total cost basis in dollar'),
    ),
    current_price: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Current asset price per share'),
    ),
    exchange: ExchangeForPositionSchema,
    lastday_price: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "Last day's asset price per share based on the closing value of the last trading day",
      ),
    ),
    market_value: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Total dollar amount of the position'),
    ),
    prev_swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description("The exchange rate as of the previous close (i.e. yesterday's rate)"),
      ),
    ),
    qty: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The number of shares')),
    qty_available: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Total number of shares available minus open orders / locked for options covered call',
        ),
      ),
    ),
    side: v.pipe(v.picklist(['long', 'short']), v.description('long')),
    swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
        ),
      ),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('Symbol name of the asset'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    unrealized_intraday_pl: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Unrealized profit/loss in dollars for the day'),
    ),
    unrealized_intraday_plpc: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Unrealized profit/loss percent (by a factor of 1)'),
    ),
    unrealized_pl: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Unrealized profit/loss in dollars'),
    ),
    unrealized_plpc: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Unrealized profit/loss percent (by a factor of 1)'),
    ),
    usd: v.optional(USDPositionValuesSchema),
  }),
  v.description(
    "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API.",
  ),
  v.metadata({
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
  }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const PositionClosedResponseSchema = v.pipe(
  v.object({
    body: v.optional(
      v.pipe(
        v.union([OrderSchema, ClosePositionErrorSchema]),
        v.description(
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
        ),
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code for the attempt to close this position'),
    ),
    symbol: v.pipe(v.string(), v.description('Symbol name of the asset')),
  }),
  v.description(
    'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  ),
  v.metadata({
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
  }),
)

export type PositionClosedResponse = v.InferOutput<typeof PositionClosedResponseSchema>

export const VASPSchema = v.pipe(
  v.object({
    address: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 3166-1 alpha-2 country code for the VASP.'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    did: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^did:[a-zA-Z0-9]*:.*$/)),
        v.description('The W3C Decentralized Identifier (DID) representing the VASP.'),
        v.metadata({ examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'] }),
      ),
    ),
    emailDomain: v.optional(v.string()),
    id: v.pipe(
      v.string(),
      v.description('Opaque identifier for the VASP directory record.'),
      v.metadata({ examples: ['vasp-1'] }),
    ),
    name: v.string(),
    postalCode: v.optional(v.string()),
    state: v.optional(v.string()),
    website: v.optional(v.pipe(v.string(), v.url())),
  }),
  v.description('Virtual Asset Service Provider returned by the directory search.'),
)

export type VASP = v.InferOutput<typeof VASPSchema>

export const SearchVASPsResponseSchema = v.pipe(
  v.object({
    page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    pages: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of matching records.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    vasps: v.pipe(
      v.array(VASPSchema),
      v.metadata({ examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
    ),
  }),
  v.description('Paginated VASP directory search results.'),
)

export type SearchVASPsResponse = v.InferOutput<typeof SearchVASPsResponseSchema>

export const TokenizationIssuerSchema = v.pipe(
  v.picklist(['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks']),
  v.description("The tokenized asset's issuer"),
  v.metadata({ examples: ['xstocks'] }),
)

export type TokenizationIssuer = v.InferOutput<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description("The token's blockchain network"),
  v.metadata({ examples: ['solana'] }),
)

export type TokenizationNetwork = v.InferOutput<typeof TokenizationNetworkSchema>

export const TokenizationMintRequestSchema = v.object({
  client_request_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      ),
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description(
      'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    ),
  ),
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
  wallet_address: v.pipe(
    v.string(),
    v.description('The wallet address to receive the tokenized asset'),
  ),
})

export type TokenizationMintRequest = v.InferOutput<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = v.pipe(
  v.picklist(['pending', 'rejected', 'completed']),
  v.description('Status of the tokenization request'),
  v.metadata({ examples: ['completed'] }),
)

export type TokenizationRequestStatus = v.InferOutput<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = v.object({
  client_request_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      ),
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert for this tokenization request. It can be fractional.'),
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
  tokenization_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the tokenization request set by Alpaca'),
  ),
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
})

export type TokenizationMintResponse = v.InferOutput<typeof TokenizationMintResponseSchema>

export const TokenizationTransferStatusSchema = v.pipe(
  v.picklist(['pending', 'completed', 'rejected']),
  v.description(
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  ),
  v.metadata({ examples: ['completed'] }),
)

export type TokenizationTransferStatus = v.InferOutput<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestTypeSchema = v.pipe(
  v.picklist(['mint', 'redeem']),
  v.description('Tokenization request type'),
  v.metadata({ examples: ['mint'] }),
)

export type TokenizationRequestType = v.InferOutput<typeof TokenizationRequestTypeSchema>

export const TokenizationRequestSchema = v.object({
  account: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      ),
      v.metadata({ examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'], deprecated: true }),
    ),
  ),
  client_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      ),
      v.metadata({ examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'] }),
    ),
  ),
  client_external_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      ),
      v.metadata({ examples: ['AP-EXT-001'] }),
    ),
  ),
  client_request_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authorized Participant-supplied label associated with this tokenization request',
      ),
      v.metadata({ examples: ['ap-mint-2026-01-05-001'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2026-01-02T15:04:05Z'] }),
  ),
  fees: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Fees charged for this tokenization request'),
      v.metadata({ examples: [null] }),
    ),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_account: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      ),
      v.metadata({ examples: ['AP-EXT-001'], deprecated: true }),
    ),
  ),
  issuer_request_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier of the tokenization request set by the issuer'),
      v.metadata({ examples: [null] }),
    ),
  ),
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert for this tokenization request. It can be fractional.'),
    v.metadata({ examples: ['10'] }),
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: v.pipe(
    v.string(),
    v.description('The tokenized asset symbol'),
    v.metadata({ examples: ['AAPLx'] }),
  ),
  tokenization_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the tokenization request set by Alpaca'),
    v.metadata({ examples: ['5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a'] }),
  ),
  transfer_status: v.optional(TokenizationTransferStatusSchema),
  tx_hash: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Transaction hash of the completed request on the blockchain'),
      v.metadata({ examples: [null] }),
    ),
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: v.pipe(
    v.string(),
    v.description('The underlying asset symbol'),
    v.metadata({ examples: ['AAPL'] }),
  ),
  updated_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  wallet_address: v.pipe(
    v.string(),
    v.description('The wallet address associated with this tokenization request'),
    v.metadata({ examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'] }),
  ),
})

export type TokenizationRequest = v.InferOutput<typeof TokenizationRequestSchema>

export const TradingActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      activity_type: ActivityTypeSchema,
      cum_qty: v.pipe(
        v.string(),
        v.description('The cumulative quantity of shares involved in the execution.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
        ),
      ),
      leaves_qty: v.pipe(
        v.string(),
        v.description(
          'For partially_filled orders, the quantity of shares that are left to be filled.\n',
        ),
      ),
      order_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id for the order that filled.'),
      ),
      order_status: OrderStatusSchema,
      price: v.pipe(
        v.string(),
        v.description('The per-share price that the trade was executed at.'),
      ),
      qty: v.pipe(
        v.string(),
        v.description('The number of shares involved in the trade execution.'),
      ),
      side: v.pipe(
        v.picklist(['buy', 'sell', 'sell_short']),
        v.description('Side of the fill. Includes `sell_short` when the fill short-sells.'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security being traded.'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      transaction_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the execution occurred.'),
      ),
      type: v.pipe(
        v.picklist(['fill', 'partial_fill']),
        v.description('fill or partial_fill'),
        v.metadata({ examples: ['fill'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type TradingActivities = v.InferOutput<typeof TradingActivitiesSchema>

export const TravelRuleValidationErrorCodeSchema = v.pipe(
  v.picklist([
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ]),
  v.description('Machine-readable code identifying the travel rule validation failure.'),
  v.metadata({ examples: ['BENEFICIARY_NAME_REQUIRED'] }),
)

export type TravelRuleValidationErrorCode = v.InferOutput<
  typeof TravelRuleValidationErrorCodeSchema
>

export const TravelRuleFieldOptionSchema = v.pipe(
  v.object({ description: v.string(), value: v.string() }),
  v.description('Allowed value for a travel rule field that accepts a fixed set of choices.'),
)

export type TravelRuleFieldOption = v.InferOutput<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = v.pipe(
  v.object({
    description: v.string(),
    field: v.string(),
    options: v.optional(
      v.pipe(
        v.nullable(v.array(TravelRuleFieldOptionSchema)),
        v.description(
          "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        ),
      ),
    ),
    value_type: v.picklist(['string', 'bool']),
  }),
  v.description('Request field required to complete a travel rule action.'),
)

export type TravelRuleRequiredField = v.InferOutput<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = v.pipe(
  v.object({
    description: v.string(),
    name: v.string(),
    required_fields: v.optional(v.array(TravelRuleRequiredFieldSchema)),
    type: v.picklist(['REQUIRED', 'ONE_OF']),
  }),
  v.description('Action the client must take to satisfy travel rule requirements.'),
)

export type TravelRuleNextAction = v.InferOutput<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = v.pipe(
  v.object({
    error_code: TravelRuleValidationErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.metadata({
        examples: ["Please provide the beneficiary's name. Select one of the following options."],
      }),
    ),
    next_actions: v.pipe(
      v.array(TravelRuleNextActionSchema),
      v.description('A list of actions to be taken to fulfill information requirements.'),
      v.metadata({
        examples: [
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
    ),
  }),
  v.description('Travel rule validation failure and the actions required to correct it.'),
)

export type TravelRuleValidationError = v.InferOutput<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = v.pipe(
  v.strictObject({
    message: v.pipe(v.string(), v.metadata({ examples: ['travel_rule_info is missing'] })),
  }),
  v.description('A wallet error response.'),
)

export type WalletError = v.InferOutput<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = v.pipe(
  v.union([TravelRuleValidationErrorSchema, WalletErrorSchema]),
  v.description('A wallet or travel rule validation error.'),
)

export type TravelRuleErrorResponse = v.InferOutput<typeof TravelRuleErrorResponseSchema>

export const UpdateWatchlistRequestSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.description(
    'Request format used for updating an existing watchlist with a set of assets and/or a name.',
  ),
)

export type UpdateWatchlistRequest = v.InferOutput<typeof UpdateWatchlistRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = v.pipe(
  v.object({ travel_rule_info: TravelRuleInfoSchema }),
  v.description('Travel rule information to associate with a whitelisted address.'),
)

export type UpdateWhitelistedAddressTravelRuleInfoRequest = v.InferOutput<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WalletFeeEstimateResponseSchema = v.pipe(
  v.partial(
    v.object({
      fee: v.pipe(v.string(), v.metadata({ examples: ['0.0505'] })),
      network_fee: v.pipe(v.string(), v.metadata({ examples: ['0.0825'] })),
    }),
  ),
  v.description(
    'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
  ),
)

export type WalletFeeEstimateResponse = v.InferOutput<typeof WalletFeeEstimateResponseSchema>

export const WatchlistSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('account ID'),
    ),
    assets: v.optional(
      v.pipe(
        v.array(AssetsSchema),
        v.description('the content of this watchlist, in the order as registered by the client'),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('watchlist id'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('user-defined watchlist name (up to 64 characters)'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    'The watchlist API provides CRUD operation for the account\'s watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  ),
  v.metadata({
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
  }),
)

export type Watchlist = v.InferOutput<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('account ID'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('watchlist id'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('user-defined watchlist name (up to 64 characters)'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    "The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name.\n",
  ),
  v.metadata({
    examples: [
      {
        account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
        created_at: '2022-01-31T21:49:05.14628Z',
        id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
        name: 'Primary Watchlist',
        updated_at: '2022-01-31T21:49:05.14628Z',
      },
    ],
  }),
)

export type WatchlistWithoutAsset = v.InferOutput<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('The whitelisted address')),
    asset: v.pipe(
      v.string(),
      v.description('Symbol of underlying asset for the whitelisted address'),
    ),
    chain: v.pipe(v.string(), v.description('Underlying network this address represents')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp (RFC3339) of account creation.'),
    ),
    id: v.pipe(v.string(), v.description('Unique ID for whitelisted address')),
    status: v.pipe(
      v.picklist(['APPROVED', 'PENDING']),
      v.description(
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      ),
    ),
    travel_rule_info: v.pipe(
      TravelRuleInfoSchema,
      v.description('Travel rule information associated with the whitelisted address.'),
    ),
  }),
)

export type WhitelistedAddress = v.InferOutput<typeof WhitelistedAddressSchema>

export const BicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9]{11}$/), v.codePoints(11)),
  v.description('Business Identifier Code (BIC/SWIFT).'),
  v.metadata({ examples: ['IRVTUS3NXXX'] }),
)

export type Bic = v.InferOutput<typeof BicSchema>

export const CalendarDaySchema = v.pipe(
  v.object({
    core_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end time of the core market session.'),
      v.metadata({ examples: ['2025-01-02T16:00:00-05:00'] }),
    ),
    core_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the core market session.'),
      v.metadata({ examples: ['2025-01-02T09:30:00-05:00'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the calendar day.'),
      v.metadata({ examples: ['2025-01-02'] }),
    ),
    lunch_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the lunch session.'),
      ),
    ),
    lunch_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the lunch session.'),
      ),
    ),
    post_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the after-hours session.'),
        v.metadata({ examples: ['2025-01-02T20:00:00-05:00'] }),
      ),
    ),
    post_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the after-hours session.'),
        v.metadata({ examples: ['2025-01-02T16:00:00-05:00'] }),
      ),
    ),
    pre_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the pre-market session.'),
        v.metadata({ examples: ['2025-01-02T09:30:00-05:00'] }),
      ),
    ),
    pre_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the pre-market session.'),
        v.metadata({ examples: ['2025-01-02T04:00:00-05:00'] }),
      ),
    ),
    settlement_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The settlement date.'),
        v.metadata({ examples: ['2025-01-03'] }),
      ),
    ),
  }),
  v.description('A calendar day.'),
)

export type CalendarDay = v.InferOutput<typeof CalendarDaySchema>

export const MarketAcronymSchema = v.pipe(
  v.string(),
  v.description('The acronym of the market.'),
  v.metadata({ examples: ['NYSE'] }),
)

export type MarketAcronym = v.InferOutput<typeof MarketAcronymSchema>

export const MicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9]{4}$/), v.codePoints(4)),
  v.description('Market identifier code (ISO 10383).'),
  v.metadata({ examples: ['XNYS'] }),
)

export type Mic = v.InferOutput<typeof MicSchema>

export const MarketNameSchema = v.pipe(
  v.string(),
  v.description('The full name of the market.'),
  v.metadata({ examples: ['New York Stock Exchange'] }),
)

export type MarketName = v.InferOutput<typeof MarketNameSchema>

export const MarketTimezoneSchema = v.pipe(
  v.string(),
  v.description('The timezone of the market.'),
  v.metadata({ examples: ['America/New_York'] }),
)

export type MarketTimezone = v.InferOutput<typeof MarketTimezoneSchema>

export const PublicMarketSchema = v.pipe(
  v.object({
    acronym: MarketAcronymSchema,
    bic: v.optional(BicSchema),
    mic: v.optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  }),
  v.description('A market.'),
)

export type PublicMarket = v.InferOutput<typeof PublicMarketSchema>

export const PhaseSchema = v.picklist(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = v.InferOutput<typeof PhaseSchema>

export const ClockSchema = v.object({
  is_market_day: v.pipe(v.boolean(), v.description('Whether the clock is on a market day.')),
  market: PublicMarketSchema,
  next_market_close: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Next market close timestamp'),
  ),
  next_market_open: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Next market open timestamp'),
  ),
  phase: PhaseSchema,
  phase_until: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end of the current phase.'),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time on the clock.'),
  ),
})

export type Clock = v.InferOutput<typeof ClockSchema>

export const ClockRespSchema = v.pipe(
  v.object({ clocks: v.array(ClockSchema) }),
  v.description('Clock response.'),
)

export type ClockResp = v.InferOutput<typeof ClockRespSchema>

export const LegacyCalendarDaySchema = v.pipe(
  v.object({
    close: v.pipe(
      v.string(),
      v.description('The time the market closes at on this date in HH:MM format.'),
      v.metadata({ examples: ['16:00'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date string in YYYY-MM-DD format.'),
      v.metadata({ examples: ['2025-01-02'] }),
    ),
    open: v.pipe(
      v.string(),
      v.description('The time the market opens at on this date in HH:MM format.'),
      v.metadata({ examples: ['09:30'] }),
    ),
    session_close: v.pipe(
      v.string(),
      v.description('The time the session closes at on this date in HHMM format.'),
      v.metadata({ examples: ['2000'] }),
    ),
    session_open: v.pipe(
      v.string(),
      v.description('The time the session opens at on this date in HHMM format.'),
      v.metadata({ examples: ['0400'] }),
    ),
    settlement_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
      ),
      v.metadata({ examples: ['2025-01-03'] }),
    ),
  }),
  v.description('A calendar day.'),
)

export type LegacyCalendarDay = v.InferOutput<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = v.pipe(
  v.object({
    is_open: v.pipe(v.boolean(), v.description('Whether or not the market is open.')),
    next_close: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Next market close timestamp.'),
    ),
    next_open: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Next market open timestamp.'),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Current timestamp.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  }),
)

export type LegacyClock = v.InferOutput<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = v.array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = v.InferOutput<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The market identifier (MIC, BIC, or acronym).'),
)

export type Market = v.InferOutput<typeof MarketSchema>

export const PublicCalendarRespSchema = v.pipe(
  v.object({
    calendar: v.pipe(v.array(CalendarDaySchema), v.description('The market calendar.')),
    market: PublicMarketSchema,
  }),
  v.description('Calendar response.'),
)

export type PublicCalendarResp = v.InferOutput<typeof PublicCalendarRespSchema>

export const LegacyIdempotencyKeyParamsSchema = v.pipe(v.string(), v.maxCodePoints(128))
export const PageTokenParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] }),
)
export const EndParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const LegacyDateTypeParamsSchema = v.picklist(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const LegacyStartParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = v.string()
export const StartParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const TimezoneParamsSchema = v.literal('UTC')

export const DeprecatedParamsHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['"deprecatedParam", "sort=legacy"'] }),
)
export const RatelimitLimitHeaderSchema = v.pipe(v.number(), v.integer())
export const RatelimitRemainingHeaderSchema = v.pipe(v.number(), v.integer())
export const RatelimitResetHeaderSchema = v.pipe(v.number(), v.integer())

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
  query: v.object({
    page_token: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
        }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    status: v.optional(LocateStatusSchema),
    symbol: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  response: ListLocatesResponseSchema,
})

export const postV1LocatesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: CreateLocateRequestSchema,
  response: LocateSchema,
})

export const getV1LocatesLocateIdHandler = defineHandler({
  param: v.object({
    locate_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LocateSchema,
})

export const getV1LocatesQuotesHandler = defineHandler({
  query: v.object({ symbols: v.string() }),
  response: ListLocateQuotesResponseSchema,
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2AccountHandler = defineHandler({ response: AccountSchema })

export const getV2AccountActivitiesHandler = defineHandler({
  query: v.object({
    activity_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ActivityTypeFilterSchema),
      ),
    ),
    category: v.optional(v.picklist(['trade_activity', 'non_trade_activity'])),
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    direction: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.metadata({ examples: ['desc'] }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: v.array(
    v.pipe(
      v.union([TradingActivitiesSchema, NonTradeActivitiesSchema]),
      v.description(
        'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
      ),
    ),
  ),
})

export const getV2AccountActivitiesActivityTypeHandler = defineHandler({
  param: v.object({ activity_type: ActivityTypeFilterSchema }),
  query: v.object({
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    direction: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.metadata({ examples: ['desc'] }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: v.array(
    v.pipe(
      v.union([TradingActivitiesSchema, NonTradeActivitiesSchema]),
      v.description(
        'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
      ),
    ),
  ),
})

export const getV2AccountConfigurationsHandler = defineHandler({
  response: AccountConfigurationsSchema,
})

export const patchV2AccountConfigurationsHandler = defineHandler({
  json: AccountConfigurationsSchema,
  response: AccountConfigurationsSchema,
})

export const getV2AccountPortfolioHistoryHandler = defineHandler({
  query: v.object({
    period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7D', '4W', '1M', '1A'] }))),
    timeframe: v.optional(PortfolioHistoryTimeframeSchema),
    intraday_reporting: v.optional(
      v.picklist(['market_hours', 'extended_hours', 'continuous']),
      'market_hours',
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
    ),
    pnl_reset: v.optional(v.picklist(['no_reset', 'per_day']), 'per_day'),
    end: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
    ),
    extended_hours: v.optional(v.string()),
    cashflow_types: v.optional(v.string()),
  }),
  response: PortfolioHistorySchema,
})

export const getV2AssetsHandler = defineHandler({
  query: v.object({
    status: v.optional(v.string()),
    asset_class: v.optional(v.string()),
    exchange: v.optional(v.string()),
    attributes: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AssetAttributeSchema),
        ),
        [],
      ),
      v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
    ),
  }),
  response: v.array(AssetsSchema),
})

export const getV2AssetsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({ symbol_or_asset_id: v.string() }),
  response: AssetsSchema,
})

export const getV2CalendarHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_type: v.picklist(['TRADING', 'SETTLEMENT']),
    }),
  ),
  response: LegacyPublicCalendarRespSchema,
})

export const getV2ClockHandler = defineHandler({ response: LegacyClockSchema })

export const getV2CorporateActionsAnnouncementsHandler = defineHandler({
  query: v.object({
    ca_types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(CorporateActionCaTypeSchema),
    ),
    since: v.string(),
    until: v.string(),
    symbol: v.optional(v.string()),
    cusip: v.optional(v.string()),
    date_type: v.optional(
      v.picklist(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
      'payable_date',
    ),
  }),
  response: v.array(CorporateAnnouncementSchema),
})

export const getV2CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CorporateAnnouncementSchema,
})

export const getV2OptionsContractsHandler = defineHandler({
  query: v.partial(
    v.object({
      underlying_symbols: v.string(),
      show_deliverables: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['active', 'inactive']),
      expiration_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expiration_date_gte: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expiration_date_lte: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      root_symbol: v.string(),
      type: OptionContractTypeSchema,
      style: OptionContractStyleSchema,
      strike_price_gte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      strike_price_lte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      page_token: v.pipe(
        v.string(),
        v.metadata({
          examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
        }),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ppind: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OptionContractsResponseSchema,
})

export const getV2OptionsContractsSymbolOrIdHandler = defineHandler({
  param: v.object({ symbol_or_id: v.string() }),
  response: OptionContractSchema,
})

export const getV2OrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.pipe(v.picklist(['open', 'closed', 'all']), v.metadata({ examples: ['open'] })),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      after: v.string(),
      until: v.string(),
      direction: v.picklist(['asc', 'desc']),
      nested: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      symbols: v.string(),
      side: v.string(),
      asset_class: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      before_order_id: v.string(),
      after_order_id: v.string(),
    }),
  ),
  response: v.array(OrderSchema),
})

export const postV2OrdersHandler = defineHandler({
  json: CreateOrderRequestSchema,
  response: OrderSchema,
})

export const deleteV2OrdersHandler = defineHandler({
  response: v.array(CanceledOrderResponseSchema),
})

export const getV2OrdersOrderIdHandler = defineHandler({
  param: v.object({
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      nested: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OrderSchema,
})

export const deleteV2OrdersOrderIdHandler = defineHandler({
  param: v.object({
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchV2OrdersOrderIdHandler = defineHandler({
  param: v.object({
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PatchOrderRequestSchema,
  response: OrderSchema,
})

export const getV2OrdersByClientOrderIdHandler = defineHandler({
  query: v.object({ client_order_id: v.string() }),
  response: OrderSchema,
})

export const getV2PositionsHandler = defineHandler({ response: v.array(PositionSchema) })

export const deleteV2PositionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cancel_orders: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PositionClosedResponseSchema),
})

export const getV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({ symbol_or_asset_id: v.string() }),
  response: PositionSchema,
})

export const deleteV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({ symbol_or_asset_id: v.string() }),
  query: v.partial(
    v.object({
      qty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      percentage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: OrderSchema,
})

export const postV2PositionsSymbolOrContractIdDoNotExerciseHandler = defineHandler({
  param: v.object({
    symbol_or_contract_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2PositionsSymbolOrContractIdExerciseHandler = defineHandler({
  param: v.object({
    symbol_or_contract_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2TokenizationMintHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: TokenizationMintRequestSchema,
  response: TokenizationMintResponseSchema,
})

export const getV2TokenizationRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      type: TokenizationRequestTypeSchema,
      status: TokenizationRequestStatusSchema,
      underlying_symbol: v.string(),
      issuer: TokenizationIssuerSchema,
      network: TokenizationNetworkSchema,
      after: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
      before: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
    }),
  ),
  response: v.array(TokenizationRequestSchema),
})

export const getV2TokenizationRequestsTokenizationRequestIdHandler = defineHandler({
  param: v.object({
    tokenization_request_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TokenizationRequestSchema,
})

export const getV2TokenizationRequestsByClientRequestIdHandler = defineHandler({
  query: v.object({
    client_request_id: v.pipe(v.string(), v.metadata({ examples: ['ap-request-2025-11-04-001'] })),
  }),
  response: TokenizationRequestSchema,
})

export const getV2WalletsHandler = defineHandler({
  query: v.partial(
    v.object({
      asset: v.string(),
      chain: CryptoChainSchema,
      network: v.picklist(['ethereum', 'solana']),
    }),
  ),
  response: CryptoWalletSchema,
})

export const getV2WalletsFeesEstimateHandler = defineHandler({
  query: v.partial(
    v.object({
      asset: v.string(),
      from_address: v.string(),
      to_address: v.string(),
      amount: v.string(),
    }),
  ),
  response: WalletFeeEstimateResponseSchema,
})

export const getV2WalletsTransfersHandler = defineHandler({ response: CryptoTransferSchema })

export const getV2WalletsTransfersTransferIdHandler = defineHandler({
  param: v.object({ transfer_id: v.string() }),
  response: CryptoTransferSchema,
})

export const getV2WalletsTravelRuleVaspsHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    emailDomain: v.optional(v.string()),
    chainalysisName: v.optional(v.string()),
    fields: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.pipe(
      v.optional(
        v.pipe(v.string(), v.regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)),
        'name:ASC',
      ),
      v.metadata({ examples: ['name:ASC'] }),
    ),
    includeSubsidiaryVASPs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SearchVASPsResponseSchema,
})

export const getV2WalletsWhitelistsHandler = defineHandler({ response: WhitelistedAddressSchema })

export const postV2WalletsWhitelistsHandler = defineHandler({
  json: CreateWhitelistedAddressRequestSchema,
  response: WhitelistedAddressSchema,
})

export const deleteV2WalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: v.object({ whitelisted_address_id: v.string() }),
})

export const patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler = defineHandler({
  param: v.object({
    whitelisted_address_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
})

export const getV2WatchlistsHandler = defineHandler({
  response: v.array(WatchlistWithoutAssetSchema),
})

export const postV2WatchlistsHandler = defineHandler({
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const getV2WatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WatchlistSchema,
})

export const putV2WatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV2WatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AddAssetToWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const deleteV2WatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteV2WatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: v.object({
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    symbol: v.string(),
  }),
  response: WatchlistSchema,
})

export const getV2WatchlistsByNameHandler = defineHandler({
  query: v.object({ name: v.string() }),
  response: WatchlistSchema,
})

export const putV2WatchlistsByNameHandler = defineHandler({
  query: v.object({ name: v.string() }),
  json: UpdateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV2WatchlistsByNameHandler = defineHandler({
  query: v.object({ name: v.string() }),
  json: AddAssetToWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const deleteV2WatchlistsByNameHandler = defineHandler({
  query: v.object({ name: v.string() }),
})

export const getV3CalendarMarketHandler = defineHandler({
  param: v.object({ market: MarketSchema }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      timezone: v.literal('UTC'),
    }),
  ),
  response: PublicCalendarRespSchema,
})

export const getV3ClockHandler = defineHandler({
  query: v.partial(
    v.object({
      markets: v.string(),
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ClockRespSchema,
})
