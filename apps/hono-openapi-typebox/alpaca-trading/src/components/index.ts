import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CommonNTAActivityV2Schema = Type.Object(
  {
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Optional group ID which can help grouping together related activities',
      }),
    ),
    system_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'The date when the activity was booked',
    }),
  },
  {
    ref: 'CommonNTAActivityV2',
    description: 'Shared fields for non-trade (NTA) activity records.',
  },
)

export type CommonNTAActivityV2 = Static<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = Type.Object(
  {
    external_id: Type.String({ description: 'The ID that DTCC assigned to this transfer' }),
    hold_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'Hold date when the transfers settle',
      }),
    ),
    request_id: Type.String({ format: 'uuid', description: 'The ID for original ACATS request' }),
  },
  { ref: 'CommonAcatActivityV2' },
)

export type CommonAcatActivityV2 = Static<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonAcatActivityV2Schema],
  { ref: 'AcatcActivityV2', description: 'Automated customer account transfer service (cash)' },
)

export type AcatcActivityV2 = Static<typeof AcatcActivityV2Schema>

export const AcatsActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    Type.Object({
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'AcatsActivityV2', description: 'Automated customer account transfer service (stock)' },
)

export type AcatsActivityV2 = Static<typeof AcatsActivityV2Schema>

export const AccountStatusSchema = Type.Union(
  [
    Type.Literal('INACTIVE'),
    Type.Literal('PAPER_ONLY'),
    Type.Literal('ONBOARDING'),
    Type.Literal('SUBMISSION_FAILED'),
    Type.Literal('SUBMITTED'),
    Type.Literal('ACCOUNT_UPDATED'),
    Type.Literal('APPROVAL_PENDING'),
    Type.Literal('ACTIVE'),
    Type.Literal('REJECTED'),
    Type.Literal('ACCOUNT_CLOSED'),
    Type.Literal('APPROVED'),
    Type.Literal('ACCOUNT_CLOSED_PENDING'),
    Type.Literal('ACTION_REQUIRED'),
    Type.Literal('LIMITED'),
  ],
  {
    ref: 'AccountStatus',
    description:
      'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
    examples: ['ACTIVE'],
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AccountSchema = Type.Object(
  {
    account_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, the account activity by user is prohibited.' }),
    ),
    account_number: Type.Optional(
      Type.Union([Type.String({ description: 'Account number.' }), Type.Null()]),
    ),
    accrued_fees: Type.Optional(Type.String({ description: 'The fees collected.' })),
    balance_asof: Type.Optional(
      Type.String({
        description: 'The date of the snapshot for `last_*` fields',
        examples: ['2021-04-01'],
      }),
    ),
    buying_power: Type.Optional(
      Type.String({
        description:
          'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
      }),
    ),
    cash: Type.Optional(Type.String({ description: 'Cash Balance\n' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp this account was created at\n' }),
    ),
    crypto_status: Type.Optional(AccountStatusSchema),
    currency: Type.Optional(Type.String({ description: 'USD\n', examples: ['USD'] })),
    equity: Type.Optional(
      Type.String({ description: 'Cash + long_market_value + short_market_value' }),
    ),
    id: Type.String({ format: 'uuid', description: 'Account Id.\n' }),
    initial_margin: Type.Optional(
      Type.String({ description: 'Reg T initial margin requirement (continuously updated value)' }),
    ),
    intraday_adjustments: Type.Optional(
      Type.String({
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        examples: ['0'],
      }),
    ),
    last_equity: Type.Optional(
      Type.String({ description: 'Equity as of previous trading day at 16:00:00 ET' }),
    ),
    last_maintenance_margin: Type.Optional(
      Type.String({
        description: 'Your maintenance margin requirement on the previous trading day',
      }),
    ),
    long_market_value: Type.Optional(
      Type.String({
        description: 'Real-time MtM value of all long positions held in the account\n',
      }),
    ),
    maintenance_margin: Type.Optional(
      Type.String({ description: 'Maintenance margin requirement (continuously updated value)' }),
    ),
    multiplier: Type.Optional(
      Type.String({
        description:
          'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
      }),
    ),
    non_marginable_buying_power: Type.Optional(
      Type.String({ description: 'Current available non-margin dollar buying power' }),
    ),
    options_approved_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      }),
    ),
    options_buying_power: Type.Optional(
      Type.String({ description: 'Your buying power for options trading\n' }),
    ),
    options_trading_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      }),
    ),
    pending_reg_taf_fees: Type.Optional(
      Type.String({ description: 'Pending regulatory fees for the account.\n' }),
    ),
    pending_transfer_in: Type.Optional(Type.String({ description: 'Cash pending transfer in.' })),
    pending_transfer_out: Type.Optional(Type.String({ description: 'Cash pending transfer out.' })),
    portfolio_value: Type.Optional(
      Type.String({
        description:
          'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
      }),
    ),
    regt_buying_power: Type.Optional(
      Type.String({
        description:
          'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
      }),
    ),
    short_market_value: Type.Optional(
      Type.String({
        description: 'Real-time MtM value of all short positions held in the account',
      }),
    ),
    shorting_enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag to denote whether or not the account is permitted to short',
      }),
    ),
    sma: Type.Optional(
      Type.String({
        description:
          'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
      }),
    ),
    status: AccountStatusSchema,
    trade_suspended_by_user: Type.Optional(
      Type.Boolean({
        description: 'User setting. If true, the account is not allowed to place orders.',
      }),
    ),
    trading_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, the account is not allowed to place orders.\n' }),
    ),
    transfers_blocked: Type.Optional(
      Type.Boolean({
        description: 'If true, the account is not allowed to request money transfers.',
      }),
    ),
  },
  {
    ref: 'Account',
    description:
      "The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only.\n",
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
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountConfigurationsSchema = Type.Object(
  {
    disable_overnight_trading: Type.Optional(
      Type.Boolean({ description: 'If true, overnight trading is disabled.' }),
    ),
    fractional_trading: Type.Optional(
      Type.Boolean({
        description: 'If true, account is able to participate in fractional trading',
      }),
    ),
    max_margin_multiplier: Type.Optional(
      Type.String({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      }),
    ),
    max_options_trading_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      }),
    ),
    no_shorting: Type.Optional(
      Type.Boolean({ description: 'If true, account becomes long-only mode.' }),
    ),
    ptp_no_exception_entry: Type.Optional(
      Type.Boolean({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      }),
    ),
    suspend_trade: Type.Optional(Type.Boolean({ description: 'If true, new orders are blocked.' })),
    trade_confirm_email: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('none')], {
        description: 'all or none. If none, emails for order fills are not sent.',
      }),
    ),
  },
  {
    ref: 'AccountConfigurations',
    description:
      'The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs.',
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
  },
)

export type AccountConfigurations = Static<typeof AccountConfigurationsSchema>

export const ActivityEventV2AssetSchema = Type.Object(
  {
    cusip: Type.Optional(
      Type.String({
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
        examples: ['037833100'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        examples: ['US0378331005'],
      }),
    ),
    symbol: Type.Optional(
      Type.String({ description: 'Symbol. For options, the contract symbol.', examples: ['AAPL'] }),
    ),
  },
  {
    ref: 'ActivityEventV2Asset',
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  },
)

export type ActivityEventV2Asset = Static<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = Type.Object(
  {
    activity_subtype: Type.Optional(
      Type.String({ description: 'Sub category for activity type, if any' }),
    ),
    activity_type: Type.String({
      description:
        'The type of the activity, which can be trade or any of the non trade activities',
    }),
    asset: Type.Optional(ActivityEventV2AssetSchema),
    at: Type.String({ format: 'date-time', minLength: 1, description: 'Timestamp of event' }),
    currency: Type.String({ description: 'Currency code in ISO format' }),
    event_id: Type.String({
      description: 'Lexically sortable, monotonically increasing character string',
    }),
    executed_at: Type.String({
      format: 'date-time',
      minLength: 1,
      description: 'Execution time for the activity event',
    }),
    net_amount: Type.Optional(
      Type.String({
        description: 'The net amount of money (positive or negative) associated with the activity',
      }),
    ),
    previous_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      }),
    ),
    price: Type.Optional(
      Type.String({ description: 'The price of the security involved with the activity' }),
    ),
    qty: Type.Optional(
      Type.String({ description: 'The quantity of the security involved with the activity' }),
    ),
    ref_id: Type.String({
      format: 'uuid',
      description:
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
    }),
    settle_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'Date when the activity settled',
    }),
    status: Type.String({ description: 'Status of the activity' }),
    swap_fee_bps: Type.Optional(
      Type.String({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      }),
    ),
  },
  {
    ref: 'ActivityEventV2CommonFields',
    description: 'Represents the common fields for all Activity V2 Events',
  },
)

export type ActivityEventV2CommonFields = Static<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = Type.Object(
  {
    asset_id: Type.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    client_order_id: Type.Optional(
      Type.String({ description: 'Order ID provided by the customer' }),
    ),
    commission: Type.Optional(
      Type.String({ description: 'Commission to collect from the account holder' }),
    ),
    cum_qty: Type.String({ description: 'Total filled quantity on the order' }),
    cusip: Type.Optional(
      Type.String({ description: 'CUSIP of the security involved with the activity' }),
    ),
    execution_type: Type.Union(
      [
        Type.Literal('fill'),
        Type.Literal('partial_fill'),
        Type.Literal('trade_correct'),
        Type.Literal('trade_bust'),
      ],
      { description: 'The execution type' },
    ),
    leaves_qty: Type.String({
      description: 'Unfilled quantity on the order, when order is filled value could be 0',
    }),
    order_id: Type.String({ format: 'uuid', description: 'Order ID generated by Alpaca' }),
    order_status: Type.String({ description: 'Identifies the current status of the order' }),
    settlement_currency: Type.Optional(
      Type.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: Type.Union([Type.Literal('buy'), Type.Literal('sell')], {
      description: 'Represents what side of the transaction an order was on',
    }),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'ActivityV2DetailTRD', description: 'Activity details for a fill or partial_fill event' },
)

export type ActivityV2DetailTRD = Static<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      ca_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'The unique identifier for this corporate action',
        }),
      ),
      position_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'The position_date for this corporate action',
      }),
      reorg_id: Type.Optional(
        Type.String({
          description: 'The reorg identifier, if present in the source corporate action definition',
        }),
      ),
    }),
  ],
  { ref: 'CommonCaActivityV2' },
)

export type CommonCaActivityV2 = Static<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Total cash amount paid' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills stop applying for this event',
        }),
      ),
      due_bill_on_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills begin to apply for this event',
        }),
      ),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive cash in lieu',
      }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      foreign: Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description:
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        examples: ['false'],
      }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'Cash payout per share' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      special: Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description:
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        examples: ['false'],
      }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'DIVSPDActivityV2', description: 'Substitute payment in lieu of dividend' },
)

export type DIVSPDActivityV2 = Static<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = Type.Object(
  {
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    due_bill_off_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills stop applying for this event',
      }),
    ),
    due_bill_on_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills begin to apply for this event',
      }),
    ),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    foreign: Type.Union([Type.Literal('true'), Type.Literal('false')], {
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    rate: Type.String({ description: 'Dividend rate per share' }),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    special: Type.Union([Type.Literal('true'), Type.Literal('false')], {
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'CommonCDIVActivityV2' },
)

export type CommonCDIVActivityV2 = Static<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Total cash amount paid' }),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the dividend or return of capital',
      }),
    }),
  ],
  {
    ref: 'CDIVActivityV2',
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  },
)

export type CDIVActivityV2 = Static<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = Type.Object(
  {
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    rate: Type.String({ description: 'Dividend rate per share' }),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'CommonSDIVActivityV2' },
)

export type CommonSDIVActivityV2 = Static<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    Type.Object({
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the dividend',
      }),
      new_qty: Type.String({ description: 'The total number of shares after the dividend' }),
      paid_qty: Type.String({ description: 'The paid quantity' }),
    }),
  ],
  { ref: 'SDIVActivityV2', description: 'Stock dividend' },
)

export type SDIVActivityV2 = Static<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Cash amount paid for this leg' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the capital gains distribution',
      }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      long_term_rate: Type.Optional(
        Type.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      short_term_rate: Type.Optional(
        Type.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    ref: 'CGDActivityV2',
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  },
)

export type CGDActivityV2 = Static<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = Type.Object(
  {
    new_cusip: Type.String({ description: 'CUSIP of the new security after the split' }),
    new_isin: Type.Optional(
      Type.String({ description: 'ISIN of the new security after the split' }),
    ),
    new_rate: Type.String({ description: 'Ratio of new shares received' }),
    old_cusip: Type.String({ description: 'CUSIP of the old security before the split' }),
    old_isin: Type.Optional(
      Type.String({ description: 'ISIN of the old security before the split' }),
    ),
    old_rate: Type.String({ description: 'Ratio of old shares exchanged' }),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
  },
  { ref: 'CommonSplitActivityV2' },
)

export type CommonSplitActivityV2 = Static<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      new_qty: Type.String({ description: 'The new quantity after the split' }),
      old_qty: Type.String({ description: 'The old quantity before the split' }),
    }),
  ],
  { ref: 'CommonSplitStockActivityV2' },
)

export type CommonSplitStockActivityV2 = Static<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      due_bill_redemption_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills related to the split are redeemed',
        }),
      ),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security being split' }),
    }),
  ],
  { ref: 'ForwardSplitActivityV2', description: 'Forward stock split' },
)

export type ForwardSplitActivityV2 = Static<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      new_symbol: Type.Optional(
        Type.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'ReverseSplitActivityV2', description: 'Reverse stock split' },
)

export type ReverseSplitActivityV2 = Static<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      alternate_cusip: Type.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_isin: Type.Optional(
        Type.String({ description: 'ISIN for the alternate security after the split' }),
      ),
      alternate_qty: Type.String({ description: 'Quantity of alternate shares received' }),
      alternate_rate: Type.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: Type.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'When the unit split becomes effective',
      }),
      new_symbol: Type.String({ description: 'Symbol of the new security after the split' }),
      old_symbol: Type.String({ description: 'Symbol of the old security before the split' }),
    }),
  ],
  { ref: 'UnitSplitActivityV2', description: 'Unit split' },
)

export type UnitSplitActivityV2 = Static<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = Type.Object(
  {
    due_bill_redemption_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills related to the spinoff are redeemed',
      }),
    ),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    new_cusip: Type.String({ description: 'CUSIP of the new security' }),
    new_isin: Type.Optional(Type.String({ description: 'ISIN of the new security' })),
    new_price: Type.String({ description: 'Market price of new shares after the spinoff' }),
    new_rate: Type.String({ description: 'Ratio of new shares received' }),
    new_symbol: Type.String({ description: 'Symbol of the new security' }),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    source_cusip: Type.String({ description: 'CUSIP of the parent security' }),
    source_isin: Type.Optional(Type.String({ description: 'ISIN of the parent security' })),
    source_price: Type.String({ description: 'Market price of parent shares before the spinoff' }),
    source_rate: Type.String({ description: 'Ratio of parent shares' }),
    source_symbol: Type.String({ description: 'Symbol of the parent security' }),
  },
  { ref: 'CommonSpinoffActivityV2' },
)

export type CommonSpinoffActivityV2 = Static<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    Type.Object({
      new_qty: Type.String({ description: 'The new quantity' }),
      source_qty: Type.String({ description: 'The source quantity' }),
    }),
  ],
  { ref: 'SpinoffActivityV2', description: 'Spinoff' },
)

export type SpinoffActivityV2 = Static<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = Type.Object(
  {
    acquiree_cusip: Type.String({ description: 'CUSIP of the acquiree' }),
    acquiree_isin: Type.Optional(Type.String({ description: 'ISIN of the acquiree' })),
    acquiree_rate: Type.Optional(Type.String({ description: 'Rate of the acquiree' })),
    acquiree_symbol: Type.String({ description: 'Symbol of the acquiree' }),
    acquirer_cusip: Type.Optional(Type.String({ description: 'CUSIP of the acquirer' })),
    acquirer_isin: Type.Optional(Type.String({ description: 'ISIN of the acquirer' })),
    acquirer_rate: Type.Optional(Type.String({ description: 'Rate of the acquirer' })),
    acquirer_symbol: Type.Optional(Type.String({ description: 'Symbol of the acquirer' })),
    effective_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'When the merger/acquisition becomes effective',
    }),
    payable_date: Type.String({ format: 'date', minLength: 1, description: 'The payable date' }),
  },
  { ref: 'CommonMAActivityV2' },
)

export type CommonMAActivityV2 = Static<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    Type.Object({
      acquiree_qty: Type.String({ description: 'Quantity of the acquiree' }),
      acquirer_qty: Type.Optional(Type.String({ description: 'Quantity of the acquirer' })),
      cash_payout: Type.Optional(Type.String({ description: 'The cash payout' })),
      cash_rate: Type.Optional(Type.String({ description: 'The cash rate' })),
    }),
  ],
  { ref: 'MAActivityV2', description: 'Merger and acquisition' },
)

export type MAActivityV2 = Static<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = Type.Object(
  {
    new_cusip: Type.String({ description: 'New CUSIP for the name change' }),
    new_symbol: Type.String({ description: 'New symbol for the name change' }),
    old_cusip: Type.String({ description: 'Old CUSIP for the name change' }),
    old_symbol: Type.String({ description: 'Old symbol for the name change' }),
  },
  { ref: 'CommonNCActivityV2' },
)

export type CommonNCActivityV2 = Static<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    Type.Object({ position_qty: Type.String({ description: 'The position quantity' }) }),
  ],
  { ref: 'NCActivityV2', description: 'Name change' },
)

export type NCActivityV2 = Static<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      ca_id: Type.String({
        format: 'uuid',
        description: 'The unique identifier for this corporate action',
      }),
      cash_payout: Type.String({ description: 'The cash payout' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: Type.String({ format: 'date', minLength: 1, description: 'The payment date' }),
      qty: Type.String({ description: 'Quantity for the redemption' }),
    }),
  ],
  { ref: 'FixedIncomeRedemptionActivityV2', description: 'Redemption' },
)

export type FixedIncomeRedemptionActivityV2 = Static<typeof FixedIncomeRedemptionActivityV2Schema>

export const FixedIncomeInterestTypeSchema = Type.Union(
  [Type.Literal('coupon'), Type.Literal('accrued')],
  {
    ref: 'FixedIncomeInterestType',
    description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
    examples: ['accrued'],
  },
)

export type FixedIncomeInterestType = Static<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = Type.Object(
  {
    accrued_interest_rate: Type.Optional(
      Type.String({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      }),
    ),
    cash_payout: Type.String({ description: 'The cash payout for this interest activity' }),
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: Type.String({
      description: 'The entitled quantity (principal / face amount)',
      examples: ['1000'],
    }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
      }),
    ),
    parent_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
      }),
    ),
    payment_date: Type.Optional(Type.String({ format: 'date', description: 'The payment date' })),
    price: Type.Optional(
      Type.String({ description: 'Call price used for accrued-interest-on-call variants' }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'Coupon rate amount (present for regular coupon payments)' }),
    ),
    record_date: Type.Optional(Type.String({ format: 'date', description: 'The record date' })),
  },
  {
    ref: 'CommonFixedIncomeInterestActivityV2',
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  },
)

export type CommonFixedIncomeInterestActivityV2 = Static<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = Type.Intersect(
  [CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema],
  { ref: 'FixedIncomeInterestActivityV2', description: 'Fixed income interest (INT/FI)' },
)

export type FixedIncomeInterestActivityV2 = Static<typeof FixedIncomeInterestActivityV2Schema>

export const CommonREOActivityV2Schema = Type.Object(
  {
    cash_payout: Type.Optional(Type.String({ description: 'Cash payout amount' })),
    cash_rate: Type.Optional(Type.String({ description: 'Cash rate per share' })),
    cusip: Type.Optional(Type.String({ description: 'CUSIP received on this stock leg' })),
    effective_date: Type.Optional(
      Type.String({ format: 'date', description: 'Effective date of the reorganization' }),
    ),
    isin: Type.Optional(Type.String({ description: 'ISIN received on this stock leg' })),
    new_rate: Type.Optional(Type.String({ description: 'New ratio for this stock leg' })),
    payable_date: Type.String({
      format: 'date',
      description: 'Payable date of the reorganization',
    }),
    qty: Type.Optional(Type.String({ description: 'Quantity received on this stock leg' })),
    removed_qty: Type.Optional(
      Type.String({ description: 'Positive quantity removed from the source position' }),
    ),
    source_cusip: Type.String({ description: 'CUSIP of the source security' }),
    source_isin: Type.Optional(Type.String({ description: 'ISIN of the source security' })),
    source_qty: Type.Optional(Type.String({ description: 'Source position quantity' })),
    source_rate: Type.Optional(Type.String({ description: 'Source ratio for this stock leg' })),
    source_symbol: Type.String({
      description: 'Symbol of the source security',
      examples: ['CEPT'],
    }),
    symbol: Type.Optional(
      Type.String({ description: 'Symbol received on this stock leg', examples: ['SECZ'] }),
    ),
  },
  {
    ref: 'CommonREOActivityV2',
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  },
)

export type CommonREOActivityV2 = Static<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = Type.Intersect(
  [CommonCaActivityV2Schema, CommonREOActivityV2Schema],
  { ref: 'REOActivityV2', description: 'Reorganization (REO)' },
)

export type REOActivityV2 = Static<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      expiration_date: Type.Optional(
        Type.String({
          format: 'date',
          description: 'The expiration date for the rights distribution',
        }),
      ),
      new_cusip: Type.String({ description: 'The new CUSIP' }),
      new_qty: Type.String({ description: 'The new quantity' }),
      new_symbol: Type.String({ description: 'The new symbol' }),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'The rate for the rights distribution' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      source_cusip: Type.String({ description: 'The source CUSIP' }),
      source_qty: Type.String({ description: 'The source quantity' }),
      source_symbol: Type.String({ description: 'The source symbol' }),
    }),
  ],
  { ref: 'RightsDistributionActivityV2', description: 'Rights distribution' },
)

export type RightsDistributionActivityV2 = Static<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = Type.Object(
  {
    new_cusip: Type.Optional(Type.String({ description: 'CUSIP of the new security' })),
    new_symbol: Type.Optional(Type.String({ description: 'Symbol of the new security' })),
    source_cusip: Type.String({ description: 'CUSIP of the parent security' }),
    source_symbol: Type.String({ description: 'Symbol of the parent security' }),
  },
  { ref: 'CommonVOFSubtypeActivityV2' },
)

export type CommonVOFSubtypeActivityV2 = Static<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'RightsSubscriptionElectionActivityV2' },
)

export type RightsSubscriptionElectionActivityV2 = Static<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'TenderOfferActivityV2' },
)

export type TenderOfferActivityV2 = Static<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'ExchangeOfferActivityV2' },
)

export type ExchangeOfferActivityV2 = Static<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'WarrantExerciseElectionActivityV2' },
)

export type WarrantExerciseElectionActivityV2 = Static<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      removed_qty: Type.String({ description: 'The removed quantity' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'WRMActivityV2', description: 'Worthless Removal' },
)

export type WRMActivityV2 = Static<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      new_contract_symbol: Type.String({ description: 'The new contract symbol' }),
      new_qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        }),
      ),
      old_contract_symbol: Type.String({ description: 'The old contract symbol' }),
      old_qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        }),
      ),
      qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
        }),
      ),
    }),
  ],
  { ref: 'CommonOPCAActivityV2' },
)

export type CommonOPCAActivityV2 = Static<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema],
  {
    ref: 'OpcaCDIVActivityV2',
    description: 'Options corporate action of cash dividend or return of capital',
  },
)

export type OpcaCDIVActivityV2 = Static<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema],
  { ref: 'OpcaSDIVActivityV2', description: 'Options corporate action of stock dividend' },
)

export type OpcaSDIVActivityV2 = Static<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonMAActivityV2Schema],
  { ref: 'OpcaMAActivityV2', description: 'Options corporate action of Mergers & Acquisitions' },
)

export type OpcaMAActivityV2 = Static<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonNCActivityV2Schema],
  { ref: 'OpcaNCActivityV2', description: 'Options corporate action of name changes' },
)

export type OpcaNCActivityV2 = Static<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema],
  { ref: 'OpcaSPINActivityV2', description: 'Options corporate action of spin-offs' },
)

export type OpcaSPINActivityV2 = Static<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      due_bill_redemption_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills related to the split are redeemed',
        }),
      ),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'OpcaFSPLITActivityV2', description: 'Options corporate action of forward-splits' },
)

export type OpcaFSPLITActivityV2 = Static<typeof OpcaFSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      alternate_cusip: Type.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_rate: Type.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: Type.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'When the unit split becomes effective',
      }),
      new_symbol: Type.String({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: Type.String({
        description: 'The old symbol of the security involved with the activity',
      }),
    }),
  ],
  { ref: 'OpcaUSPLITActivityV2', description: 'Options corporate action of unit-splits' },
)

export type OpcaUSPLITActivityV2 = Static<typeof OpcaUSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      new_symbol: Type.Optional(
        Type.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'OpcaRSPLITActivityV2', description: 'Options corporate action of reverse-splits' },
)

export type OpcaRSPLITActivityV2 = Static<typeof OpcaRSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the underlying security' }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for the underlying capital gains distribution',
        }),
      ),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the underlying security, when applicable' }),
      ),
      long_term_rate: Type.Optional(
        Type.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for the underlying capital gains distribution',
        }),
      ),
      rate: Type.String({
        description:
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for the underlying capital gains distribution',
        }),
      ),
      short_term_rate: Type.Optional(
        Type.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the underlying security' }),
    }),
  ],
  {
    ref: 'OpcaCGDActivityV2',
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  },
)

export type OpcaCGDActivityV2 = Static<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object(
      {
        contract_symbol: Type.Optional(
          Type.String({
            description: 'The contract symbol of the security involved with the activity',
          }),
        ),
        cusip: Type.Optional(
          Type.String({ description: 'The CUSIP of the security involved with the activity' }),
        ),
        symbol: Type.Optional(
          Type.String({ description: 'The symbol of the security involved with the activity' }),
        ),
        group_id: Type.Unknown(),
      },
      { description: 'Shared fields for option-related non-trade activity records.' },
    ),
  ],
  { ref: 'CommonOptionsActivityV2' },
)

export type CommonOptionsActivityV2 = Static<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPASNActivityV2', description: 'Option assignment' },
)

export type OPASNActivityV2 = Static<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPEXCActivityV2', description: 'Option exercise' },
)

export type OPEXCActivityV2 = Static<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPEXPActivityV2', description: 'Option expiry' },
)

export type OPEXPActivityV2 = Static<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  {
    ref: 'OPTRDActivityV2',
    description: 'Trading activity that is paired with the assignment/exercise',
  },
)

export type OPTRDActivityV2 = Static<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPCSHActivityV2', description: 'Option cash deliverable for non-standard contracts' },
)

export type OPCSHActivityV2 = Static<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      contra: Type.String({ description: 'Contra for the transfer' }),
      external_id: Type.String({ description: 'External ID of the transfer' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'FOPTActivityV2', description: 'Free-of-payment (FOP) transfers' },
)

export type FOPTActivityV2 = Static<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: Type.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
      tax_country: Type.Optional(
        Type.String({
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          examples: ['THA'],
        }),
      ),
      tax_rate: Type.Optional(
        Type.String({
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          examples: ['0.15'],
        }),
      ),
    }),
  ],
  { ref: 'DIVNRAActivityV2', description: 'Dividend withholding for non resident aliens' },
)

export type DIVNRAActivityV2 = Static<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      parent_id: Type.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    ref: 'DIVWHActivityV2',
    description: 'Dividend tax withholding (e.g. foreign withholding on global securities)',
  },
)

export type DIVWHActivityV2 = Static<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      journal_id: Type.Optional(Type.String({ format: 'uuid', description: "The journal's ID" })),
    }),
  ],
  {
    ref: 'CommonJournalActivityV2',
    description: 'Shared fields for journal non-trade activity records.',
  },
)

export type CommonJournalActivityV2 = Static<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = Type.Intersect(
  [
    CommonJournalActivityV2Schema,
    Type.Object({
      issuer: Type.Optional(
        Type.String({
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          examples: ['xstocks'],
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'JNLSActivityV2', description: 'Journal entry (stock)' },
)

export type JNLSActivityV2 = Static<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = Type.Intersect(
  [CommonJournalActivityV2Schema, Type.Object({})],
  { ref: 'JNLCActivityV2', description: 'Journal entry (cash)' },
)

export type JNLCActivityV2 = Static<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      bank_transaction_id: Type.Optional(
        Type.String({ format: 'uuid', description: "The bank transaction's ID" }),
      ),
    }),
  ],
  { ref: 'CSWActivityV2', description: 'Cash withdrawal' },
)

export type CSWActivityV2 = Static<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      execution_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      order_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      parent_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        }),
      ),
      swap_rate: Type.Optional(
        Type.String({
          description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
        }),
      ),
    }),
  ],
  { ref: 'FEEActivityV2', description: 'Fee' },
)

export type FEEActivityV2 = Static<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({ transfer_id: Type.String({ format: 'uuid', description: "The transfer's ID" }) }),
  ],
  { ref: 'MEMActivityV2', description: 'Instant funding memopost' },
)

export type MEMActivityV2 = Static<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      symbol: Type.String({
        description: 'The symbol of the asset involved with the on chain transaction',
      }),
      transfer_id: Type.String({
        format: 'uuid',
        description: 'The transfer ID of the associated deposit or withdrawal',
      }),
    }),
  ],
  {
    ref: 'OCTActivityV2',
    description: 'On chain transaction (blockchain deposit/withdrawal)',
    examples: [
      {
        symbol: 'USDCUSD',
        system_date: '2026-07-31',
        transfer_id: '08d7a129-bd3e-4480-94ff-1a7288166845',
      },
    ],
  },
)

export type OCTActivityV2 = Static<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      order_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Order ID of the conversion, when the activity has one.',
        }),
      ),
      swap_rate: Type.Optional(
        Type.String({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        }),
      ),
    }),
  ],
  { ref: 'FXTRDActivityV2', description: 'Currency conversion.' },
)

export type FXTRDActivityV2 = Static<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = Type.Union(
  [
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
  ],
  { ref: 'ActivityV2DetailNTA' },
)

export type ActivityV2DetailNTA = Static<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = Type.Intersect(
  [
    ActivityEventV2CommonFieldsSchema,
    Type.Object({ details: Type.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ],
  {
    ref: 'ActivityEventV2',
    description: 'Represents an account activity, sent over the Event Streaming API.',
  },
)

export type ActivityEventV2 = Static<typeof ActivityEventV2Schema>

export const ActivitySubTypeSchema = Type.String({
  ref: 'ActivitySubType',
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export type ActivitySubType = Static<typeof ActivitySubTypeSchema>

export const ActivityTypeSchema = Type.Union(
  [
    Type.Literal('FILL'),
    Type.Literal('ACATC'),
    Type.Literal('ACATS'),
    Type.Literal('ALLOC'),
    Type.Literal('CFEE'),
    Type.Literal('CGD'),
    Type.Literal('CIL'),
    Type.Literal('CORR'),
    Type.Literal('CSD'),
    Type.Literal('CSR'),
    Type.Literal('CSW'),
    Type.Literal('DIV'),
    Type.Literal('DIVCGL'),
    Type.Literal('DIVCGS'),
    Type.Literal('DIVFEE'),
    Type.Literal('DIVFT'),
    Type.Literal('DIVNRA'),
    Type.Literal('DIVROC'),
    Type.Literal('DIVTW'),
    Type.Literal('DIVTXEX'),
    Type.Literal('DIVWH'),
    Type.Literal('DTCS'),
    Type.Literal('DVF'),
    Type.Literal('ECEXP'),
    Type.Literal('EXTRD'),
    Type.Literal('FEE'),
    Type.Literal('FIMAT'),
    Type.Literal('FXCNV'),
    Type.Literal('FXTRD'),
    Type.Literal('INT'),
    Type.Literal('INTNRA'),
    Type.Literal('INTTW'),
    Type.Literal('INVPNL'),
    Type.Literal('JNL'),
    Type.Literal('JNLC'),
    Type.Literal('JNLS'),
    Type.Literal('MA'),
    Type.Literal('MEM'),
    Type.Literal('NC'),
    Type.Literal('OPASN'),
    Type.Literal('OPCA'),
    Type.Literal('OPCSH'),
    Type.Literal('OPEXC'),
    Type.Literal('OPEXP'),
    Type.Literal('OPTRD'),
    Type.Literal('PTC'),
    Type.Literal('PTR'),
    Type.Literal('REO'),
    Type.Literal('REORG'),
    Type.Literal('SC'),
    Type.Literal('SEG'),
    Type.Literal('SPIN'),
    Type.Literal('SPLIT'),
    Type.Literal('SSO'),
    Type.Literal('SSP'),
    Type.Literal('SUB'),
    Type.Literal('VOF'),
    Type.Literal('WH'),
    Type.Literal('FOPT'),
    Type.Literal('OCT'),
  ],
  {
    ref: 'ActivityType',
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
    examples: ['FILL'],
  },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const ActivityTypeFilterSchema = Type.Union(
  [
    Type.Literal('ACATC'),
    Type.Literal('ACATS'),
    Type.Literal('ALLOC'),
    Type.Literal('CFEE'),
    Type.Literal('CGD'),
    Type.Literal('CIL'),
    Type.Literal('CSD'),
    Type.Literal('CSR'),
    Type.Literal('CSW'),
    Type.Literal('DIV'),
    Type.Literal('DIVCGL'),
    Type.Literal('DIVCGS'),
    Type.Literal('DIVFEE'),
    Type.Literal('DIVFT'),
    Type.Literal('DIVNRA'),
    Type.Literal('DIVROC'),
    Type.Literal('DIVTW'),
    Type.Literal('DIVTXEX'),
    Type.Literal('DIVWH'),
    Type.Literal('DVF'),
    Type.Literal('ECEXP'),
    Type.Literal('EXTRD'),
    Type.Literal('FEE'),
    Type.Literal('FIMAT'),
    Type.Literal('FXCNV'),
    Type.Literal('FXTRD'),
    Type.Literal('INT'),
    Type.Literal('INTNRA'),
    Type.Literal('INTTW'),
    Type.Literal('INVPNL'),
    Type.Literal('JNL'),
    Type.Literal('JNLC'),
    Type.Literal('JNLS'),
    Type.Literal('MA'),
    Type.Literal('MEM'),
    Type.Literal('NC'),
    Type.Literal('OCT'),
    Type.Literal('OPASN'),
    Type.Literal('OPCA'),
    Type.Literal('OPCSH'),
    Type.Literal('OPEXC'),
    Type.Literal('OPEXP'),
    Type.Literal('OPTRD'),
    Type.Literal('PTC'),
    Type.Literal('PTR'),
    Type.Literal('REO'),
    Type.Literal('REORG'),
    Type.Literal('SC'),
    Type.Literal('SPIN'),
    Type.Literal('SPLIT'),
    Type.Literal('SUB'),
    Type.Literal('SWP'),
    Type.Literal('TRD'),
    Type.Literal('VOF'),
    Type.Literal('WH'),
    Type.Literal('FOPT'),
    Type.Literal('FILL'),
    Type.Literal('MISC'),
    Type.Literal('TRANS'),
  ],
  {
    ref: 'ActivityTypeFilter',
    description:
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  },
)

export type ActivityTypeFilter = Static<typeof ActivityTypeFilterSchema>

export const AddAssetToWatchlistRequestSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description:
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        examples: ['AAPL'],
      }),
    ),
  },
  {
    ref: 'AddAssetToWatchlistRequest',
    description: 'Request format used for appending an asset to an existing watchlist.',
  },
)

export type AddAssetToWatchlistRequest = Static<typeof AddAssetToWatchlistRequestSchema>

export const AdvancedInstructionsSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union([Type.Literal('DMA'), Type.Literal('TWAP'), Type.Literal('VWAP')], {
        description: 'The advanced routing algorithm to use for the order',
        examples: ['DMA'],
      }),
    ),
    destination: Type.Optional(
      Type.Union(
        [
          Type.Literal('NYSE'),
          Type.Literal('NASDAQ'),
          Type.Literal('ARCA'),
          Type.Literal('IEX'),
          Type.Literal('MEMX'),
        ],
        { description: 'Target exchange for order execution', examples: ['NYSE'] },
      ),
    ),
    display_qty: Type.Optional(
      Type.String({
        description:
          'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
        examples: ['100'],
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the algorithm is to be done executing. Must be within current market trading hours',
        examples: ['2025-07-21T15:30:00-04:00'],
      }),
    ),
    max_percentage: Type.Optional(
      Type.String({
        description:
          "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
        examples: ['0.314'],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the algorithm is to start executing. Must be within current market trading hours',
        examples: ['2025-07-21T09:30:00-04:00'],
      }),
    ),
  },
  {
    ref: 'AdvancedInstructions',
    description:
      'Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router',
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
  },
)

export type AdvancedInstructions = Static<typeof AdvancedInstructionsSchema>

export const AssetAttributeSchema = Type.Union(
  [
    Type.Literal('ptp_no_exception'),
    Type.Literal('ptp_with_exception'),
    Type.Literal('ipo'),
    Type.Literal('has_options'),
    Type.Literal('options_late_close'),
    Type.Literal('fractional_eh_enabled'),
    Type.Literal('overnight_tradable'),
    Type.Literal('overnight_halted'),
  ],
  {
    ref: 'AssetAttribute',
    description:
      "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
    examples: ['ptp_no_exception'],
  },
)

export type AssetAttribute = Static<typeof AssetAttributeSchema>

export const AssetClassSchema = Type.Union(
  [
    Type.Literal('us_equity'),
    Type.Literal('us_option'),
    Type.Literal('crypto'),
    Type.Literal('crypto_perp'),
    Type.Literal('treasury'),
    Type.Literal('corporate'),
    Type.Literal('global_equity'),
    Type.Literal('us_index'),
    Type.Literal('us_equity_chain'),
    Type.Literal('ipo'),
  ],
  {
    ref: 'AssetClass',
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
    examples: ['us_equity'],
  },
)

export type AssetClass = Static<typeof AssetClassSchema>

export const ExchangeSchema = Type.Union(
  [
    Type.Literal('AMEX'),
    Type.Literal('ARCA'),
    Type.Literal('BATS'),
    Type.Literal('NYSE'),
    Type.Literal('NASDAQ'),
    Type.Literal('NYSEARCA'),
    Type.Literal('OTC'),
    Type.Literal('CRYPTO'),
    Type.Literal('TXSE'),
    Type.Literal('ERSX'),
    Type.Literal('CRXL'),
    Type.Literal('ASCX'),
    Type.Literal('INDEX'),
    Type.Literal(''),
  ],
  {
    ref: 'Exchange',
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    examples: ['NYSE'],
  },
)

export type Exchange = Static<typeof ExchangeSchema>

export const AssetsSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(AssetAttributeSchema, { examples: [['ptp_no_exception', 'ipo']] }),
    ),
    borrow_status: Type.Optional(
      Type.Union([Type.Literal('easy_to_borrow'), Type.Literal('hard_to_borrow')], {
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        examples: ['easy_to_borrow'],
      }),
    ),
    class: AssetClassSchema,
    cusip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
          examples: ['987654321'],
        }),
        Type.Null(),
      ]),
    ),
    exchange: ExchangeSchema,
    fractionable: Type.Boolean({ description: 'Asset is fractionable or not' }),
    id: Type.String({
      format: 'uuid',
      description:
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
    }),
    maintenance_margin_requirement: Type.Optional(
      Type.Number({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      }),
    ),
    margin_requirement_long: Type.Optional(
      Type.String({
        description:
          "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
        examples: ['100'],
      }),
    ),
    margin_requirement_short: Type.Optional(
      Type.String({
        description:
          "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
        examples: ['30'],
      }),
    ),
    marginable: Type.Boolean({ description: 'Asset is marginable or not' }),
    min_order_size: Type.Optional(
      Type.String({ description: 'Minimum order size. Field available for crypto only.' }),
    ),
    min_trade_increment: Type.Optional(
      Type.String({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      }),
    ),
    name: Type.String({ minLength: 1, description: 'The official name of the asset' }),
    price_increment: Type.Optional(
      Type.String({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      }),
    ),
    shortable: Type.Boolean({ description: 'Asset is shortable or not' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'active or inactive',
      examples: ['active'],
    }),
    symbol: Type.String({ description: 'The symbol of the asset', examples: ['AAPL'] }),
    tradable: Type.Boolean({ description: 'Asset is tradable on Alpaca or not' }),
  },
  {
    ref: 'Assets',
    description:
      'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false.\n',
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
  },
)

export type Assets = Static<typeof AssetsSchema>

export const CanceledOrderResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'orderId' })),
    status: Type.Optional(Type.Integer({ description: 'http response code', examples: [200] })),
  },
  {
    ref: 'CanceledOrderResponse',
    description: 'Represents the result of a request to cancel and order',
    examples: [{ id: 'd56ba3ea-6d04-48ce-8175-817e242ee608', status: 200 }],
  },
)

export type CanceledOrderResponse = Static<typeof CanceledOrderResponseSchema>

export const ClosePositionErrorSchema = Type.Object(
  {
    available: Type.Optional(
      Type.String({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: Type.Integer({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: Type.Optional(
      Type.String({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: Type.Optional(
      Type.String({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: Type.Optional(
      Type.String({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: Type.String({ description: 'Human-readable reason for the rejection.' }),
    symbol: Type.Optional(
      Type.String({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  },
  {
    ref: 'ClosePositionError',
    additionalProperties: Type.String(),
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  },
)

export type ClosePositionError = Static<typeof ClosePositionErrorSchema>

export const CorporateActionCaTypeSchema = Type.Union(
  [
    Type.Literal('Spinoff'),
    Type.Literal('Merger'),
    Type.Literal('Split'),
    Type.Literal('Reorg'),
    Type.Literal('Dividend'),
  ],
  {
    ref: 'CorporateActionCaType',
    description: 'The type of corporate action.',
    examples: ['Dividend'],
  },
)

export type CorporateActionCaType = Static<typeof CorporateActionCaTypeSchema>

export const CorporateAnnouncementSchema = Type.Object(
  {
    ca_sub_type: Type.Optional(Type.String()),
    ca_type: Type.Optional(CorporateActionCaTypeSchema),
    cash: Type.Optional(Type.String()),
    corporate_action_id: Type.Optional(Type.String()),
    declaration_date: Type.Optional(Type.String({ format: 'date' })),
    effective_date: Type.Optional(Type.String({ format: 'date' })),
    ex_date: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Optional(Type.String()),
    initiating_original_cusip: Type.Optional(Type.String()),
    initiating_symbol: Type.Optional(Type.String()),
    new_rate: Type.Optional(Type.String()),
    old_rate: Type.Optional(Type.String()),
    payable_date: Type.Optional(Type.String({ format: 'date' })),
    record_date: Type.Optional(Type.String({ format: 'date' })),
    target_original_cusip: Type.Optional(Type.String()),
    target_symbol: Type.Optional(Type.String()),
  },
  {
    ref: 'CorporateAnnouncement',
    description: 'A corporate action announcement.',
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
  },
)

export type CorporateAnnouncement = Static<typeof CorporateAnnouncementSchema>

export const CreateLocateRequestSchema = Type.Object(
  {
    all_or_none: Type.Optional(
      Type.Boolean({
        description: 'Reject the locate unless the full requested quantity is available.',
        examples: [false],
        default: false,
      }),
    ),
    limit_price: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
          examples: ['0.05'],
        }),
        Type.Null(),
      ]),
    ),
    qty: Type.Integer({
      minimum: 1,
      description:
        'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
      examples: [100],
    }),
    symbol: Type.String({ description: 'Stock symbol.', examples: ['TSLA'] }),
  },
  {
    ref: 'CreateLocateRequest',
    description: 'Request to locate shares for a short sale.',
    examples: [{ all_or_none: false, limit_price: '0.05', qty: 100, symbol: 'TSLA' }],
  },
)

export type CreateLocateRequest = Static<typeof CreateLocateRequestSchema>

export const PositionIntentSchema = Type.Union(
  [
    Type.Literal('buy_to_open'),
    Type.Literal('buy_to_close'),
    Type.Literal('sell_to_open'),
    Type.Literal('sell_to_close'),
  ],
  {
    ref: 'PositionIntent',
    description: 'Represents the desired position strategy.',
    examples: ['buy_to_open'],
  },
)

export type PositionIntent = Static<typeof PositionIntentSchema>

export const OrderSideSchema = Type.Union([Type.Literal('buy'), Type.Literal('sell')], {
  ref: 'OrderSide',
  description:
    'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
  examples: ['buy'],
})

export type OrderSide = Static<typeof OrderSideSchema>

export const MLegOrderLegSchema = Type.Object(
  {
    position_intent: Type.Optional(PositionIntentSchema),
    ratio_qty: Type.String({
      description:
        'proportional quantity of this leg in relation to the overall multi-leg order qty',
    }),
    side: Type.Optional(OrderSideSchema),
    symbol: Type.String({ description: 'symbol or asset ID to identify the asset to trade' }),
  },
  {
    ref: 'MLegOrderLeg',
    description: 'Represents an individual leg of a multi-leg options order.',
  },
)

export type MLegOrderLeg = Static<typeof MLegOrderLegSchema>

export const OrderClassSchema = Type.Union(
  [
    Type.Literal('simple'),
    Type.Literal('bracket'),
    Type.Literal('oco'),
    Type.Literal('oto'),
    Type.Literal('mleg'),
    Type.Literal(''),
  ],
  {
    ref: 'OrderClass',
    description:
      'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
    examples: ['bracket'],
  },
)

export type OrderClass = Static<typeof OrderClassSchema>

export const TimeInForceSchema = Type.Union(
  [
    Type.Literal('day'),
    Type.Literal('gtc'),
    Type.Literal('opg'),
    Type.Literal('cls'),
    Type.Literal('ioc'),
    Type.Literal('fok'),
  ],
  {
    ref: 'TimeInForce',
    description:
      'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
    examples: ['day'],
  },
)

export type TimeInForce = Static<typeof TimeInForceSchema>

export const OrderTypeSchema = Type.Union(
  [
    Type.Literal('market'),
    Type.Literal('limit'),
    Type.Literal('stop'),
    Type.Literal('stop_limit'),
    Type.Literal('trailing_stop'),
  ],
  {
    ref: 'OrderType',
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    examples: ['market'],
  },
)

export type OrderType = Static<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = Type.Object(
  {
    advanced_instructions: Type.Optional(AdvancedInstructionsSchema),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
        examples: ['5680c4bc-9ac1-4a12-a44c-df427ba53032'],
      }),
    ),
    extended_hours: Type.Optional(
      Type.Boolean({
        description:
          '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
        examples: [false],
      }),
    ),
    legs: Type.Optional(
      Type.Array(MLegOrderLegSchema, {
        maxItems: 4,
        description: 'list of order legs (<= 4)',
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
    limit_price: Type.Optional(
      Type.String({
        description:
          'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
        examples: ['150'],
      }),
    ),
    notional: Type.Optional(
      Type.String({
        description:
          'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
        examples: ['500'],
      }),
    ),
    order_class: Type.Optional(OrderClassSchema),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Optional(
      Type.String({
        description:
          'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
        examples: ['2'],
      }),
    ),
    side: Type.Optional(OrderSideSchema),
    stop_loss: Type.Optional(
      Type.Object(
        {
          limit_price: Type.Optional(Type.String({ examples: ['3.14'] })),
          stop_price: Type.Optional(Type.String({ examples: ['3.14'] })),
        },
        { description: 'Takes in string/number values for stop_price and limit_price' },
      ),
    ),
    stop_price: Type.Optional(
      Type.String({ description: 'required if type is `stop` or `stop_limit`', examples: ['140'] }),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
        examples: ['AAPL'],
      }),
    ),
    take_profit: Type.Optional(
      Type.Object(
        { limit_price: Type.Optional(Type.String({ examples: ['3.14'] })) },
        { description: 'Takes in a string/number value for limit_price' },
      ),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: Type.Optional(
      Type.String({
        description: 'this or `trail_price` is required if type is `trailing_stop`',
        examples: ['1.5'],
      }),
    ),
    trail_price: Type.Optional(
      Type.String({
        description: 'this or `trail_percent` is required if type is `trailing_stop`',
        examples: ['1.00'],
      }),
    ),
    type: OrderTypeSchema,
  },
  { ref: 'CreateOrderRequest', description: 'Represents a request to create an order.' },
)

export type CreateOrderRequest = Static<typeof CreateOrderRequestSchema>

export const CreateWatchlistRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The watchlist name.', examples: ['Tech Stocks'] }),
    symbols: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        examples: [['AAPL', 'TSLA', 'AAPL250620C00100000']],
      }),
    ),
  },
  {
    ref: 'CreateWatchlistRequest',
    description: 'Request format used for creating a new watchlist with a set of assets and name.',
  },
)

export type CreateWatchlistRequest = Static<typeof CreateWatchlistRequestSchema>

export const CryptoChainSchema = Type.Union(
  [
    Type.Literal('SOL'),
    Type.Literal('ETH'),
    Type.Literal('BTC'),
    Type.Literal('XRP'),
    Type.Literal('ARB'),
  ],
  {
    ref: 'CryptoChain',
    description: 'Chain identifier for multi-chain crypto assets.',
    examples: ['ETH'],
  },
)

export type CryptoChain = Static<typeof CryptoChainSchema>

export const TravelRuleManualEntrySchema = Type.Object(
  {
    vasp_name: Type.String({
      description: 'The name of the receiving exchange.',
      examples: ['Alpaca'],
    }),
    vasp_website: Type.String({
      format: 'uri',
      description: "The receiving exchange's website.",
      examples: ['https://alpaca.markets'],
    }),
  },
  {
    ref: 'TravelRuleManualEntry',
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  },
)

export type TravelRuleManualEntry = Static<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = Type.Object(
  {
    beneficiary_country_of_residence: Type.Optional(
      Type.String({
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
        examples: ['US'],
      }),
    ),
    beneficiary_entity_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's legal entity name (required for legal entities)",
        examples: ['Alpaca Crypto LLC'],
      }),
    ),
    beneficiary_family_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's last name (required for natural persons)",
        examples: ['Doe'],
      }),
    ),
    beneficiary_geographic_address_building_number: Type.Optional(
      Type.String({
        description: "Building number in the beneficiary's geographic address.",
        examples: ['1'],
      }),
    ),
    beneficiary_geographic_address_country: Type.Optional(
      Type.String({
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        examples: ['US'],
      }),
    ),
    beneficiary_geographic_address_post_code: Type.Optional(
      Type.String({
        description: "Postal code in the beneficiary's geographic address.",
        examples: ['10001'],
      }),
    ),
    beneficiary_geographic_address_street_name: Type.Optional(
      Type.String({
        description: "Street name in the beneficiary's geographic address.",
        examples: ['Main Street'],
      }),
    ),
    beneficiary_geographic_address_town_name: Type.Optional(
      Type.String({
        description: "Town or city in the beneficiary's geographic address.",
        examples: ['New York'],
      }),
    ),
    beneficiary_given_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's first name (required for natural persons)",
        examples: ['John'],
      }),
    ),
    beneficiary_is_self_hosted: Type.Optional(
      Type.Boolean({
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
        examples: [true],
      }),
    ),
    beneficiary_manual_entry: Type.Optional(TravelRuleManualEntrySchema),
    beneficiary_vasp_id: Type.Optional(
      Type.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      }),
    ),
  },
  {
    ref: 'TravelRuleInfo',
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  },
)

export type TravelRuleInfo = Static<typeof TravelRuleInfoSchema>

export const CreateWhitelistedAddressRequestSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'The address to be whitelisted',
        examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
      }),
    ),
    asset: Type.Optional(
      Type.String({
        description: 'Symbol of underlying asset for the whitelisted address',
        examples: ['USDT'],
      }),
    ),
    chain: Type.Optional(CryptoChainSchema),
    travel_rule_info: Type.Optional(TravelRuleInfoSchema),
  },
  {
    ref: 'CreateWhitelistedAddressRequest',
    description: 'Request format used for whitelisting a crypto address for transfers.',
  },
)

export type CreateWhitelistedAddressRequest = Static<typeof CreateWhitelistedAddressRequestSchema>

export const TransferDirectionSchema = Type.Union(
  [Type.Literal('INCOMING'), Type.Literal('OUTGOING')],
  { ref: 'TransferDirection', examples: ['INCOMING'] },
)

export type TransferDirection = Static<typeof TransferDirectionSchema>

export const CryptoTransferStatusSchema = Type.Union(
  [Type.Literal('PROCESSING'), Type.Literal('FAILED'), Type.Literal('COMPLETE')],
  { ref: 'CryptoTransferStatus', examples: ['PROCESSING'] },
)

export type CryptoTransferStatus = Static<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({ description: 'Amount of transfer denominated in the underlying crypto asset' }),
    ),
    asset: Type.Optional(
      Type.String({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
    ),
    chain: Type.Optional(Type.String({ description: 'Underlying network for given transfer' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when transfer was created' }),
    ),
    direction: Type.Optional(TransferDirectionSchema),
    fees: Type.Optional(Type.String()),
    from_address: Type.Optional(
      Type.String({ description: 'Originating address of the transfer' }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The crypto transfer ID' })),
    network_fee: Type.Optional(Type.String()),
    status: Type.Optional(CryptoTransferStatusSchema),
    to_address: Type.Optional(Type.String({ description: 'Destination address of the transfer' })),
    tx_hash: Type.Optional(
      Type.String({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' }),
    ),
    usd_value: Type.Optional(
      Type.String({ description: 'Equivalent USD value at time of transfer' }),
    ),
  },
  {
    ref: 'CryptoTransfer',
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  },
)

export type CryptoTransfer = Static<typeof CryptoTransferSchema>

export const CryptoWalletSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    chain: Type.Optional(Type.String()),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp (RFC3339) of account creation.' }),
    ),
  },
  { ref: 'CryptoWallet' },
)

export type CryptoWallet = Static<typeof CryptoWalletSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Number({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
    message: Type.String({ description: 'Human-readable reason for the rejection.' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Internal Server Error'] })) },
  { ref: 'ErrorResponse', description: 'API error response.' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ExchangeForPositionSchema = Type.Union(
  [
    Type.Literal('AMEX'),
    Type.Literal('ARCA'),
    Type.Literal('BATS'),
    Type.Literal('NYSE'),
    Type.Literal('NASDAQ'),
    Type.Literal('NYSEARCA'),
    Type.Literal('OTC'),
    Type.Literal('CRYPTO'),
    Type.Literal('TXSE'),
    Type.Literal('ERSX'),
    Type.Literal('CRXL'),
    Type.Literal('ASCX'),
    Type.Literal('INDEX'),
    Type.Literal(''),
  ],
  {
    ref: 'ExchangeForPosition',
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
    examples: ['NYSE'],
  },
)

export type ExchangeForPosition = Static<typeof ExchangeForPositionSchema>

export const LocateQuoteErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('symbol_not_found'),
        Type.Literal('easy_to_borrow'),
        Type.Literal('threshold_security'),
        Type.Literal('corporate_action'),
        Type.Literal('quote_unavailable'),
      ],
      { description: 'Error code.', examples: ['symbol_not_found'] },
    ),
    message: Type.String({ description: 'Error message.', examples: ['symbol not found'] }),
    symbol: Type.String({
      description: 'Requested stock symbol that could not be quoted.',
      examples: ['FB'],
    }),
  },
  {
    ref: 'LocateQuoteError',
    description: 'Error returned for a symbol that could not be quoted.',
    examples: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
  },
)

export type LocateQuoteError = Static<typeof LocateQuoteErrorSchema>

export const LocateQuoteSchema = Type.Object(
  {
    available_qty: Type.Integer({ description: 'Available locate quantity.', examples: [1000] }),
    price: Type.Optional(
      Type.String({
        description: 'Locate fee per share. Omitted when no quantity is available.',
        examples: ['0.0123'],
      }),
    ),
    quoted_at: Type.String({
      format: 'date-time',
      description: 'Time when the quote was issued.',
      examples: ['2026-01-02T15:04:05Z'],
    }),
    symbol: Type.String({ description: 'Stock symbol.', examples: ['TSLA'] }),
  },
  {
    ref: 'LocateQuote',
    description: 'Current locate pricing and availability for a symbol.',
    examples: [
      { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
    ],
  },
)

export type LocateQuote = Static<typeof LocateQuoteSchema>

export const ListLocateQuotesResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(LocateQuoteErrorSchema, { description: 'Symbols that could not be quoted.' }),
    ),
    quotes: Type.Array(LocateQuoteSchema, {
      description: 'Locate quotes returned for requested symbols.',
    }),
  },
  {
    ref: 'ListLocateQuotesResponse',
    description: 'Response to a successful request for locate quotes.',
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
  },
)

export type ListLocateQuotesResponse = Static<typeof ListLocateQuotesResponseSchema>

export const LocateStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('expired'), Type.Literal('rejected')],
  { ref: 'LocateStatus', description: 'Locate status.', examples: ['active'] },
)

export type LocateStatus = Static<typeof LocateStatusSchema>

export const LocateSchema = Type.Object(
  {
    all_or_none: Type.Boolean({
      description: 'Whether the request required the full quantity.',
      examples: [false],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Time when the locate was created.',
      examples: ['2026-01-02T15:04:05Z'],
    }),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time when the active locate expires. Omitted when rejected.',
          examples: ['2026-01-03T01:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Locate ID.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    limit_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Maximum acceptable fee per share from the request.',
          examples: ['0.05'],
        }),
        Type.Null(),
      ]),
    ),
    located_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Locate fee per share in USD. Omitted when rejected.',
          examples: ['0.05'],
        }),
        Type.Null(),
      ]),
    ),
    located_qty: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of shares located. Omitted when rejected.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    rejection_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Machine-readable rejection reason.',
          examples: ['inventory_unavailable'],
        }),
        Type.Null(),
      ]),
    ),
    requested_qty: Type.Integer({ description: 'Number of shares requested.', examples: [100] }),
    status: LocateStatusSchema,
    symbol: Type.String({ description: 'Stock symbol.', examples: ['TSLA'] }),
    total_fee: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Total locate fee in USD. Omitted when rejected.',
          examples: ['5.00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Locate',
    description: 'A locate request and its current lifecycle status.',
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
  },
)

export type Locate = Static<typeof LocateSchema>

export const ListLocatesResponseSchema = Type.Object(
  {
    locates: Type.Array(LocateSchema, { description: 'Locates matching the filter criteria.' }),
    next_page_token: Type.Union([
      Type.String({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ListLocatesResponse',
    description: 'Response to a successful request for a list of locates.',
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
  },
)

export type ListLocatesResponse = Static<typeof ListLocatesResponseSchema>

export const LocateErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('invalid_input'),
          Type.Literal('invalid_request_body'),
          Type.Literal('invalid_limit_price'),
          Type.Literal('invalid_symbols'),
          Type.Literal('symbol_not_found'),
          Type.Literal('security_not_found'),
          Type.Literal('insufficient_buying_power'),
          Type.Literal('easy_to_borrow'),
          Type.Literal('threshold_security'),
          Type.Literal('idempotency_key_conflict'),
          Type.Literal('quote_unavailable'),
        ],
        {
          description:
            'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
          examples: ['invalid_symbols'],
        },
      ),
    ),
    message: Type.String({
      description: 'Error message.',
      examples: ['symbols must contain at most 100 unique symbols'],
    }),
  },
  {
    ref: 'LocateError',
    description:
      'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
  },
)

export type LocateError = Static<typeof LocateErrorSchema>

export const NextPageTokenSchema = Type.Union([
  Type.String({
    ref: 'NextPageToken',
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
    examples: ['MTAwMA=='],
  }),
  Type.Null(),
])

export type NextPageToken = Static<typeof NextPageTokenSchema>

export const NonTradeActivitiesSchema = Type.Object(
  {
    activity_sub_type: Type.Optional(ActivitySubTypeSchema),
    activity_type: Type.Optional(ActivityTypeSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
        examples: ['USD'],
      }),
    ),
    cusip: Type.Optional(
      Type.String({
        description:
          'The CUSIP of the security involved with the activity. Not present for all activity types.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the activity occurred or on which the transaction associated with the activity settled.',
      }),
    ),
    group_id: Type.Optional(
      Type.String({ description: 'ID used to link activities who share a sibling relationship.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      }),
    ),
    net_amount: Type.Optional(
      Type.String({
        description: 'The net amount of money (positive or negative) associated with the activity.',
      }),
    ),
    per_share_amount: Type.Optional(
      Type.String({
        description:
          'For dividend activities, the average amount paid per share. Not present for other activity types.',
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description:
          'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('executed'), Type.Literal('correct'), Type.Literal('canceled')], {
        description: 'The activity status.',
      }),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security involved with the activity. Not present for all activity types.',
      }),
    ),
  },
  {
    ref: 'NonTradeActivities',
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
  },
)

export type NonTradeActivities = Static<typeof NonTradeActivitiesSchema>

export const OptionDeliverableSchema = Type.Object(
  {
    allocation_percentage: Type.String({
      description:
        'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
      examples: ['100'],
    }),
    amount: Type.String({
      description:
        'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
      examples: ['100'],
    }),
    asset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
        examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
      }),
    ),
    delayed_settlement: Type.Boolean({
      description:
        'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
      examples: [false],
    }),
    settlement_method: Type.Union(
      [Type.Literal('BTOB'), Type.Literal('CADF'), Type.Literal('CAFX'), Type.Literal('CCC')],
      {
        description:
          'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
        examples: ['CCC'],
      },
    ),
    settlement_type: Type.Union(
      [
        Type.Literal('T+0'),
        Type.Literal('T+1'),
        Type.Literal('T+2'),
        Type.Literal('T+3'),
        Type.Literal('T+4'),
        Type.Literal('T+5'),
      ],
      {
        description:
          'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
        examples: ['T+2'],
      },
    ),
    symbol: Type.String({
      description:
        'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
      examples: ['AAPL'],
    }),
    type: Type.Union([Type.Literal('cash'), Type.Literal('equity')], {
      description:
        'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
      examples: ['equity'],
    }),
  },
  { ref: 'OptionDeliverable' },
)

export type OptionDeliverable = Static<typeof OptionDeliverableSchema>

export const OptionContractStyleSchema = Type.Union(
  [Type.Literal('american'), Type.Literal('european')],
  {
    ref: 'OptionContractStyle',
    description: 'The style of the option contract.',
    examples: ['american'],
  },
)

export type OptionContractStyle = Static<typeof OptionContractStyleSchema>

export const OptionContractTypeSchema = Type.Union([Type.Literal('call'), Type.Literal('put')], {
  ref: 'OptionContractType',
  description: 'The type of the option contract.',
  examples: ['call'],
})

export type OptionContractType = Static<typeof OptionContractTypeSchema>

export const OptionContractSchema = Type.Object(
  {
    close_price: Type.Optional(
      Type.String({ description: 'The close price of the option contract.', examples: ['148.38'] }),
    ),
    close_price_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the close price data.',
        examples: ['2023-12-11'],
      }),
    ),
    deliverables: Type.Optional(
      Type.Array(OptionDeliverableSchema, {
        description:
          'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
      }),
    ),
    expiration_date: Type.String({
      format: 'date',
      description: 'The expiration date of the option contract.',
      examples: ['2025-06-20'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the option contract.',
      examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
    }),
    multiplier: Type.String({
      description:
        'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
      examples: ['100'],
    }),
    name: Type.String({
      description: 'The name of the option contract.',
      examples: ['AAPL Jun 20 2025 100 Call'],
    }),
    open_interest: Type.Optional(
      Type.String({ description: 'The open interest of the option contract.', examples: ['237'] }),
    ),
    open_interest_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the open interest data.',
        examples: ['2023-12-11'],
      }),
    ),
    ppind: Type.Boolean({
      description:
        'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
      examples: [true],
    }),
    root_symbol: Type.Optional(
      Type.String({ description: 'The root symbol of the option contract.', examples: ['AAPL'] }),
    ),
    size: Type.String({
      description:
        'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
      examples: ['100'],
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'The status of the option contract.',
      examples: ['active'],
    }),
    strike_price: Type.String({
      description: 'The strike price of the option contract.',
      examples: ['100'],
    }),
    style: OptionContractStyleSchema,
    symbol: Type.String({
      description: 'The symbol representing the option contract.',
      examples: ['AAPL250620C00100000'],
    }),
    tradable: Type.Boolean({
      description: 'Indicates whether the option contract is tradable.',
      examples: [true],
    }),
    type: OptionContractTypeSchema,
    underlying_asset_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the underlying asset.',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
    underlying_symbol: Type.String({
      description: 'The underlying symbol of the option contract.',
      examples: ['AAPL'],
    }),
  },
  { ref: 'OptionContract' },
)

export type OptionContract = Static<typeof OptionContractSchema>

export const OptionContractsResponseSchema = Type.Object(
  {
    next_page_token: Type.Optional(NextPageTokenSchema),
    option_contracts: Type.Array(OptionContractSchema, {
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
  },
  { ref: 'OptionContractsResponse', description: 'Paginated list of option contracts.' },
)

export type OptionContractsResponse = Static<typeof OptionContractsResponseSchema>

export const OrderGroupRoleSchema = Type.Union(
  [Type.Literal('entry'), Type.Literal('take_profit'), Type.Literal('stop_loss')],
  {
    ref: 'OrderGroupRole',
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    examples: ['take_profit'],
  },
)

export type OrderGroupRole = Static<typeof OrderGroupRoleSchema>

export const OrderStatusSchema = Type.Union(
  [
    Type.Literal('new'),
    Type.Literal('partially_filled'),
    Type.Literal('filled'),
    Type.Literal('done_for_day'),
    Type.Literal('canceled'),
    Type.Literal('expired'),
    Type.Literal('replaced'),
    Type.Literal('pending_cancel'),
    Type.Literal('pending_replace'),
    Type.Literal('accepted'),
    Type.Literal('pending_new'),
    Type.Literal('accepted_for_bidding'),
    Type.Literal('pending_review'),
    Type.Literal('stopped'),
    Type.Literal('rejected'),
    Type.Literal('suspended'),
    Type.Literal('calculated'),
    Type.Literal('held'),
  ],
  {
    ref: 'OrderStatus',
    description:
      "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
    examples: ['new'],
  },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const OrderLegSchema = Type.Object(
  {
    asset_class: Type.Optional(AssetClassSchema),
    asset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Asset ID (For options this represents the option contract ID)',
      }),
    ),
    canceled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    client_order_id: Type.Optional(
      Type.String({ maxLength: 128, description: 'Client unique order ID' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    expired_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    extended_hours: Type.Optional(
      Type.Boolean({
        description: 'If true, eligible for execution outside regular trading hours.',
      }),
    ),
    failed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    filled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    filled_avg_price: Type.Optional(
      Type.Union([Type.String({ description: 'Filled average price' }), Type.Null()]),
    ),
    filled_qty: Type.Optional(Type.String({ minLength: 1, description: 'Filled quantity' })),
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      }),
    ),
    group_role: Type.Optional(OrderGroupRoleSchema),
    hwm: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Order ID' })),
    legs: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({}), {
          maxItems: 0,
          description:
            'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    limit_price: Type.Optional(
      Type.Union([Type.String({ description: 'Limit price' }), Type.Null()]),
    ),
    notional: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
      Type.Null(),
    ]),
    order_class: Type.Optional(OrderClassSchema),
    order_type: Type.Optional(
      Type.String({ description: 'Deprecated in favour of the field "type".', deprecated: true }),
    ),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
      }),
      Type.Null(),
    ]),
    replaced_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    replaced_by: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order was replaced by',
        }),
        Type.Null(),
      ]),
    ),
    replaces: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'The order ID that this order replaces' }),
        Type.Null(),
      ]),
    ),
    side: OrderSideSchema,
    status: Type.Optional(OrderStatusSchema),
    stop_price: Type.Optional(
      Type.Union([Type.String({ description: 'Stop price' }), Type.Null()]),
    ),
    submitted_at: Type.Optional(Type.String({ format: 'date-time' })),
    symbol: Type.String({ minLength: 1, description: 'Asset symbol' }),
    time_in_force: TimeInForceSchema,
    trail_percent: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
        }),
        Type.Null(),
      ]),
    ),
    trail_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
        }),
        Type.Null(),
      ]),
    ),
    type: OrderTypeSchema,
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'OrderLeg',
    description:
      'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
  },
)

export type OrderLeg = Static<typeof OrderLegSchema>

export const OrderSchema = Type.Object(
  {
    asset_class: Type.Optional(AssetClassSchema),
    asset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Asset ID (For options this represents the option contract ID)',
      }),
    ),
    canceled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    client_order_id: Type.Optional(
      Type.String({ maxLength: 128, description: 'Client unique order ID' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    expired_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    extended_hours: Type.Optional(
      Type.Boolean({
        description: 'If true, eligible for execution outside regular trading hours.',
      }),
    ),
    failed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    filled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    filled_avg_price: Type.Optional(
      Type.Union([Type.String({ description: 'Filled average price' }), Type.Null()]),
    ),
    filled_qty: Type.Optional(Type.String({ minLength: 1, description: 'Filled quantity' })),
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      }),
    ),
    group_role: Type.Optional(OrderGroupRoleSchema),
    hwm: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Order ID' })),
    legs: Type.Optional(
      Type.Union([
        Type.Array(OrderLegSchema, {
          description:
            'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    limit_price: Type.Optional(
      Type.Union([Type.String({ description: 'Limit price' }), Type.Null()]),
    ),
    notional: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
      Type.Null(),
    ]),
    order_class: Type.Optional(OrderClassSchema),
    order_type: Type.Optional(
      Type.String({ description: 'Deprecated in favour of the field "type".', deprecated: true }),
    ),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
        }),
        Type.Null(),
      ]),
    ),
    ratio_qty: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
        }),
        Type.Null(),
      ]),
    ),
    replaced_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    replaced_by: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order was replaced by',
        }),
        Type.Null(),
      ]),
    ),
    replaces: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'The order ID that this order replaces' }),
        Type.Null(),
      ]),
    ),
    side: Type.Optional(OrderSideSchema),
    status: Type.Optional(OrderStatusSchema),
    stop_price: Type.Optional(
      Type.Union([Type.String({ description: 'Stop price' }), Type.Null()]),
    ),
    submitted_at: Type.Optional(Type.String({ format: 'date-time' })),
    symbol: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Asset symbol, required for all order classes except for `mleg`',
      }),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
        }),
        Type.Null(),
      ]),
    ),
    trail_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
        }),
        Type.Null(),
      ]),
    ),
    type: OrderTypeSchema,
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'Order',
    description:
      'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
  },
)

export type Order = Static<typeof OrderSchema>

export const PatchOrderRequestSchema = Type.Object(
  {
    advanced_instructions: Type.Optional(AdvancedInstructionsSchema),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
      }),
    ),
    limit_price: Type.Optional(
      Type.String({
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        examples: ['3.14'],
      }),
    ),
    notional: Type.Optional(
      Type.String({
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        examples: ['750'],
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description:
          'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
        examples: ['4'],
      }),
    ),
    stop_price: Type.Optional(
      Type.String({
        description: 'required if original order type is limit or stop_limit',
        examples: ['3.14'],
      }),
    ),
    time_in_force: Type.Optional(TimeInForceSchema),
    trail: Type.Optional(
      Type.String({
        description:
          'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
        examples: ['3.14'],
      }),
    ),
  },
  {
    ref: 'PatchOrderRequest',
    description:
      'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  },
)

export type PatchOrderRequest = Static<typeof PatchOrderRequestSchema>

export const PortfolioHistoryTimeframeSchema = Type.Union(
  [
    Type.Literal('1D'),
    Type.Literal('1H'),
    Type.Literal('15Min'),
    Type.Literal('5Min'),
    Type.Literal('1Min'),
  ],
  {
    ref: 'PortfolioHistoryTimeframe',
    description: 'An interval, duration, or window of time.',
    examples: ['15Min'],
  },
)

export type PortfolioHistoryTimeframe = Static<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = Type.Object(
  {
    base_value: Type.Union([
      Type.Number({ description: 'Basis in dollar of the profit loss calculation.' }),
      Type.Null(),
    ]),
    base_value_asof: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        examples: ['2023-10-20'],
      }),
    ),
    cashflow: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Number()), {
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      }),
    ),
    equity: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description:
        'Equity value of the account in dollar amount as of the end of each time window.',
    }),
    profit_loss: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description: 'Profit/loss in dollar from the base value.',
    }),
    profit_loss_pct: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description: 'Profit/loss in percentage from the base value.',
      examples: [[0.001, 0.002]],
    }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: Type.Array(Type.Integer(), {
      description:
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    }),
  },
  {
    ref: 'PortfolioHistory',
    description: 'Timeseries data for equity and profit loss information of the account.',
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
  },
)

export type PortfolioHistory = Static<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = Type.Object(
  {
    code: Type.Integer({ examples: [40010001] }),
    message: Type.String({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
  },
  {
    ref: 'PortfolioHistoryError',
    description: 'Error returned by the portfolio history endpoint.',
  },
)

export type PortfolioHistoryError = Static<typeof PortfolioHistoryErrorSchema>

export const USDPositionValuesSchema = Type.Object(
  {
    avg_entry_price: Type.String({
      description: 'Average entry price of the position in USD',
      examples: ['71.43'],
    }),
    change_today: Type.Optional(
      Type.String({
        description: 'Percent change from last day price (by a factor of 1)',
        examples: ['0.67'],
      }),
    ),
    cost_basis: Type.String({ description: 'Total cost basis in USD', examples: ['333.33'] }),
    current_price: Type.Optional(
      Type.String({ description: 'Current asset price per share in USD', examples: ['80.0'] }),
    ),
    lastday_price: Type.Optional(
      Type.String({
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        examples: ['79.33'],
      }),
    ),
    market_value: Type.Optional(
      Type.String({
        description: 'Total market value of the position in USD',
        examples: ['400.00'],
      }),
    ),
    unrealized_intraday_pl: Type.Optional(
      Type.String({ description: 'Unrealized profit/loss in USD for the day', examples: ['6.67'] }),
    ),
    unrealized_intraday_plpc: Type.Optional(
      Type.String({
        description: 'Unrealized intraday profit/loss percent (by a factor of 1)',
        examples: ['0.0084'],
      }),
    ),
    unrealized_pl: Type.Optional(
      Type.String({ description: 'Unrealized profit/loss in USD', examples: ['66.67'] }),
    ),
    unrealized_plpc: Type.Optional(
      Type.String({
        description: 'Unrealized profit/loss percent (by a factor of 1)',
        examples: ['0.2'],
      }),
    ),
  },
  {
    ref: 'USDPositionValues',
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  },
)

export type USDPositionValues = Static<typeof USDPositionValuesSchema>

export const PositionSchema = Type.Object(
  {
    asset_class: AssetClassSchema,
    asset_id: Type.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    asset_marginable: Type.Boolean(),
    avg_entry_price: Type.String({
      minLength: 1,
      description: 'Average entry price of the position',
    }),
    avg_entry_swap_rate: Type.Optional(
      Type.String({
        description: 'The weighted-average exchange rate at the time the position was entered.',
      }),
    ),
    change_today: Type.String({
      minLength: 1,
      description: 'Percent change from last day price (by a factor of 1)',
    }),
    cost_basis: Type.String({ minLength: 1, description: 'Total cost basis in dollar' }),
    current_price: Type.String({ minLength: 1, description: 'Current asset price per share' }),
    exchange: ExchangeForPositionSchema,
    lastday_price: Type.String({
      minLength: 1,
      description:
        "Last day's asset price per share based on the closing value of the last trading day",
    }),
    market_value: Type.String({ minLength: 1, description: 'Total dollar amount of the position' }),
    prev_swap_rate: Type.Optional(
      Type.String({
        description: "The exchange rate as of the previous close (i.e. yesterday's rate)",
      }),
    ),
    qty: Type.String({ minLength: 1, description: 'The number of shares' }),
    qty_available: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Total number of shares available minus open orders / locked for options covered call',
      }),
    ),
    side: Type.Union([Type.Literal('long'), Type.Literal('short')], { description: 'long' }),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
      }),
    ),
    symbol: Type.String({ description: 'Symbol name of the asset', examples: ['AAPL'] }),
    unrealized_intraday_pl: Type.String({
      minLength: 1,
      description: 'Unrealized profit/loss in dollars for the day',
    }),
    unrealized_intraday_plpc: Type.String({
      minLength: 1,
      description: 'Unrealized profit/loss percent (by a factor of 1)',
    }),
    unrealized_pl: Type.String({ minLength: 1, description: 'Unrealized profit/loss in dollars' }),
    unrealized_plpc: Type.String({
      minLength: 1,
      description: 'Unrealized profit/loss percent (by a factor of 1)',
    }),
    usd: Type.Optional(USDPositionValuesSchema),
  },
  {
    ref: 'Position',
    description:
      "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API.",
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
  },
)

export type Position = Static<typeof PositionSchema>

export const PositionClosedResponseSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([OrderSchema, ClosePositionErrorSchema], {
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      }),
    ),
    status: Type.Integer({
      description: 'HTTP status code for the attempt to close this position',
    }),
    symbol: Type.String({ description: 'Symbol name of the asset' }),
  },
  {
    ref: 'PositionClosedResponse',
    description:
      'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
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
  },
)

export type PositionClosedResponse = Static<typeof PositionClosedResponseSchema>

export const VASPSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(
      Type.String({
        description: 'ISO 3166-1 alpha-2 country code for the VASP.',
        examples: ['US'],
      }),
    ),
    did: Type.Optional(
      Type.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      }),
    ),
    emailDomain: Type.Optional(Type.String()),
    id: Type.String({
      description: 'Opaque identifier for the VASP directory record.',
      examples: ['vasp-1'],
    }),
    name: Type.String(),
    postalCode: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    website: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'VASP', description: 'Virtual Asset Service Provider returned by the directory search.' },
)

export type VASP = Static<typeof VASPSchema>

export const SearchVASPsResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pages: Type.Optional(Type.Integer({ examples: [1] })),
    total: Type.Optional(
      Type.Integer({ description: 'Total count of matching records.', examples: [1] }),
    ),
    vasps: Type.Array(VASPSchema, { examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
  },
  { ref: 'SearchVASPsResponse', description: 'Paginated VASP directory search results.' },
)

export type SearchVASPsResponse = Static<typeof SearchVASPsResponseSchema>

export const TokenizationIssuerSchema = Type.Union(
  [
    Type.Literal('binance'),
    Type.Literal('bitget'),
    Type.Literal('coinbase'),
    Type.Literal('ondo'),
    Type.Literal('robinhood'),
    Type.Literal('st0x'),
    Type.Literal('xstocks'),
  ],
  { ref: 'TokenizationIssuer', description: "The tokenized asset's issuer", examples: ['xstocks'] },
)

export type TokenizationIssuer = Static<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = Type.Union(
  [
    Type.Literal('arbitrum'),
    Type.Literal('base'),
    Type.Literal('binance'),
    Type.Literal('cronos'),
    Type.Literal('ethereum'),
    Type.Literal('hypercore'),
    Type.Literal('hyperevm'),
    Type.Literal('mantle'),
    Type.Literal('robinhood'),
    Type.Literal('solana'),
    Type.Literal('ton'),
    Type.Literal('tron'),
  ],
  {
    ref: 'TokenizationNetwork',
    description: "The token's blockchain network",
    examples: ['solana'],
  },
)

export type TokenizationNetwork = Static<typeof TokenizationNetworkSchema>

export const TokenizationMintRequestSchema = Type.Object(
  {
    client_request_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      }),
    ),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
    wallet_address: Type.String({
      description: 'The wallet address to receive the tokenized asset',
    }),
  },
  { ref: 'TokenizationMintRequest' },
)

export type TokenizationMintRequest = Static<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('rejected'), Type.Literal('completed')],
  {
    ref: 'TokenizationRequestStatus',
    description: 'Status of the tokenization request',
    examples: ['completed'],
  },
)

export type TokenizationRequestStatus = Static<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = Type.Object(
  {
    client_request_id: Type.Optional(
      Type.String({
        description:
          'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: Type.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: Type.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
  },
  { ref: 'TokenizationMintResponse' },
)

export type TokenizationMintResponse = Static<typeof TokenizationMintResponseSchema>

export const TokenizationTransferStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('rejected')],
  {
    ref: 'TokenizationTransferStatus',
    description:
      'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
    examples: ['completed'],
  },
)

export type TokenizationTransferStatus = Static<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestTypeSchema = Type.Union(
  [Type.Literal('mint'), Type.Literal('redeem')],
  { ref: 'TokenizationRequestType', description: 'Tokenization request type', examples: ['mint'] },
)

export type TokenizationRequestType = Static<typeof TokenizationRequestTypeSchema>

export const TokenizationRequestSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
        examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
        deprecated: true,
      }),
    ),
    client_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
        examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
      }),
    ),
    client_external_account_id: Type.Optional(
      Type.String({
        description:
          'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
        examples: ['AP-EXT-001'],
      }),
    ),
    client_request_id: Type.Optional(
      Type.String({
        description:
          'Authorized Participant-supplied label associated with this tokenization request',
        examples: ['ap-mint-2026-01-05-001'],
      }),
    ),
    created_at: Type.String({ format: 'date-time', examples: ['2026-01-02T15:04:05Z'] }),
    fees: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Fees charged for this tokenization request',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    issuer: TokenizationIssuerSchema,
    issuer_account: Type.Optional(
      Type.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
        examples: ['AP-EXT-001'],
        deprecated: true,
      }),
    ),
    issuer_request_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the tokenization request set by the issuer',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
      examples: ['10'],
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: Type.String({ description: 'The tokenized asset symbol', examples: ['AAPLx'] }),
    tokenization_request_id: Type.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
      examples: ['5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a'],
    }),
    transfer_status: Type.Optional(TokenizationTransferStatusSchema),
    tx_hash: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Transaction hash of the completed request on the blockchain',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: Type.String({
      description: 'The underlying asset symbol',
      examples: ['AAPL'],
    }),
    updated_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', examples: [null] }), Type.Null()]),
    ),
    wallet_address: Type.String({
      description: 'The wallet address associated with this tokenization request',
      examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
    }),
  },
  { ref: 'TokenizationRequest' },
)

export type TokenizationRequest = Static<typeof TokenizationRequestSchema>

export const TradingActivitiesSchema = Type.Object(
  {
    activity_type: Type.Optional(ActivityTypeSchema),
    cum_qty: Type.Optional(
      Type.String({ description: 'The cumulative quantity of shares involved in the execution.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      }),
    ),
    leaves_qty: Type.Optional(
      Type.String({
        description:
          'For partially_filled orders, the quantity of shares that are left to be filled.\n',
      }),
    ),
    order_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The id for the order that filled.' }),
    ),
    order_status: Type.Optional(OrderStatusSchema),
    price: Type.Optional(
      Type.String({ description: 'The per-share price that the trade was executed at.' }),
    ),
    qty: Type.Optional(
      Type.String({ description: 'The number of shares involved in the trade execution.' }),
    ),
    side: Type.Optional(
      Type.Union([Type.Literal('buy'), Type.Literal('sell'), Type.Literal('sell_short')], {
        description: 'Side of the fill. Includes `sell_short` when the fill short-sells.',
      }),
    ),
    symbol: Type.Optional(
      Type.String({ description: 'The symbol of the security being traded.', examples: ['AAPL'] }),
    ),
    transaction_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the execution occurred.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('fill'), Type.Literal('partial_fill')], {
        description: 'fill or partial_fill',
        examples: ['fill'],
      }),
    ),
  },
  {
    ref: 'TradingActivities',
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
  },
)

export type TradingActivities = Static<typeof TradingActivitiesSchema>

export const TravelRuleValidationErrorCodeSchema = Type.Union(
  [
    Type.Literal('INVALID_DATA'),
    Type.Literal('UNKNOWN_VASP'),
    Type.Literal('ADDRESS_BELONGS_TO_VASP'),
    Type.Literal('TRAVEL_RULE_ACTION_REQUIRED'),
    Type.Literal('BENEFICIARY_NAME_REQUIRED'),
  ],
  {
    ref: 'TravelRuleValidationErrorCode',
    description: 'Machine-readable code identifying the travel rule validation failure.',
    examples: ['BENEFICIARY_NAME_REQUIRED'],
  },
)

export type TravelRuleValidationErrorCode = Static<typeof TravelRuleValidationErrorCodeSchema>

export const TravelRuleFieldOptionSchema = Type.Object(
  { description: Type.String(), value: Type.String() },
  {
    ref: 'TravelRuleFieldOption',
    description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
  },
)

export type TravelRuleFieldOption = Static<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = Type.Object(
  {
    description: Type.String(),
    field: Type.String(),
    options: Type.Optional(
      Type.Union([
        Type.Array(TravelRuleFieldOptionSchema, {
          description:
            "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        }),
        Type.Null(),
      ]),
    ),
    value_type: Type.Union([Type.Literal('string'), Type.Literal('bool')]),
  },
  {
    ref: 'TravelRuleRequiredField',
    description: 'Request field required to complete a travel rule action.',
  },
)

export type TravelRuleRequiredField = Static<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = Type.Object(
  {
    description: Type.String(),
    name: Type.String(),
    required_fields: Type.Optional(Type.Array(TravelRuleRequiredFieldSchema)),
    type: Type.Union([Type.Literal('REQUIRED'), Type.Literal('ONE_OF')]),
  },
  {
    ref: 'TravelRuleNextAction',
    description: 'Action the client must take to satisfy travel rule requirements.',
  },
)

export type TravelRuleNextAction = Static<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = Type.Object(
  {
    error_code: TravelRuleValidationErrorCodeSchema,
    message: Type.String({
      examples: ["Please provide the beneficiary's name. Select one of the following options."],
    }),
    next_actions: Type.Array(TravelRuleNextActionSchema, {
      description: 'A list of actions to be taken to fulfill information requirements.',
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
  },
  {
    ref: 'TravelRuleValidationError',
    description: 'Travel rule validation failure and the actions required to correct it.',
  },
)

export type TravelRuleValidationError = Static<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = Type.Object(
  { message: Type.String({ examples: ['travel_rule_info is missing'] }) },
  { ref: 'WalletError', additionalProperties: false, description: 'A wallet error response.' },
)

export type WalletError = Static<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = Type.Union(
  [TravelRuleValidationErrorSchema, WalletErrorSchema],
  { ref: 'TravelRuleErrorResponse', description: 'A wallet or travel rule validation error.' },
)

export type TravelRuleErrorResponse = Static<typeof TravelRuleErrorResponseSchema>

export const UpdateWatchlistRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'UpdateWatchlistRequest',
  description:
    'Request format used for updating an existing watchlist with a set of assets and/or a name.',
})

export type UpdateWatchlistRequest = Static<typeof UpdateWatchlistRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = Type.Object(
  { travel_rule_info: TravelRuleInfoSchema },
  {
    ref: 'UpdateWhitelistedAddressTravelRuleInfoRequest',
    description: 'Travel rule information to associate with a whitelisted address.',
  },
)

export type UpdateWhitelistedAddressTravelRuleInfoRequest = Static<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WalletFeeEstimateResponseSchema = Type.Object(
  {
    fee: Type.Optional(Type.String({ examples: ['0.0505'] })),
    network_fee: Type.Optional(Type.String({ examples: ['0.0825'] })),
  },
  {
    ref: 'WalletFeeEstimateResponse',
    description:
      'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
  },
)

export type WalletFeeEstimateResponse = Static<typeof WalletFeeEstimateResponseSchema>

export const WatchlistSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'account ID' }),
    assets: Type.Optional(
      Type.Array(AssetsSchema, {
        description: 'the content of this watchlist, in the order as registered by the client',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid', description: 'watchlist id' }),
    name: Type.String({
      minLength: 1,
      description: 'user-defined watchlist name (up to 64 characters)',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'Watchlist',
    description:
      'The watchlist API provides CRUD operation for the account\'s watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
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
  },
)

export type Watchlist = Static<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'account ID' }),
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid', description: 'watchlist id' }),
    name: Type.String({
      minLength: 1,
      description: 'user-defined watchlist name (up to 64 characters)',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'WatchlistWithoutAsset',
    description:
      "The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name.\n",
    examples: [
      {
        account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
        created_at: '2022-01-31T21:49:05.14628Z',
        id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
        name: 'Primary Watchlist',
        updated_at: '2022-01-31T21:49:05.14628Z',
      },
    ],
  },
)

export type WatchlistWithoutAsset = Static<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'The whitelisted address' })),
    asset: Type.Optional(
      Type.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
    ),
    chain: Type.Optional(
      Type.String({ description: 'Underlying network this address represents' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp (RFC3339) of account creation.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for whitelisted address' })),
    status: Type.Optional(
      Type.Union([Type.Literal('APPROVED'), Type.Literal('PENDING')], {
        description:
          'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      }),
    ),
    travel_rule_info: Type.Optional(TravelRuleInfoSchema),
  },
  { ref: 'WhitelistedAddress' },
)

export type WhitelistedAddress = Static<typeof WhitelistedAddressSchema>

export const BicSchema = Type.String({
  ref: 'bic',
  pattern: '^[A-Z0-9]{11}$',
  minLength: 11,
  maxLength: 11,
  description: 'Business Identifier Code (BIC/SWIFT).',
  examples: ['IRVTUS3NXXX'],
})

export type Bic = Static<typeof BicSchema>

export const CalendarDaySchema = Type.Object(
  {
    core_end: Type.String({
      format: 'date-time',
      description: 'The end time of the core market session.',
      examples: ['2025-01-02T16:00:00-05:00'],
    }),
    core_start: Type.String({
      format: 'date-time',
      description: 'The start time of the core market session.',
      examples: ['2025-01-02T09:30:00-05:00'],
    }),
    date: Type.String({
      format: 'date',
      description: 'The date of the calendar day.',
      examples: ['2025-01-02'],
    }),
    lunch_end: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end time of the lunch session.' }),
    ),
    lunch_start: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start time of the lunch session.' }),
    ),
    post_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end time of the after-hours session.',
        examples: ['2025-01-02T20:00:00-05:00'],
      }),
    ),
    post_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start time of the after-hours session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      }),
    ),
    pre_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end time of the pre-market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      }),
    ),
    pre_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start time of the pre-market session.',
        examples: ['2025-01-02T04:00:00-05:00'],
      }),
    ),
    settlement_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The settlement date.',
        examples: ['2025-01-03'],
      }),
    ),
  },
  { ref: 'calendar_day', description: 'A calendar day.' },
)

export type CalendarDay = Static<typeof CalendarDaySchema>

export const MarketAcronymSchema = Type.String({
  ref: 'market_acronym',
  description: 'The acronym of the market.',
  examples: ['NYSE'],
})

export type MarketAcronym = Static<typeof MarketAcronymSchema>

export const MicSchema = Type.String({
  ref: 'mic',
  pattern: '^[A-Z0-9]{4}$',
  minLength: 4,
  maxLength: 4,
  description: 'Market identifier code (ISO 10383).',
  examples: ['XNYS'],
})

export type Mic = Static<typeof MicSchema>

export const MarketNameSchema = Type.String({
  ref: 'market_name',
  description: 'The full name of the market.',
  examples: ['New York Stock Exchange'],
})

export type MarketName = Static<typeof MarketNameSchema>

export const MarketTimezoneSchema = Type.String({
  ref: 'market_timezone',
  description: 'The timezone of the market.',
  examples: ['America/New_York'],
})

export type MarketTimezone = Static<typeof MarketTimezoneSchema>

export const PublicMarketSchema = Type.Object(
  {
    acronym: MarketAcronymSchema,
    bic: Type.Optional(BicSchema),
    mic: Type.Optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  },
  { ref: 'public_market', description: 'A market.' },
)

export type PublicMarket = Static<typeof PublicMarketSchema>

export const PhaseSchema = Type.Union(
  [
    Type.Literal('closed'),
    Type.Literal('pre'),
    Type.Literal('core'),
    Type.Literal('lunch'),
    Type.Literal('post'),
  ],
  { ref: 'phase' },
)

export type Phase = Static<typeof PhaseSchema>

export const ClockSchema = Type.Object(
  {
    is_market_day: Type.Boolean({ description: 'Whether the clock is on a market day.' }),
    market: PublicMarketSchema,
    next_market_close: Type.String({
      format: 'date-time',
      description: 'Next market close timestamp',
    }),
    next_market_open: Type.String({
      format: 'date-time',
      description: 'Next market open timestamp',
    }),
    phase: PhaseSchema,
    phase_until: Type.String({ format: 'date-time', description: 'The end of the current phase.' }),
    timestamp: Type.String({ format: 'date-time', description: 'The time on the clock.' }),
  },
  { ref: 'clock' },
)

export type Clock = Static<typeof ClockSchema>

export const ClockRespSchema = Type.Object(
  { clocks: Type.Array(ClockSchema) },
  { ref: 'clock_resp', description: 'Clock response.' },
)

export type ClockResp = Static<typeof ClockRespSchema>

export const LegacyCalendarDaySchema = Type.Object(
  {
    close: Type.String({
      description: 'The time the market closes at on this date in HH:MM format.',
      examples: ['16:00'],
    }),
    date: Type.String({
      format: 'date',
      description: 'Date string in YYYY-MM-DD format.',
      examples: ['2025-01-02'],
    }),
    open: Type.String({
      description: 'The time the market opens at on this date in HH:MM format.',
      examples: ['09:30'],
    }),
    session_close: Type.String({
      description: 'The time the session closes at on this date in HHMM format.',
      examples: ['2000'],
    }),
    session_open: Type.String({
      description: 'The time the session opens at on this date in HHMM format.',
      examples: ['0400'],
    }),
    settlement_date: Type.String({
      format: 'date',
      description:
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
      examples: ['2025-01-03'],
    }),
  },
  { ref: 'legacy_calendar_day', description: 'A calendar day.' },
)

export type LegacyCalendarDay = Static<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = Type.Object(
  {
    is_open: Type.Boolean({ description: 'Whether or not the market is open.' }),
    next_close: Type.String({ format: 'date-time', description: 'Next market close timestamp.' }),
    next_open: Type.String({ format: 'date-time', description: 'Next market open timestamp.' }),
    timestamp: Type.String({ format: 'date-time', description: 'Current timestamp.' }),
  },
  {
    ref: 'legacy_clock',
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  },
)

export type LegacyClock = Static<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = Type.Array(LegacyCalendarDaySchema, {
  ref: 'legacy_public_calendar_resp',
})

export type LegacyPublicCalendarResp = Static<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = Type.Union(
  [
    Type.Literal('BMO'),
    Type.Literal('BNYM'),
    Type.Literal('BOATS'),
    Type.Literal('CEUX'),
    Type.Literal('CHIX'),
    Type.Literal('HKEX'),
    Type.Literal('IEX'),
    Type.Literal('IEXG'),
    Type.Literal('ISE'),
    Type.Literal('LSE'),
    Type.Literal('MTA'),
    Type.Literal('MTAA'),
    Type.Literal('NASDAQ'),
    Type.Literal('NYSE'),
    Type.Literal('OCEA'),
    Type.Literal('OPRA'),
    Type.Literal('OTC'),
    Type.Literal('OTCM'),
    Type.Literal('SIFMA'),
    Type.Literal('TADAWUL'),
    Type.Literal('XAMS'),
    Type.Literal('XBRU'),
    Type.Literal('XDUB'),
    Type.Literal('XETR'),
    Type.Literal('XETRA'),
    Type.Literal('XHKG'),
    Type.Literal('XLIS'),
    Type.Literal('XLON'),
    Type.Literal('XNAS'),
    Type.Literal('XNYS'),
    Type.Literal('XPAR'),
    Type.Literal('XSAU'),
  ],
  { ref: 'market', description: 'The market identifier (MIC, BIC, or acronym).' },
)

export type Market = Static<typeof MarketSchema>

export const PublicCalendarRespSchema = Type.Object(
  {
    calendar: Type.Array(CalendarDaySchema, { description: 'The market calendar.' }),
    market: PublicMarketSchema,
  },
  { ref: 'public_calendar_resp', description: 'Calendar response.' },
)

export type PublicCalendarResp = Static<typeof PublicCalendarRespSchema>

export const LegacyIdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 128 })),
)
export const PageTokenParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] }),
  ),
)
export const EndParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const LegacyDateTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('TRADING'), Type.Literal('SETTLEMENT')])),
)
export const LegacyEndParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const LegacyStartParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const MarketParamsSchema = resolver(toStandardSchemaV1(MarketSchema))
export const MarketsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const TimeParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const TimezoneParamsSchema = resolver(toStandardSchemaV1(Type.Literal('UTC')))

export const DeprecatedParamsHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['"deprecatedParam", "sort=legacy"'] })),
)
export const RatelimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitResetHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))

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
