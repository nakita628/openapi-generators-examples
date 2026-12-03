import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CommonNTAActivityV2Schema = z
  .object({
    group_id: z
      .uuid()
      .meta({
        description: 'Optional group ID which can help grouping together related activities',
      })
      .exactOptional(),
    system_date: z.iso.date().min(1).meta({ description: 'The date when the activity was booked' }),
  })
  .meta({ description: 'Shared fields for non-trade (NTA) activity records.' })

export type CommonNTAActivityV2 = z.infer<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = z.object({
  external_id: z.string().meta({ description: 'The ID that DTCC assigned to this transfer' }),
  hold_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'Hold date when the transfers settle' })
    .exactOptional(),
  request_id: z.uuid().meta({ description: 'The ID for original ACATS request' }),
})

export type CommonAcatActivityV2 = z.infer<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = z
  .intersection(CommonNTAActivityV2Schema, CommonAcatActivityV2Schema)
  .meta({ description: 'Automated customer account transfer service (cash)' })

export type AcatcActivityV2 = z.infer<typeof AcatcActivityV2Schema>

export const AcatsActivityV2Schema = z
  .intersection(
    z.intersection(CommonNTAActivityV2Schema, CommonAcatActivityV2Schema),
    z.object({
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Automated customer account transfer service (stock)' })

export type AcatsActivityV2 = z.infer<typeof AcatsActivityV2Schema>

export const AccountStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
    examples: ['ACTIVE'],
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AccountSchema = z
  .object({
    account_blocked: z
      .boolean()
      .meta({ description: 'If true, the account activity by user is prohibited.' })
      .exactOptional(),
    account_number: z.string().nullable().meta({ description: 'Account number.' }).exactOptional(),
    accrued_fees: z.string().meta({ description: 'The fees collected.' }).exactOptional(),
    balance_asof: z
      .string()
      .meta({
        description: 'The date of the snapshot for `last_*` fields',
        examples: ['2021-04-01'],
      })
      .exactOptional(),
    buying_power: z
      .string()
      .meta({
        description:
          'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
      })
      .exactOptional(),
    cash: z.string().meta({ description: 'Cash Balance\n' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp this account was created at\n' })
      .exactOptional(),
    crypto_status: AccountStatusSchema.exactOptional(),
    currency: z
      .string()
      .meta({ description: 'USD\n', examples: ['USD'] })
      .exactOptional(),
    equity: z
      .string()
      .meta({ description: 'Cash + long_market_value + short_market_value' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Account Id.\n' }),
    initial_margin: z
      .string()
      .meta({ description: 'Reg T initial margin requirement (continuously updated value)' })
      .exactOptional(),
    intraday_adjustments: z
      .string()
      .meta({
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        examples: ['0'],
      })
      .exactOptional(),
    last_equity: z
      .string()
      .meta({ description: 'Equity as of previous trading day at 16:00:00 ET' })
      .exactOptional(),
    last_maintenance_margin: z
      .string()
      .meta({ description: 'Your maintenance margin requirement on the previous trading day' })
      .exactOptional(),
    long_market_value: z
      .string()
      .meta({ description: 'Real-time MtM value of all long positions held in the account\n' })
      .exactOptional(),
    maintenance_margin: z
      .string()
      .meta({ description: 'Maintenance margin requirement (continuously updated value)' })
      .exactOptional(),
    multiplier: z
      .string()
      .meta({
        description:
          'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
      })
      .exactOptional(),
    non_marginable_buying_power: z
      .string()
      .meta({ description: 'Current available non-margin dollar buying power' })
      .exactOptional(),
    options_approved_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    options_buying_power: z
      .string()
      .meta({ description: 'Your buying power for options trading\n' })
      .exactOptional(),
    options_trading_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    pending_reg_taf_fees: z
      .string()
      .meta({ description: 'Pending regulatory fees for the account.\n' })
      .exactOptional(),
    pending_transfer_in: z
      .string()
      .meta({ description: 'Cash pending transfer in.' })
      .exactOptional(),
    pending_transfer_out: z
      .string()
      .meta({ description: 'Cash pending transfer out.' })
      .exactOptional(),
    portfolio_value: z
      .string()
      .meta({
        description:
          'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
      })
      .exactOptional(),
    regt_buying_power: z
      .string()
      .meta({
        description:
          'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
      })
      .exactOptional(),
    short_market_value: z
      .string()
      .meta({ description: 'Real-time MtM value of all short positions held in the account' })
      .exactOptional(),
    shorting_enabled: z
      .boolean()
      .meta({ description: 'Flag to denote whether or not the account is permitted to short' })
      .exactOptional(),
    sma: z
      .string()
      .meta({
        description:
          'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
      })
      .exactOptional(),
    status: AccountStatusSchema,
    trade_suspended_by_user: z
      .boolean()
      .meta({ description: 'User setting. If true, the account is not allowed to place orders.' })
      .exactOptional(),
    trading_blocked: z
      .boolean()
      .meta({ description: 'If true, the account is not allowed to place orders.\n' })
      .exactOptional(),
    transfers_blocked: z
      .boolean()
      .meta({ description: 'If true, the account is not allowed to request money transfers.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Account = z.infer<typeof AccountSchema>

export const AccountConfigurationsSchema = z
  .object({
    disable_overnight_trading: z
      .boolean()
      .meta({ description: 'If true, overnight trading is disabled.' })
      .exactOptional(),
    fractional_trading: z
      .boolean()
      .meta({ description: 'If true, account is able to participate in fractional trading' })
      .exactOptional(),
    max_margin_multiplier: z
      .string()
      .meta({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      })
      .exactOptional(),
    max_options_trading_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      })
      .exactOptional(),
    no_shorting: z
      .boolean()
      .meta({ description: 'If true, account becomes long-only mode.' })
      .exactOptional(),
    ptp_no_exception_entry: z
      .boolean()
      .meta({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      })
      .exactOptional(),
    suspend_trade: z
      .boolean()
      .meta({ description: 'If true, new orders are blocked.' })
      .exactOptional(),
    trade_confirm_email: z
      .enum(['all', 'none'])
      .meta({ description: 'all or none. If none, emails for order fills are not sent.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AccountConfigurations = z.infer<typeof AccountConfigurationsSchema>

export const ActivityEventV2AssetSchema = z
  .object({
    cusip: z
      .string()
      .meta({
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
        examples: ['037833100'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        examples: ['US0378331005'],
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'Symbol. For options, the contract symbol.', examples: ['AAPL'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  })

export type ActivityEventV2Asset = z.infer<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = z
  .object({
    activity_subtype: z
      .string()
      .meta({ description: 'Sub category for activity type, if any' })
      .exactOptional(),
    activity_type: z
      .string()
      .meta({
        description:
          'The type of the activity, which can be trade or any of the non trade activities',
      }),
    asset: ActivityEventV2AssetSchema.exactOptional(),
    at: z.iso.datetime({ offset: true }).min(1).meta({ description: 'Timestamp of event' }),
    currency: z.string().meta({ description: 'Currency code in ISO format' }),
    event_id: z
      .ulid()
      .meta({ description: 'Lexically sortable, monotonically increasing character string' }),
    executed_at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'Execution time for the activity event' }),
    net_amount: z
      .string()
      .meta({
        description: 'The net amount of money (positive or negative) associated with the activity',
      })
      .exactOptional(),
    previous_id: z
      .uuid()
      .meta({
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'The price of the security involved with the activity' })
      .exactOptional(),
    qty: z
      .string()
      .meta({ description: 'The quantity of the security involved with the activity' })
      .exactOptional(),
    ref_id: z
      .uuid()
      .meta({
        description:
          'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
      }),
    settle_date: z.iso.date().min(1).meta({ description: 'Date when the activity settled' }),
    status: z.string().meta({ description: 'Status of the activity' }),
    swap_fee_bps: z
      .string()
      .meta({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      })
      .exactOptional(),
    swap_rate: z
      .string()
      .meta({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the common fields for all Activity V2 Events' })

export type ActivityEventV2CommonFields = z.infer<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = z
  .object({
    asset_id: z
      .uuid()
      .meta({ description: 'Asset ID (For options this represents the option contract ID)' }),
    client_order_id: z
      .string()
      .meta({ description: 'Order ID provided by the customer' })
      .exactOptional(),
    commission: z
      .string()
      .meta({ description: 'Commission to collect from the account holder' })
      .exactOptional(),
    cum_qty: z.string().meta({ description: 'Total filled quantity on the order' }),
    cusip: z
      .string()
      .meta({ description: 'CUSIP of the security involved with the activity' })
      .exactOptional(),
    execution_type: z
      .enum(['fill', 'partial_fill', 'trade_correct', 'trade_bust'])
      .meta({ description: 'The execution type' }),
    leaves_qty: z
      .string()
      .meta({
        description: 'Unfilled quantity on the order, when order is filled value could be 0',
      }),
    order_id: z.uuid().meta({ description: 'Order ID generated by Alpaca' }),
    order_status: z.string().meta({ description: 'Identifies the current status of the order' }),
    settlement_currency: z
      .string()
      .meta({ description: 'Settlement currency of the order. Omitted when the order has none.' })
      .exactOptional(),
    side: z
      .enum(['buy', 'sell'])
      .meta({ description: 'Represents what side of the transaction an order was on' }),
    symbol: z
      .string()
      .meta({ description: 'The symbol of the security involved with the activity' }),
  })
  .meta({ description: 'Activity details for a fill or partial_fill event' })

export type ActivityV2DetailTRD = z.infer<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  z.object({
    ca_id: z
      .uuid()
      .meta({ description: 'The unique identifier for this corporate action' })
      .exactOptional(),
    position_date: z.iso
      .date()
      .min(1)
      .meta({ description: 'The position_date for this corporate action' }),
    reorg_id: z
      .string()
      .meta({
        description: 'The reorg identifier, if present in the source corporate action definition',
      })
      .exactOptional(),
  }),
)

export type CommonCaActivityV2 = z.infer<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cash_payout: z.string().meta({ description: 'Total cash amount paid' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills stop applying for this event' })
        .exactOptional(),
      due_bill_on_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills begin to apply for this event' })
        .exactOptional(),
      entitled_qty: z
        .string()
        .meta({ description: 'Quantity of shares entitled to receive cash in lieu' }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      foreign: z
        .enum(['true', 'false'])
        .meta({
          description:
            'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
          examples: ['false'],
        }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z.string().meta({ description: 'Cash payout per share' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      special: z
        .enum(['true', 'false'])
        .meta({
          description:
            'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
          examples: ['false'],
        }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Substitute payment in lieu of dividend' })

export type DIVSPDActivityV2 = z.infer<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = z.object({
  cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
  due_bill_off_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills stop applying for this event' })
    .exactOptional(),
  due_bill_on_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills begin to apply for this event' })
    .exactOptional(),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  foreign: z
    .enum(['true', 'false'])
    .meta({
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
  isin: z
    .string()
    .meta({ description: 'The ISIN of the security involved with the activity' })
    .exactOptional(),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  rate: z.string().meta({ description: 'Dividend rate per share' }),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  special: z
    .enum(['true', 'false'])
    .meta({
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
  symbol: z.string().meta({ description: 'The symbol of the security involved with the activity' }),
})

export type CommonCDIVActivityV2 = z.infer<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonCDIVActivityV2Schema),
    z.object({
      cash_payout: z.string().meta({ description: 'Total cash amount paid' }),
      entitled_qty: z
        .string()
        .meta({
          description: 'Quantity of shares entitled to receive the dividend or return of capital',
        }),
    }),
  )
  .meta({
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  })

export type CDIVActivityV2 = z.infer<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = z.object({
  cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  isin: z
    .string()
    .meta({ description: 'The ISIN of the security involved with the activity' })
    .exactOptional(),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  rate: z.string().meta({ description: 'Dividend rate per share' }),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The symbol of the security involved with the activity' }),
})

export type CommonSDIVActivityV2 = z.infer<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonSDIVActivityV2Schema),
    z.object({
      entitled_qty: z
        .string()
        .meta({ description: 'Quantity of shares entitled to receive the dividend' }),
      new_qty: z.string().meta({ description: 'The total number of shares after the dividend' }),
      paid_qty: z.string().meta({ description: 'The paid quantity' }),
    }),
  )
  .meta({ description: 'Stock dividend' })

export type SDIVActivityV2 = z.infer<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cash_payout: z.string().meta({ description: 'Cash amount paid for this leg' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: z
        .string()
        .meta({
          description: 'Quantity of shares entitled to receive the capital gains distribution',
        }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      long_term_rate: z
        .string()
        .meta({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z
        .string()
        .meta({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      short_term_rate: z
        .string()
        .meta({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  })

export type CGDActivityV2 = z.infer<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'CUSIP of the new security after the split' }),
  new_isin: z
    .string()
    .meta({ description: 'ISIN of the new security after the split' })
    .exactOptional(),
  new_rate: z.string().meta({ description: 'Ratio of new shares received' }),
  old_cusip: z.string().meta({ description: 'CUSIP of the old security before the split' }),
  old_isin: z
    .string()
    .meta({ description: 'ISIN of the old security before the split' })
    .exactOptional(),
  old_rate: z.string().meta({ description: 'Ratio of old shares exchanged' }),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
})

export type CommonSplitActivityV2 = z.infer<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = z.intersection(
  z.intersection(CommonCaActivityV2Schema, CommonSplitActivityV2Schema),
  z.object({
    new_qty: z.string().meta({ description: 'The new quantity after the split' }),
    old_qty: z.string().meta({ description: 'The old quantity before the split' }),
  }),
)

export type CommonSplitStockActivityV2 = z.infer<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      due_bill_redemption_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills related to the split are redeemed' })
        .exactOptional(),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z.string().meta({ description: 'The symbol of the security being split' }),
    }),
  )
  .meta({ description: 'Forward stock split' })

export type ForwardSplitActivityV2 = z.infer<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the split' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Reverse stock split' })

export type ReverseSplitActivityV2 = z.infer<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      alternate_cusip: z
        .string()
        .meta({ description: 'CUSIP for the alternate security after the split' }),
      alternate_isin: z
        .string()
        .meta({ description: 'ISIN for the alternate security after the split' })
        .exactOptional(),
      alternate_qty: z.string().meta({ description: 'Quantity of alternate shares received' }),
      alternate_rate: z.string().meta({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: z
        .string()
        .meta({ description: 'Symbol for the alternate security after the split' }),
      effective_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When the unit split becomes effective' }),
      new_symbol: z.string().meta({ description: 'Symbol of the new security after the split' }),
      old_symbol: z.string().meta({ description: 'Symbol of the old security before the split' }),
    }),
  )
  .meta({ description: 'Unit split' })

export type UnitSplitActivityV2 = z.infer<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = z.object({
  due_bill_redemption_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills related to the spinoff are redeemed' })
    .exactOptional(),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  new_cusip: z.string().meta({ description: 'CUSIP of the new security' }),
  new_isin: z.string().meta({ description: 'ISIN of the new security' }).exactOptional(),
  new_price: z.string().meta({ description: 'Market price of new shares after the spinoff' }),
  new_rate: z.string().meta({ description: 'Ratio of new shares received' }),
  new_symbol: z.string().meta({ description: 'Symbol of the new security' }),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  source_cusip: z.string().meta({ description: 'CUSIP of the parent security' }),
  source_isin: z.string().meta({ description: 'ISIN of the parent security' }).exactOptional(),
  source_price: z
    .string()
    .meta({ description: 'Market price of parent shares before the spinoff' }),
  source_rate: z.string().meta({ description: 'Ratio of parent shares' }),
  source_symbol: z.string().meta({ description: 'Symbol of the parent security' }),
})

export type CommonSpinoffActivityV2 = z.infer<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonSpinoffActivityV2Schema),
    z.object({
      new_qty: z.string().meta({ description: 'The new quantity' }),
      source_qty: z.string().meta({ description: 'The source quantity' }),
    }),
  )
  .meta({ description: 'Spinoff' })

export type SpinoffActivityV2 = z.infer<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = z.object({
  acquiree_cusip: z.string().meta({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: z.string().meta({ description: 'ISIN of the acquiree' }).exactOptional(),
  acquiree_rate: z.string().meta({ description: 'Rate of the acquiree' }).exactOptional(),
  acquiree_symbol: z.string().meta({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: z.string().meta({ description: 'CUSIP of the acquirer' }).exactOptional(),
  acquirer_isin: z.string().meta({ description: 'ISIN of the acquirer' }).exactOptional(),
  acquirer_rate: z.string().meta({ description: 'Rate of the acquirer' }).exactOptional(),
  acquirer_symbol: z.string().meta({ description: 'Symbol of the acquirer' }).exactOptional(),
  effective_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: z.iso.date().min(1).meta({ description: 'The payable date' }),
})

export type CommonMAActivityV2 = z.infer<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonMAActivityV2Schema),
    z.object({
      acquiree_qty: z.string().meta({ description: 'Quantity of the acquiree' }),
      acquirer_qty: z.string().meta({ description: 'Quantity of the acquirer' }).exactOptional(),
      cash_payout: z.string().meta({ description: 'The cash payout' }).exactOptional(),
      cash_rate: z.string().meta({ description: 'The cash rate' }).exactOptional(),
    }),
  )
  .meta({ description: 'Merger and acquisition' })

export type MAActivityV2 = z.infer<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'New CUSIP for the name change' }),
  new_symbol: z.string().meta({ description: 'New symbol for the name change' }),
  old_cusip: z.string().meta({ description: 'Old CUSIP for the name change' }),
  old_symbol: z.string().meta({ description: 'Old symbol for the name change' }),
})

export type CommonNCActivityV2 = z.infer<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonNCActivityV2Schema),
    z.object({ position_qty: z.string().meta({ description: 'The position quantity' }) }),
  )
  .meta({ description: 'Name change' })

export type NCActivityV2 = z.infer<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      ca_id: z.uuid().meta({ description: 'The unique identifier for this corporate action' }),
      cash_payout: z.string().meta({ description: 'The cash payout' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: z.iso.date().min(1).meta({ description: 'The payment date' }),
      qty: z.string().meta({ description: 'Quantity for the redemption' }),
    }),
  )
  .meta({ description: 'Redemption' })

export type FixedIncomeRedemptionActivityV2 = z.infer<typeof FixedIncomeRedemptionActivityV2Schema>

export const FixedIncomeInterestTypeSchema = z
  .enum(['coupon', 'accrued'])
  .meta({
    description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
    examples: ['accrued'],
  })

export type FixedIncomeInterestType = z.infer<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = z
  .object({
    accrued_interest_rate: z
      .string()
      .meta({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      })
      .exactOptional(),
    cash_payout: z.string().meta({ description: 'The cash payout for this interest activity' }),
    cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: z
      .string()
      .meta({ description: 'The entitled quantity (principal / face amount)', examples: ['1000'] }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: z
      .string()
      .meta({ description: 'The ISIN of the security involved with the activity' })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
      })
      .exactOptional(),
    parent_id: z
      .uuid()
      .meta({
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
      })
      .exactOptional(),
    payment_date: z.iso.date().meta({ description: 'The payment date' }).exactOptional(),
    price: z
      .string()
      .meta({ description: 'Call price used for accrued-interest-on-call variants' })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'Coupon rate amount (present for regular coupon payments)' })
      .exactOptional(),
    record_date: z.iso.date().meta({ description: 'The record date' }).exactOptional(),
  })
  .meta({
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  })

export type CommonFixedIncomeInterestActivityV2 = z.infer<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = z
  .intersection(CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema)
  .meta({ description: 'Fixed income interest (INT/FI)' })

export type FixedIncomeInterestActivityV2 = z.infer<typeof FixedIncomeInterestActivityV2Schema>

export const CommonREOActivityV2Schema = z
  .object({
    cash_payout: z.string().meta({ description: 'Cash payout amount' }).exactOptional(),
    cash_rate: z.string().meta({ description: 'Cash rate per share' }).exactOptional(),
    cusip: z.string().meta({ description: 'CUSIP received on this stock leg' }).exactOptional(),
    effective_date: z.iso
      .date()
      .meta({ description: 'Effective date of the reorganization' })
      .exactOptional(),
    isin: z.string().meta({ description: 'ISIN received on this stock leg' }).exactOptional(),
    new_rate: z.string().meta({ description: 'New ratio for this stock leg' }).exactOptional(),
    payable_date: z.iso.date().meta({ description: 'Payable date of the reorganization' }),
    qty: z.string().meta({ description: 'Quantity received on this stock leg' }).exactOptional(),
    removed_qty: z
      .string()
      .meta({ description: 'Positive quantity removed from the source position' })
      .exactOptional(),
    source_cusip: z.string().meta({ description: 'CUSIP of the source security' }),
    source_isin: z.string().meta({ description: 'ISIN of the source security' }).exactOptional(),
    source_qty: z.string().meta({ description: 'Source position quantity' }).exactOptional(),
    source_rate: z
      .string()
      .meta({ description: 'Source ratio for this stock leg' })
      .exactOptional(),
    source_symbol: z
      .string()
      .meta({ description: 'Symbol of the source security', examples: ['CEPT'] }),
    symbol: z
      .string()
      .meta({ description: 'Symbol received on this stock leg', examples: ['SECZ'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  })

export type CommonREOActivityV2 = z.infer<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = z
  .intersection(CommonCaActivityV2Schema, CommonREOActivityV2Schema)
  .meta({ description: 'Reorganization (REO)' })

export type REOActivityV2 = z.infer<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      expiration_date: z.iso
        .date()
        .meta({ description: 'The expiration date for the rights distribution' })
        .exactOptional(),
      new_cusip: z.string().meta({ description: 'The new CUSIP' }),
      new_qty: z.string().meta({ description: 'The new quantity' }),
      new_symbol: z.string().meta({ description: 'The new symbol' }),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z.string().meta({ description: 'The rate for the rights distribution' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      source_cusip: z.string().meta({ description: 'The source CUSIP' }),
      source_qty: z.string().meta({ description: 'The source quantity' }),
      source_symbol: z.string().meta({ description: 'The source symbol' }),
    }),
  )
  .meta({ description: 'Rights distribution' })

export type RightsDistributionActivityV2 = z.infer<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'CUSIP of the new security' }).exactOptional(),
  new_symbol: z.string().meta({ description: 'Symbol of the new security' }).exactOptional(),
  source_cusip: z.string().meta({ description: 'CUSIP of the parent security' }),
  source_symbol: z.string().meta({ description: 'Symbol of the parent security' }),
})

export type CommonVOFSubtypeActivityV2 = z.infer<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type RightsSubscriptionElectionActivityV2 = z.infer<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type TenderOfferActivityV2 = z.infer<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type ExchangeOfferActivityV2 = z.infer<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type WarrantExerciseElectionActivityV2 = z.infer<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      removed_qty: z.string().meta({ description: 'The removed quantity' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Worthless Removal' })

export type WRMActivityV2 = z.infer<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = z.intersection(
  CommonCaActivityV2Schema,
  z.object({
    new_contract_symbol: z.string().meta({ description: 'The new contract symbol' }),
    new_qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      })
      .exactOptional(),
    old_contract_symbol: z.string().meta({ description: 'The old contract symbol' }),
    old_qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      })
      .exactOptional(),
  }),
)

export type CommonOPCAActivityV2 = z.infer<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema)
  .meta({ description: 'Options corporate action of cash dividend or return of capital' })

export type OpcaCDIVActivityV2 = z.infer<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema)
  .meta({ description: 'Options corporate action of stock dividend' })

export type OpcaSDIVActivityV2 = z.infer<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonMAActivityV2Schema)
  .meta({ description: 'Options corporate action of Mergers & Acquisitions' })

export type OpcaMAActivityV2 = z.infer<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonNCActivityV2Schema)
  .meta({ description: 'Options corporate action of name changes' })

export type OpcaNCActivityV2 = z.infer<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema)
  .meta({ description: 'Options corporate action of spin-offs' })

export type OpcaSPINActivityV2 = z.infer<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      due_bill_redemption_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills related to the split are redeemed' })
        .exactOptional(),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of forward-splits' })

export type OpcaFSPLITActivityV2 = z.infer<typeof OpcaFSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      alternate_cusip: z
        .string()
        .meta({ description: 'CUSIP for the alternate security after the split' }),
      alternate_rate: z.string().meta({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: z
        .string()
        .meta({ description: 'Symbol for the alternate security after the split' }),
      effective_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When the unit split becomes effective' }),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: z
        .string()
        .meta({ description: 'The old symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of unit-splits' })

export type OpcaUSPLITActivityV2 = z.infer<typeof OpcaUSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the split' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of reverse-splits' })

export type OpcaRSPLITActivityV2 = z.infer<typeof OpcaRSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = z
  .intersection(
    CommonOPCAActivityV2Schema,
    z.object({
      cusip: z.string().meta({ description: 'The CUSIP of the underlying security' }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for the underlying capital gains distribution' })
        .exactOptional(),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the underlying security, when applicable' })
        .exactOptional(),
      long_term_rate: z
        .string()
        .meta({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for the underlying capital gains distribution' })
        .exactOptional(),
      rate: z
        .string()
        .meta({
          description:
            'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
        }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for the underlying capital gains distribution' })
        .exactOptional(),
      short_term_rate: z
        .string()
        .meta({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      symbol: z.string().meta({ description: 'The symbol of the underlying security' }),
    }),
  )
  .meta({
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  })

export type OpcaCGDActivityV2 = z.infer<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  z
    .looseObject({
      contract_symbol: z
        .string()
        .meta({ description: 'The contract symbol of the security involved with the activity' })
        .exactOptional(),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' })
        .exactOptional(),
    })
    .refine((val) => ['group_id'].every((key) => key in val))
    .meta({ description: 'Shared fields for option-related non-trade activity records.' }),
)

export type CommonOptionsActivityV2 = z.infer<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option assignment' })

export type OPASNActivityV2 = z.infer<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option exercise' })

export type OPEXCActivityV2 = z.infer<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option expiry' })

export type OPEXPActivityV2 = z.infer<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Trading activity that is paired with the assignment/exercise' })

export type OPTRDActivityV2 = z.infer<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option cash deliverable for non-standard contracts' })

export type OPCSHActivityV2 = z.infer<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      contra: z.string().meta({ description: 'Contra for the transfer' }),
      external_id: z.string().meta({ description: 'External ID of the transfer' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Free-of-payment (FOP) transfers' })

export type FOPTActivityV2 = z.infer<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: z.uuid().meta({ description: 'The ref_id of the parent dividend' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
      tax_country: z
        .string()
        .meta({
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          examples: ['THA'],
        })
        .exactOptional(),
      tax_rate: z
        .string()
        .meta({
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          examples: ['0.15'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Dividend withholding for non resident aliens' })

export type DIVNRAActivityV2 = z.infer<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      parent_id: z.uuid().meta({ description: 'The ref_id of the parent dividend' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Dividend tax withholding (e.g. foreign withholding on global securities)' })

export type DIVWHActivityV2 = z.infer<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({ journal_id: z.uuid().meta({ description: "The journal's ID" }).exactOptional() }),
  )
  .meta({ description: 'Shared fields for journal non-trade activity records.' })

export type CommonJournalActivityV2 = z.infer<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = z
  .intersection(
    CommonJournalActivityV2Schema,
    z.object({
      issuer: z
        .string()
        .meta({
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          examples: ['xstocks'],
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Journal entry (stock)' })

export type JNLSActivityV2 = z.infer<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = z
  .intersection(CommonJournalActivityV2Schema, z.object({}))
  .meta({ description: 'Journal entry (cash)' })

export type JNLCActivityV2 = z.infer<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      bank_transaction_id: z
        .uuid()
        .meta({ description: "The bank transaction's ID" })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Cash withdrawal' })

export type CSWActivityV2 = z.infer<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      execution_id: z
        .uuid()
        .meta({
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        })
        .exactOptional(),
      order_id: z
        .uuid()
        .meta({
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        })
        .exactOptional(),
      parent_id: z
        .uuid()
        .meta({
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        })
        .exactOptional(),
      swap_rate: z
        .string()
        .meta({ description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Fee' })

export type FEEActivityV2 = z.infer<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({ transfer_id: z.uuid().meta({ description: "The transfer's ID" }) }),
  )
  .meta({ description: 'Instant funding memopost' })

export type MEMActivityV2 = z.infer<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      symbol: z
        .string()
        .meta({ description: 'The symbol of the asset involved with the on chain transaction' }),
      transfer_id: z
        .uuid()
        .meta({ description: 'The transfer ID of the associated deposit or withdrawal' }),
    }),
  )
  .meta({
    description: 'On chain transaction (blockchain deposit/withdrawal)',
    examples: [
      {
        symbol: 'USDCUSD',
        system_date: '2026-07-31',
        transfer_id: '08d7a129-bd3e-4480-94ff-1a7288166845',
      },
    ],
  })

export type OCTActivityV2 = z.infer<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      order_id: z
        .uuid()
        .meta({ description: 'Order ID of the conversion, when the activity has one.' })
        .exactOptional(),
      swap_rate: z
        .string()
        .meta({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Currency conversion.' })

export type FXTRDActivityV2 = z.infer<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = z.xor([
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

export type ActivityV2DetailNTA = z.infer<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = z
  .intersection(
    ActivityEventV2CommonFieldsSchema,
    z.object({ details: z.xor([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  )
  .meta({ description: 'Represents an account activity, sent over the Event Streaming API.' })

export type ActivityEventV2 = z.infer<typeof ActivityEventV2Schema>

export const ActivitySubTypeSchema = z
  .string()
  .meta({
    description:
      'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
  })

export type ActivitySubType = z.infer<typeof ActivitySubTypeSchema>

export const ActivityTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
    examples: ['FILL'],
  })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const ActivityTypeFilterSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  })

export type ActivityTypeFilter = z.infer<typeof ActivityTypeFilterSchema>

export const AddAssetToWatchlistRequestSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description:
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        examples: ['AAPL'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request format used for appending an asset to an existing watchlist.' })

export type AddAssetToWatchlistRequest = z.infer<typeof AddAssetToWatchlistRequestSchema>

export const AdvancedInstructionsSchema = z
  .object({
    algorithm: z
      .enum(['DMA', 'TWAP', 'VWAP'])
      .meta({
        description: 'The advanced routing algorithm to use for the order',
        examples: ['DMA'],
      })
      .exactOptional(),
    destination: z
      .enum(['NYSE', 'NASDAQ', 'ARCA', 'IEX', 'MEMX'])
      .meta({ description: 'Target exchange for order execution', examples: ['NYSE'] })
      .exactOptional(),
    display_qty: z
      .string()
      .meta({
        description:
          'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
        examples: ['100'],
      })
      .exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the algorithm is to be done executing. Must be within current market trading hours',
        examples: ['2025-07-21T15:30:00-04:00'],
      })
      .exactOptional(),
    max_percentage: z
      .string()
      .meta({
        description:
          "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
        examples: ['0.314'],
      })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the algorithm is to start executing. Must be within current market trading hours',
        examples: ['2025-07-21T09:30:00-04:00'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AdvancedInstructions = z.infer<typeof AdvancedInstructionsSchema>

export const AssetAttributeSchema = z
  .enum([
    'ptp_no_exception',
    'ptp_with_exception',
    'ipo',
    'has_options',
    'options_late_close',
    'fractional_eh_enabled',
    'overnight_tradable',
    'overnight_halted',
  ])
  .meta({
    description:
      "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
    examples: ['ptp_no_exception'],
  })

export type AssetAttribute = z.infer<typeof AssetAttributeSchema>

export const AssetClassSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
    examples: ['us_equity'],
  })

export type AssetClass = z.infer<typeof AssetClassSchema>

export const ExchangeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    examples: ['NYSE'],
  })

export type Exchange = z.infer<typeof ExchangeSchema>

export const AssetsSchema = z
  .object({
    attributes: z
      .array(AssetAttributeSchema)
      .meta({ examples: [['ptp_no_exception', 'ipo']] })
      .exactOptional(),
    borrow_status: z
      .enum(['easy_to_borrow', 'hard_to_borrow'])
      .meta({
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        examples: ['easy_to_borrow'],
      })
      .exactOptional(),
    class: AssetClassSchema,
    cusip: z
      .string()
      .nullable()
      .meta({
        description:
          'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
        examples: ['987654321'],
      })
      .exactOptional(),
    exchange: ExchangeSchema,
    fractionable: z.boolean().meta({ description: 'Asset is fractionable or not' }),
    id: z
      .uuid()
      .meta({
        description:
          'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
      }),
    maintenance_margin_requirement: z
      .number()
      .meta({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      })
      .exactOptional(),
    margin_requirement_long: z
      .string()
      .meta({
        description:
          "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
        examples: ['100'],
      })
      .exactOptional(),
    margin_requirement_short: z
      .string()
      .meta({
        description:
          "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
        examples: ['30'],
      })
      .exactOptional(),
    marginable: z.boolean().meta({ description: 'Asset is marginable or not' }),
    min_order_size: z
      .string()
      .meta({ description: 'Minimum order size. Field available for crypto only.' })
      .exactOptional(),
    min_trade_increment: z
      .string()
      .meta({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      })
      .exactOptional(),
    name: z.string().min(1).meta({ description: 'The official name of the asset' }),
    price_increment: z
      .string()
      .meta({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      })
      .exactOptional(),
    shortable: z.boolean().meta({ description: 'Asset is shortable or not' }),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'active or inactive', examples: ['active'] }),
    symbol: z.string().meta({ description: 'The symbol of the asset', examples: ['AAPL'] }),
    tradable: z.boolean().meta({ description: 'Asset is tradable on Alpaca or not' }),
  })
  .meta({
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
  })

export type Assets = z.infer<typeof AssetsSchema>

export const CanceledOrderResponseSchema = z
  .object({
    id: z.uuid().meta({ description: 'orderId' }).exactOptional(),
    status: z
      .int()
      .meta({ description: 'http response code', examples: [200] })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a request to cancel and order',
    examples: [{ id: 'd56ba3ea-6d04-48ce-8175-817e242ee608', status: 200 }],
  })

export type CanceledOrderResponse = z.infer<typeof CanceledOrderResponseSchema>

export const ClosePositionErrorSchema = z
  .looseObject({
    available: z
      .string()
      .meta({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      })
      .exactOptional(),
    code: z
      .int()
      .meta({
        description:
          'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
      }),
    existing_qty: z
      .string()
      .meta({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      })
      .exactOptional(),
    held_for_options: z
      .string()
      .meta({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      })
      .exactOptional(),
    held_for_orders: z
      .string()
      .meta({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'Human-readable reason for the rejection.' }),
    symbol: z
      .string()
      .meta({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'available',
          'code',
          'existing_qty',
          'held_for_options',
          'held_for_orders',
          'message',
          'symbol',
        ].includes(key) || z.string().safeParse(value).success,
    ),
  )
  .meta({
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  })

export type ClosePositionError = z.infer<typeof ClosePositionErrorSchema>

export const CorporateActionCaTypeSchema = z
  .enum(['Spinoff', 'Merger', 'Split', 'Reorg', 'Dividend'])
  .meta({ description: 'The type of corporate action.', examples: ['Dividend'] })

export type CorporateActionCaType = z.infer<typeof CorporateActionCaTypeSchema>

export const CorporateAnnouncementSchema = z
  .object({
    ca_sub_type: z.string().exactOptional(),
    ca_type: CorporateActionCaTypeSchema.exactOptional(),
    cash: z.string().exactOptional(),
    corporate_action_id: z.string().exactOptional(),
    declaration_date: z.iso.date().exactOptional(),
    effective_date: z.iso.date().exactOptional(),
    ex_date: z.iso.date().exactOptional(),
    id: z.string().exactOptional(),
    initiating_original_cusip: z.string().exactOptional(),
    initiating_symbol: z.string().exactOptional(),
    new_rate: z.string().exactOptional(),
    old_rate: z.string().exactOptional(),
    payable_date: z.iso.date().exactOptional(),
    record_date: z.iso.date().exactOptional(),
    target_original_cusip: z.string().exactOptional(),
    target_symbol: z.string().exactOptional(),
  })
  .meta({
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
  })

export type CorporateAnnouncement = z.infer<typeof CorporateAnnouncementSchema>

export const CreateLocateRequestSchema = z
  .object({
    all_or_none: z
      .boolean()
      .default(false)
      .meta({
        description: 'Reject the locate unless the full requested quantity is available.',
        examples: [false],
      })
      .exactOptional(),
    limit_price: z
      .string()
      .nullable()
      .meta({
        description:
          'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
        examples: ['0.05'],
      })
      .exactOptional(),
    qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
        examples: [100],
      }),
    symbol: z.string().meta({ description: 'Stock symbol.', examples: ['TSLA'] }),
  })
  .meta({
    description: 'Request to locate shares for a short sale.',
    examples: [{ all_or_none: false, limit_price: '0.05', qty: 100, symbol: 'TSLA' }],
  })

export type CreateLocateRequest = z.infer<typeof CreateLocateRequestSchema>

export const PositionIntentSchema = z
  .enum(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'])
  .meta({ description: 'Represents the desired position strategy.', examples: ['buy_to_open'] })

export type PositionIntent = z.infer<typeof PositionIntentSchema>

export const OrderSideSchema = z
  .enum(['buy', 'sell'])
  .meta({
    description:
      'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
    examples: ['buy'],
  })

export type OrderSide = z.infer<typeof OrderSideSchema>

export const MLegOrderLegSchema = z
  .object({
    position_intent: PositionIntentSchema.exactOptional(),
    ratio_qty: z
      .string()
      .meta({
        description:
          'proportional quantity of this leg in relation to the overall multi-leg order qty',
      }),
    side: OrderSideSchema.exactOptional(),
    symbol: z.string().meta({ description: 'symbol or asset ID to identify the asset to trade' }),
  })
  .meta({ description: 'Represents an individual leg of a multi-leg options order.' })

export type MLegOrderLeg = z.infer<typeof MLegOrderLegSchema>

export const OrderClassSchema = z
  .enum(['simple', 'bracket', 'oco', 'oto', 'mleg', ''])
  .meta({
    description:
      'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
    examples: ['bracket'],
  })

export type OrderClass = z.infer<typeof OrderClassSchema>

export const TimeInForceSchema = z
  .enum(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok'])
  .meta({
    description:
      'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
    examples: ['day'],
  })

export type TimeInForce = z.infer<typeof TimeInForceSchema>

export const OrderTypeSchema = z
  .enum(['market', 'limit', 'stop', 'stop_limit', 'trailing_stop'])
  .meta({
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    examples: ['market'],
  })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = z
  .object({
    advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
    client_order_id: z
      .string()
      .max(128)
      .meta({
        description:
          'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
        examples: ['5680c4bc-9ac1-4a12-a44c-df427ba53032'],
      })
      .exactOptional(),
    extended_hours: z
      .boolean()
      .meta({
        description:
          '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
        examples: [false],
      })
      .exactOptional(),
    legs: z
      .array(MLegOrderLegSchema)
      .max(4)
      .meta({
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
      })
      .exactOptional(),
    limit_price: z
      .string()
      .meta({
        description:
          'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
        examples: ['150'],
      })
      .exactOptional(),
    notional: z
      .string()
      .meta({
        description:
          'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
        examples: ['500'],
      })
      .exactOptional(),
    order_class: OrderClassSchema.exactOptional(),
    position_intent: PositionIntentSchema.exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
        examples: ['2'],
      })
      .exactOptional(),
    side: OrderSideSchema.exactOptional(),
    stop_loss: z
      .object({
        limit_price: z
          .string()
          .meta({ examples: ['3.14'] })
          .exactOptional(),
        stop_price: z
          .string()
          .meta({ examples: ['3.14'] })
          .exactOptional(),
      })
      .meta({ description: 'Takes in string/number values for stop_price and limit_price' })
      .exactOptional(),
    stop_price: z
      .string()
      .meta({ description: 'required if type is `stop` or `stop_limit`', examples: ['140'] })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
        examples: ['AAPL'],
      })
      .exactOptional(),
    take_profit: z
      .object({
        limit_price: z
          .string()
          .meta({ examples: ['3.14'] })
          .exactOptional(),
      })
      .meta({ description: 'Takes in a string/number value for limit_price' })
      .exactOptional(),
    time_in_force: TimeInForceSchema,
    trail_percent: z
      .string()
      .meta({
        description: 'this or `trail_price` is required if type is `trailing_stop`',
        examples: ['1.5'],
      })
      .exactOptional(),
    trail_price: z
      .string()
      .meta({
        description: 'this or `trail_percent` is required if type is `trailing_stop`',
        examples: ['1.00'],
      })
      .exactOptional(),
    type: OrderTypeSchema,
  })
  .meta({ description: 'Represents a request to create an order.' })

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>

export const CreateWatchlistRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The watchlist name.', examples: ['Tech Stocks'] }),
    symbols: z
      .array(z.string())
      .meta({
        description:
          'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        examples: [['AAPL', 'TSLA', 'AAPL250620C00100000']],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request format used for creating a new watchlist with a set of assets and name.',
  })

export type CreateWatchlistRequest = z.infer<typeof CreateWatchlistRequestSchema>

export const CryptoChainSchema = z
  .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
  .meta({ description: 'Chain identifier for multi-chain crypto assets.', examples: ['ETH'] })

export type CryptoChain = z.infer<typeof CryptoChainSchema>

export const TravelRuleManualEntrySchema = z
  .object({
    vasp_name: z
      .string()
      .meta({ description: 'The name of the receiving exchange.', examples: ['Alpaca'] }),
    vasp_website: z
      .url()
      .meta({
        description: "The receiving exchange's website.",
        examples: ['https://alpaca.markets'],
      }),
  })
  .meta({
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  })

export type TravelRuleManualEntry = z.infer<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = z
  .object({
    beneficiary_country_of_residence: z
      .string()
      .meta({
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
        examples: ['US'],
      })
      .exactOptional(),
    beneficiary_entity_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's legal entity name (required for legal entities)",
        examples: ['Alpaca Crypto LLC'],
      })
      .exactOptional(),
    beneficiary_family_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's last name (required for natural persons)",
        examples: ['Doe'],
      })
      .exactOptional(),
    beneficiary_geographic_address_building_number: z
      .string()
      .meta({
        description: "Building number in the beneficiary's geographic address.",
        examples: ['1'],
      })
      .exactOptional(),
    beneficiary_geographic_address_country: z
      .string()
      .meta({
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        examples: ['US'],
      })
      .exactOptional(),
    beneficiary_geographic_address_post_code: z
      .string()
      .meta({
        description: "Postal code in the beneficiary's geographic address.",
        examples: ['10001'],
      })
      .exactOptional(),
    beneficiary_geographic_address_street_name: z
      .string()
      .meta({
        description: "Street name in the beneficiary's geographic address.",
        examples: ['Main Street'],
      })
      .exactOptional(),
    beneficiary_geographic_address_town_name: z
      .string()
      .meta({
        description: "Town or city in the beneficiary's geographic address.",
        examples: ['New York'],
      })
      .exactOptional(),
    beneficiary_given_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's first name (required for natural persons)",
        examples: ['John'],
      })
      .exactOptional(),
    beneficiary_is_self_hosted: z
      .boolean()
      .meta({
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
        examples: [true],
      })
      .exactOptional(),
    beneficiary_manual_entry: TravelRuleManualEntrySchema.exactOptional(),
    beneficiary_vasp_id: z
      .string()
      .regex(/^did:[a-zA-Z0-9]*:.*$/)
      .meta({
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  })

export type TravelRuleInfo = z.infer<typeof TravelRuleInfoSchema>

export const CreateWhitelistedAddressRequestSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'The address to be whitelisted',
        examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
      })
      .exactOptional(),
    asset: z
      .string()
      .meta({
        description: 'Symbol of underlying asset for the whitelisted address',
        examples: ['USDT'],
      })
      .exactOptional(),
    chain: CryptoChainSchema.exactOptional(),
    travel_rule_info: TravelRuleInfoSchema.exactOptional(),
  })
  .meta({ description: 'Request format used for whitelisting a crypto address for transfers.' })

export type CreateWhitelistedAddressRequest = z.infer<typeof CreateWhitelistedAddressRequestSchema>

export const TransferDirectionSchema = z
  .enum(['INCOMING', 'OUTGOING'])
  .meta({ examples: ['INCOMING'] })

export type TransferDirection = z.infer<typeof TransferDirectionSchema>

export const CryptoTransferStatusSchema = z
  .enum(['PROCESSING', 'FAILED', 'COMPLETE'])
  .meta({ examples: ['PROCESSING'] })

export type CryptoTransferStatus = z.infer<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'Amount of transfer denominated in the underlying crypto asset' })
      .exactOptional(),
    asset: z
      .string()
      .meta({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' })
      .exactOptional(),
    chain: z
      .string()
      .meta({ description: 'Underlying network for given transfer' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when transfer was created' })
      .exactOptional(),
    direction: TransferDirectionSchema.exactOptional(),
    fees: z.string().exactOptional(),
    from_address: z
      .string()
      .meta({ description: 'Originating address of the transfer' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The crypto transfer ID' }).exactOptional(),
    network_fee: z.string().exactOptional(),
    status: CryptoTransferStatusSchema.exactOptional(),
    to_address: z
      .string()
      .meta({ description: 'Destination address of the transfer' })
      .exactOptional(),
    tx_hash: z
      .string()
      .meta({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' })
      .exactOptional(),
    usd_value: z
      .string()
      .meta({ description: 'Equivalent USD value at time of transfer' })
      .exactOptional(),
  })
  .meta({
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  })

export type CryptoTransfer = z.infer<typeof CryptoTransferSchema>

export const CryptoWalletSchema = z.object({
  address: z.string().exactOptional(),
  chain: z.string().exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp (RFC3339) of account creation.' })
    .exactOptional(),
})

export type CryptoWallet = z.infer<typeof CryptoWalletSchema>

export const ErrorSchema = z.object({
  code: z
    .number()
    .meta({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
  message: z.string().meta({ description: 'Human-readable reason for the rejection.' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'API error response.' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ExchangeForPositionSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
    examples: ['NYSE'],
  })

export type ExchangeForPosition = z.infer<typeof ExchangeForPositionSchema>

export const LocateQuoteErrorSchema = z
  .object({
    code: z
      .enum([
        'symbol_not_found',
        'easy_to_borrow',
        'threshold_security',
        'corporate_action',
        'quote_unavailable',
      ])
      .meta({ description: 'Error code.', examples: ['symbol_not_found'] }),
    message: z.string().meta({ description: 'Error message.', examples: ['symbol not found'] }),
    symbol: z
      .string()
      .meta({ description: 'Requested stock symbol that could not be quoted.', examples: ['FB'] }),
  })
  .meta({
    description: 'Error returned for a symbol that could not be quoted.',
    examples: [{ code: 'symbol_not_found', message: 'symbol not found', symbol: 'META' }],
  })

export type LocateQuoteError = z.infer<typeof LocateQuoteErrorSchema>

export const LocateQuoteSchema = z
  .object({
    available_qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Available locate quantity.', examples: [1000] }),
    price: z
      .string()
      .meta({
        description: 'Locate fee per share. Omitted when no quantity is available.',
        examples: ['0.0123'],
      })
      .exactOptional(),
    quoted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the quote was issued.', examples: ['2026-01-02T15:04:05Z'] }),
    symbol: z.string().meta({ description: 'Stock symbol.', examples: ['TSLA'] }),
  })
  .meta({
    description: 'Current locate pricing and availability for a symbol.',
    examples: [
      { available_qty: 1000, price: '0.0123', quoted_at: '2026-01-02T15:04:05Z', symbol: 'TSLA' },
    ],
  })

export type LocateQuote = z.infer<typeof LocateQuoteSchema>

export const ListLocateQuotesResponseSchema = z
  .object({
    errors: z
      .array(LocateQuoteErrorSchema)
      .meta({ description: 'Symbols that could not be quoted.' })
      .exactOptional(),
    quotes: z
      .array(LocateQuoteSchema)
      .meta({ description: 'Locate quotes returned for requested symbols.' }),
  })
  .meta({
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
  })

export type ListLocateQuotesResponse = z.infer<typeof ListLocateQuotesResponseSchema>

export const LocateStatusSchema = z
  .enum(['active', 'expired', 'rejected'])
  .meta({ description: 'Locate status.', examples: ['active'] })

export type LocateStatus = z.infer<typeof LocateStatusSchema>

export const LocateSchema = z
  .object({
    all_or_none: z
      .boolean()
      .meta({ description: 'Whether the request required the full quantity.', examples: [false] }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time when the locate was created.',
        examples: ['2026-01-02T15:04:05Z'],
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Time when the active locate expires. Omitted when rejected.',
        examples: ['2026-01-03T01:00:00Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Locate ID.', examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
    limit_price: z
      .string()
      .nullable()
      .meta({
        description: 'Maximum acceptable fee per share from the request.',
        examples: ['0.05'],
      })
      .exactOptional(),
    located_price: z
      .string()
      .nullable()
      .meta({
        description: 'Locate fee per share in USD. Omitted when rejected.',
        examples: ['0.05'],
      })
      .exactOptional(),
    located_qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of shares located. Omitted when rejected.', examples: [100] })
      .exactOptional(),
    rejection_reason: z
      .string()
      .nullable()
      .meta({
        description: 'Machine-readable rejection reason.',
        examples: ['inventory_unavailable'],
      })
      .exactOptional(),
    requested_qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of shares requested.', examples: [100] }),
    status: LocateStatusSchema,
    symbol: z.string().meta({ description: 'Stock symbol.', examples: ['TSLA'] }),
    total_fee: z
      .string()
      .nullable()
      .meta({ description: 'Total locate fee in USD. Omitted when rejected.', examples: ['5.00'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type Locate = z.infer<typeof LocateSchema>

export const ListLocatesResponseSchema = z
  .object({
    locates: z.array(LocateSchema).meta({ description: 'Locates matching the filter criteria.' }),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
      }),
  })
  .meta({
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
  })

export type ListLocatesResponse = z.infer<typeof ListLocatesResponseSchema>

export const LocateErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
        examples: ['invalid_symbols'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Error message.',
        examples: ['symbols must contain at most 100 unique symbols'],
      }),
  })
  .meta({
    description:
      'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
  })

export type LocateError = z.infer<typeof LocateErrorSchema>

export const NextPageTokenSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
    examples: ['MTAwMA=='],
  })

export type NextPageToken = z.infer<typeof NextPageTokenSchema>

export const NonTradeActivitiesSchema = z
  .object({
    activity_sub_type: ActivitySubTypeSchema.exactOptional(),
    activity_type: ActivityTypeSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
        examples: ['USD'],
      })
      .exactOptional(),
    cusip: z
      .string()
      .meta({
        description:
          'The CUSIP of the security involved with the activity. Not present for all activity types.',
      })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the activity occurred or on which the transaction associated with the activity settled.',
      })
      .exactOptional(),
    group_id: z
      .string()
      .meta({ description: 'ID used to link activities who share a sibling relationship.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      })
      .exactOptional(),
    net_amount: z
      .string()
      .meta({
        description: 'The net amount of money (positive or negative) associated with the activity.',
      })
      .exactOptional(),
    per_share_amount: z
      .string()
      .meta({
        description:
          'For dividend activities, the average amount paid per share. Not present for other activity types.',
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
      })
      .exactOptional(),
    status: z
      .enum(['executed', 'correct', 'canceled'])
      .meta({ description: 'The activity status.' })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security involved with the activity. Not present for all activity types.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type NonTradeActivities = z.infer<typeof NonTradeActivitiesSchema>

export const OptionDeliverableSchema = z.object({
  allocation_percentage: z
    .string()
    .meta({
      description:
        'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
      examples: ['100'],
    }),
  amount: z
    .string()
    .meta({
      description:
        'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
      examples: ['100'],
    }),
  asset_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    })
    .exactOptional(),
  delayed_settlement: z
    .boolean()
    .meta({
      description:
        'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
      examples: [false],
    }),
  settlement_method: z
    .enum(['BTOB', 'CADF', 'CAFX', 'CCC'])
    .meta({
      description:
        'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
      examples: ['CCC'],
    }),
  settlement_type: z
    .enum(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5'])
    .meta({
      description:
        'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
      examples: ['T+2'],
    }),
  symbol: z
    .string()
    .meta({
      description:
        'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
      examples: ['AAPL'],
    }),
  type: z
    .enum(['cash', 'equity'])
    .meta({
      description:
        'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
      examples: ['equity'],
    }),
})

export type OptionDeliverable = z.infer<typeof OptionDeliverableSchema>

export const OptionContractStyleSchema = z
  .enum(['american', 'european'])
  .meta({ description: 'The style of the option contract.', examples: ['american'] })

export type OptionContractStyle = z.infer<typeof OptionContractStyleSchema>

export const OptionContractTypeSchema = z
  .enum(['call', 'put'])
  .meta({ description: 'The type of the option contract.', examples: ['call'] })

export type OptionContractType = z.infer<typeof OptionContractTypeSchema>

export const OptionContractSchema = z.object({
  close_price: z
    .string()
    .meta({ description: 'The close price of the option contract.', examples: ['148.38'] })
    .exactOptional(),
  close_price_date: z.iso
    .date()
    .meta({ description: 'The date of the close price data.', examples: ['2023-12-11'] })
    .exactOptional(),
  deliverables: z
    .array(OptionDeliverableSchema)
    .meta({
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    })
    .exactOptional(),
  expiration_date: z.iso
    .date()
    .meta({ description: 'The expiration date of the option contract.', examples: ['2025-06-20'] }),
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the option contract.',
      examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
    }),
  multiplier: z
    .string()
    .meta({
      description:
        'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
      examples: ['100'],
    }),
  name: z
    .string()
    .meta({
      description: 'The name of the option contract.',
      examples: ['AAPL Jun 20 2025 100 Call'],
    }),
  open_interest: z
    .string()
    .meta({ description: 'The open interest of the option contract.', examples: ['237'] })
    .exactOptional(),
  open_interest_date: z.iso
    .date()
    .meta({ description: 'The date of the open interest data.', examples: ['2023-12-11'] })
    .exactOptional(),
  ppind: z
    .boolean()
    .meta({
      description:
        'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
      examples: [true],
    }),
  root_symbol: z
    .string()
    .meta({ description: 'The root symbol of the option contract.', examples: ['AAPL'] })
    .exactOptional(),
  size: z
    .string()
    .meta({
      description:
        'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
      examples: ['100'],
    }),
  status: z
    .enum(['active', 'inactive'])
    .meta({ description: 'The status of the option contract.', examples: ['active'] }),
  strike_price: z
    .string()
    .meta({ description: 'The strike price of the option contract.', examples: ['100'] }),
  style: OptionContractStyleSchema,
  symbol: z
    .string()
    .meta({
      description: 'The symbol representing the option contract.',
      examples: ['AAPL250620C00100000'],
    }),
  tradable: z
    .boolean()
    .meta({ description: 'Indicates whether the option contract is tradable.', examples: [true] }),
  type: OptionContractTypeSchema,
  underlying_asset_id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the underlying asset.',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
  underlying_symbol: z
    .string()
    .meta({ description: 'The underlying symbol of the option contract.', examples: ['AAPL'] }),
})

export type OptionContract = z.infer<typeof OptionContractSchema>

export const OptionContractsResponseSchema = z
  .object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    option_contracts: z
      .array(OptionContractSchema)
      .meta({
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
  })
  .meta({ description: 'Paginated list of option contracts.' })

export type OptionContractsResponse = z.infer<typeof OptionContractsResponseSchema>

export const OrderGroupRoleSchema = z
  .enum(['entry', 'take_profit', 'stop_loss'])
  .meta({
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    examples: ['take_profit'],
  })

export type OrderGroupRole = z.infer<typeof OrderGroupRoleSchema>

export const OrderStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
    examples: ['new'],
  })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const OrderLegSchema = z
  .object({
    asset_class: AssetClassSchema.exactOptional(),
    asset_id: z
      .uuid()
      .meta({ description: 'Asset ID (For options this represents the option contract ID)' })
      .exactOptional(),
    canceled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    client_order_id: z
      .string()
      .max(128)
      .meta({ description: 'Client unique order ID' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    expired_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    extended_hours: z
      .boolean()
      .meta({ description: 'If true, eligible for execution outside regular trading hours.' })
      .exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filled_avg_price: z
      .string()
      .nullable()
      .meta({ description: 'Filled average price' })
      .exactOptional(),
    filled_qty: z.string().min(1).meta({ description: 'Filled quantity' }).exactOptional(),
    group_id: z
      .uuid()
      .meta({
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      })
      .exactOptional(),
    group_role: OrderGroupRoleSchema.exactOptional(),
    hwm: z
      .string()
      .nullable()
      .meta({
        description:
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Order ID' }).exactOptional(),
    legs: z
      .array(z.object({}))
      .max(0)
      .nullable()
      .meta({
        description:
          'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
        examples: [null],
      })
      .exactOptional(),
    limit_price: z.string().nullable().meta({ description: 'Limit price' }).exactOptional(),
    notional: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
    order_class: OrderClassSchema.exactOptional(),
    order_type: z
      .string()
      .meta({ description: 'Deprecated in favour of the field "type".', deprecated: true })
      .exactOptional(),
    position_intent: PositionIntentSchema.exactOptional(),
    qty: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
      }),
    replaced_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    replaced_by: z
      .uuid()
      .nullable()
      .meta({ description: 'The order ID that this order was replaced by' })
      .exactOptional(),
    replaces: z
      .uuid()
      .nullable()
      .meta({ description: 'The order ID that this order replaces' })
      .exactOptional(),
    side: OrderSideSchema,
    status: OrderStatusSchema.exactOptional(),
    stop_price: z.string().nullable().meta({ description: 'Stop price' }).exactOptional(),
    submitted_at: z.iso.datetime({ offset: true }).exactOptional(),
    symbol: z.string().min(1).meta({ description: 'Asset symbol' }),
    time_in_force: TimeInForceSchema,
    trail_percent: z
      .string()
      .nullable()
      .meta({
        description: 'The percent value away from the high water mark for trailing stop orders.',
      })
      .exactOptional(),
    trail_price: z
      .string()
      .nullable()
      .meta({
        description: 'The dollar value away from the high water mark for trailing stop orders.',
      })
      .exactOptional(),
    type: OrderTypeSchema,
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
  })

export type OrderLeg = z.infer<typeof OrderLegSchema>

export const OrderSchema = z
  .object({
    asset_class: AssetClassSchema.exactOptional(),
    asset_id: z
      .uuid()
      .meta({ description: 'Asset ID (For options this represents the option contract ID)' })
      .exactOptional(),
    canceled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    client_order_id: z
      .string()
      .max(128)
      .meta({ description: 'Client unique order ID' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    expired_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    extended_hours: z
      .boolean()
      .meta({ description: 'If true, eligible for execution outside regular trading hours.' })
      .exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filled_avg_price: z
      .string()
      .nullable()
      .meta({ description: 'Filled average price' })
      .exactOptional(),
    filled_qty: z.string().min(1).meta({ description: 'Filled quantity' }).exactOptional(),
    group_id: z
      .uuid()
      .meta({
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      })
      .exactOptional(),
    group_role: OrderGroupRoleSchema.exactOptional(),
    hwm: z
      .string()
      .nullable()
      .meta({
        description:
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Order ID' }).exactOptional(),
    legs: z
      .array(OrderLegSchema)
      .nullable()
      .meta({
        description:
          'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
        examples: [null],
      })
      .exactOptional(),
    limit_price: z.string().nullable().meta({ description: 'Limit price' }).exactOptional(),
    notional: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
      }),
    order_class: OrderClassSchema.exactOptional(),
    order_type: z
      .string()
      .meta({ description: 'Deprecated in favour of the field "type".', deprecated: true })
      .exactOptional(),
    position_intent: PositionIntentSchema.exactOptional(),
    qty: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
      })
      .exactOptional(),
    ratio_qty: z
      .string()
      .nullable()
      .meta({
        description:
          'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
      })
      .exactOptional(),
    replaced_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    replaced_by: z
      .uuid()
      .nullable()
      .meta({ description: 'The order ID that this order was replaced by' })
      .exactOptional(),
    replaces: z
      .uuid()
      .nullable()
      .meta({ description: 'The order ID that this order replaces' })
      .exactOptional(),
    side: OrderSideSchema.exactOptional(),
    status: OrderStatusSchema.exactOptional(),
    stop_price: z.string().nullable().meta({ description: 'Stop price' }).exactOptional(),
    submitted_at: z.iso.datetime({ offset: true }).exactOptional(),
    symbol: z
      .string()
      .min(1)
      .meta({ description: 'Asset symbol, required for all order classes except for `mleg`' })
      .exactOptional(),
    time_in_force: TimeInForceSchema,
    trail_percent: z
      .string()
      .nullable()
      .meta({
        description: 'The percent value away from the high water mark for trailing stop orders.',
      })
      .exactOptional(),
    trail_price: z
      .string()
      .nullable()
      .meta({
        description: 'The dollar value away from the high water mark for trailing stop orders.',
      })
      .exactOptional(),
    type: OrderTypeSchema,
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
  })

export type Order = z.infer<typeof OrderSchema>

export const PatchOrderRequestSchema = z
  .object({
    advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
    client_order_id: z
      .string()
      .max(128)
      .meta({
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
      })
      .exactOptional(),
    limit_price: z
      .string()
      .meta({
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        examples: ['3.14'],
      })
      .exactOptional(),
    notional: z
      .string()
      .meta({
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        examples: ['750'],
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
        examples: ['4'],
      })
      .exactOptional(),
    stop_price: z
      .string()
      .meta({
        description: 'required if original order type is limit or stop_limit',
        examples: ['3.14'],
      })
      .exactOptional(),
    time_in_force: TimeInForceSchema.exactOptional(),
    trail: z
      .string()
      .meta({
        description:
          'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
        examples: ['3.14'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  })

export type PatchOrderRequest = z.infer<typeof PatchOrderRequestSchema>

export const PortfolioHistoryTimeframeSchema = z
  .enum(['1D', '1H', '15Min', '5Min', '1Min'])
  .meta({ description: 'An interval, duration, or window of time.', examples: ['15Min'] })

export type PortfolioHistoryTimeframe = z.infer<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = z
  .object({
    base_value: z
      .number()
      .nullable()
      .meta({ description: 'Basis in dollar of the profit loss calculation.' }),
    base_value_asof: z.iso
      .date()
      .meta({
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        examples: ['2023-10-20'],
      })
      .exactOptional(),
    cashflow: z
      .record(z.string(), z.array(z.number()))
      .meta({
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      })
      .exactOptional(),
    equity: z
      .array(z.number().nullable())
      .meta({
        description:
          'Equity value of the account in dollar amount as of the end of each time window.',
      }),
    profit_loss: z
      .array(z.number().nullable())
      .meta({ description: 'Profit/loss in dollar from the base value.' }),
    profit_loss_pct: z
      .array(z.number().nullable())
      .meta({
        description: 'Profit/loss in percentage from the base value.',
        examples: [[0.001, 0.002]],
      }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
      }),
  })
  .meta({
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
  })

export type PortfolioHistory = z.infer<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = z
  .object({
    code: z.int().meta({ examples: [40010001] }),
    message: z.string().meta({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
  })
  .meta({ description: 'Error returned by the portfolio history endpoint.' })

export type PortfolioHistoryError = z.infer<typeof PortfolioHistoryErrorSchema>

export const USDPositionValuesSchema = z
  .object({
    avg_entry_price: z
      .string()
      .meta({ description: 'Average entry price of the position in USD', examples: ['71.43'] }),
    change_today: z
      .string()
      .meta({
        description: 'Percent change from last day price (by a factor of 1)',
        examples: ['0.67'],
      })
      .exactOptional(),
    cost_basis: z.string().meta({ description: 'Total cost basis in USD', examples: ['333.33'] }),
    current_price: z
      .string()
      .meta({ description: 'Current asset price per share in USD', examples: ['80.0'] })
      .exactOptional(),
    lastday_price: z
      .string()
      .meta({
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        examples: ['79.33'],
      })
      .exactOptional(),
    market_value: z
      .string()
      .meta({ description: 'Total market value of the position in USD', examples: ['400.00'] })
      .exactOptional(),
    unrealized_intraday_pl: z
      .string()
      .meta({ description: 'Unrealized profit/loss in USD for the day', examples: ['6.67'] })
      .exactOptional(),
    unrealized_intraday_plpc: z
      .string()
      .meta({
        description: 'Unrealized intraday profit/loss percent (by a factor of 1)',
        examples: ['0.0084'],
      })
      .exactOptional(),
    unrealized_pl: z
      .string()
      .meta({ description: 'Unrealized profit/loss in USD', examples: ['66.67'] })
      .exactOptional(),
    unrealized_plpc: z
      .string()
      .meta({ description: 'Unrealized profit/loss percent (by a factor of 1)', examples: ['0.2'] })
      .exactOptional(),
  })
  .meta({
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  })

export type USDPositionValues = z.infer<typeof USDPositionValuesSchema>

export const PositionSchema = z
  .object({
    asset_class: AssetClassSchema,
    asset_id: z
      .uuid()
      .meta({ description: 'Asset ID (For options this represents the option contract ID)' }),
    asset_marginable: z.boolean(),
    avg_entry_price: z.string().min(1).meta({ description: 'Average entry price of the position' }),
    avg_entry_swap_rate: z
      .string()
      .meta({
        description: 'The weighted-average exchange rate at the time the position was entered.',
      })
      .exactOptional(),
    change_today: z
      .string()
      .min(1)
      .meta({ description: 'Percent change from last day price (by a factor of 1)' }),
    cost_basis: z.string().min(1).meta({ description: 'Total cost basis in dollar' }),
    current_price: z.string().min(1).meta({ description: 'Current asset price per share' }),
    exchange: ExchangeForPositionSchema,
    lastday_price: z
      .string()
      .min(1)
      .meta({
        description:
          "Last day's asset price per share based on the closing value of the last trading day",
      }),
    market_value: z.string().min(1).meta({ description: 'Total dollar amount of the position' }),
    prev_swap_rate: z
      .string()
      .meta({ description: "The exchange rate as of the previous close (i.e. yesterday's rate)" })
      .exactOptional(),
    qty: z.string().min(1).meta({ description: 'The number of shares' }),
    qty_available: z
      .string()
      .min(1)
      .meta({
        description:
          'Total number of shares available minus open orders / locked for options covered call',
      })
      .exactOptional(),
    side: z.enum(['long', 'short']).meta({ description: 'long' }),
    swap_rate: z
      .string()
      .meta({
        description:
          'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
      })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol name of the asset', examples: ['AAPL'] }),
    unrealized_intraday_pl: z
      .string()
      .min(1)
      .meta({ description: 'Unrealized profit/loss in dollars for the day' }),
    unrealized_intraday_plpc: z
      .string()
      .min(1)
      .meta({ description: 'Unrealized profit/loss percent (by a factor of 1)' }),
    unrealized_pl: z.string().min(1).meta({ description: 'Unrealized profit/loss in dollars' }),
    unrealized_plpc: z
      .string()
      .min(1)
      .meta({ description: 'Unrealized profit/loss percent (by a factor of 1)' }),
    usd: USDPositionValuesSchema.exactOptional(),
  })
  .meta({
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
  })

export type Position = z.infer<typeof PositionSchema>

export const PositionClosedResponseSchema = z
  .object({
    body: z
      .xor([OrderSchema, ClosePositionErrorSchema])
      .meta({
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'HTTP status code for the attempt to close this position' }),
    symbol: z.string().meta({ description: 'Symbol name of the asset' }),
  })
  .meta({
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
  })

export type PositionClosedResponse = z.infer<typeof PositionClosedResponseSchema>

export const VASPSchema = z
  .object({
    address: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z
      .string()
      .meta({ description: 'ISO 3166-1 alpha-2 country code for the VASP.', examples: ['US'] })
      .exactOptional(),
    did: z
      .string()
      .regex(/^did:[a-zA-Z0-9]*:.*$/)
      .meta({
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      })
      .exactOptional(),
    emailDomain: z.string().exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Opaque identifier for the VASP directory record.',
        examples: ['vasp-1'],
      }),
    name: z.string(),
    postalCode: z.string().exactOptional(),
    state: z.string().exactOptional(),
    website: z.url().exactOptional(),
  })
  .meta({ description: 'Virtual Asset Service Provider returned by the directory search.' })

export type VASP = z.infer<typeof VASPSchema>

export const SearchVASPsResponseSchema = z
  .object({
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pages: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'Total count of matching records.', examples: [1] })
      .exactOptional(),
    vasps: z.array(VASPSchema).meta({ examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
  })
  .meta({ description: 'Paginated VASP directory search results.' })

export type SearchVASPsResponse = z.infer<typeof SearchVASPsResponseSchema>

export const TokenizationIssuerSchema = z
  .enum(['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks'])
  .meta({ description: "The tokenized asset's issuer", examples: ['xstocks'] })

export type TokenizationIssuer = z.infer<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = z
  .enum([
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
  ])
  .meta({ description: "The token's blockchain network", examples: ['solana'] })

export type TokenizationNetwork = z.infer<typeof TokenizationNetworkSchema>

export const TokenizationMintRequestSchema = z.object({
  client_request_id: z
    .string()
    .max(128)
    .meta({
      description:
        'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
    })
    .exactOptional(),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
  wallet_address: z
    .string()
    .meta({ description: 'The wallet address to receive the tokenized asset' }),
})

export type TokenizationMintRequest = z.infer<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = z
  .enum(['pending', 'rejected', 'completed'])
  .meta({ description: 'Status of the tokenization request', examples: ['completed'] })

export type TokenizationRequestStatus = z.infer<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = z.object({
  client_request_id: z
    .string()
    .meta({
      description:
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
  status: TokenizationRequestStatusSchema,
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the tokenization request set by Alpaca' }),
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
})

export type TokenizationMintResponse = z.infer<typeof TokenizationMintResponseSchema>

export const TokenizationTransferStatusSchema = z
  .enum(['pending', 'completed', 'rejected'])
  .meta({
    description:
      'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
    examples: ['completed'],
  })

export type TokenizationTransferStatus = z.infer<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestTypeSchema = z
  .enum(['mint', 'redeem'])
  .meta({ description: 'Tokenization request type', examples: ['mint'] })

export type TokenizationRequestType = z.infer<typeof TokenizationRequestTypeSchema>

export const TokenizationRequestSchema = z.object({
  account: z
    .string()
    .meta({
      description:
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
      deprecated: true,
    })
    .exactOptional(),
  client_account_id: z
    .uuid()
    .meta({
      description:
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      examples: ['06b9d76e-1733-460c-844e-48d1ae0f10c3'],
    })
    .exactOptional(),
  client_external_account_id: z
    .string()
    .meta({
      description:
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      examples: ['AP-EXT-001'],
    })
    .exactOptional(),
  client_request_id: z
    .string()
    .meta({
      description:
        'Authorized Participant-supplied label associated with this tokenization request',
      examples: ['ap-mint-2026-01-05-001'],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ examples: ['2026-01-02T15:04:05Z'] }),
  fees: z
    .string()
    .nullable()
    .meta({ description: 'Fees charged for this tokenization request', examples: [null] })
    .exactOptional(),
  issuer: TokenizationIssuerSchema,
  issuer_account: z
    .string()
    .meta({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      examples: ['AP-EXT-001'],
      deprecated: true,
    })
    .exactOptional(),
  issuer_request_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier of the tokenization request set by the issuer',
      examples: [null],
    })
    .exactOptional(),
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
      examples: ['10'],
    }),
  status: TokenizationRequestStatusSchema,
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol', examples: ['AAPLx'] }),
  tokenization_request_id: z
    .string()
    .meta({
      description: 'Unique identifier of the tokenization request set by Alpaca',
      examples: ['5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a'],
    }),
  transfer_status: TokenizationTransferStatusSchema.exactOptional(),
  tx_hash: z
    .string()
    .nullable()
    .meta({
      description: 'Transaction hash of the completed request on the blockchain',
      examples: [null],
    })
    .exactOptional(),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: z
    .string()
    .meta({ description: 'The underlying asset symbol', examples: ['AAPL'] }),
  updated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: [null] })
    .exactOptional(),
  wallet_address: z
    .string()
    .meta({
      description: 'The wallet address associated with this tokenization request',
      examples: ['5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz'],
    }),
})

export type TokenizationRequest = z.infer<typeof TokenizationRequestSchema>

export const TradingActivitiesSchema = z
  .object({
    activity_type: ActivityTypeSchema.exactOptional(),
    cum_qty: z
      .string()
      .meta({ description: 'The cumulative quantity of shares involved in the execution.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
      })
      .exactOptional(),
    leaves_qty: z
      .string()
      .meta({
        description:
          'For partially_filled orders, the quantity of shares that are left to be filled.\n',
      })
      .exactOptional(),
    order_id: z.uuid().meta({ description: 'The id for the order that filled.' }).exactOptional(),
    order_status: OrderStatusSchema.exactOptional(),
    price: z
      .string()
      .meta({ description: 'The per-share price that the trade was executed at.' })
      .exactOptional(),
    qty: z
      .string()
      .meta({ description: 'The number of shares involved in the trade execution.' })
      .exactOptional(),
    side: z
      .enum(['buy', 'sell', 'sell_short'])
      .meta({ description: 'Side of the fill. Includes `sell_short` when the fill short-sells.' })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'The symbol of the security being traded.', examples: ['AAPL'] })
      .exactOptional(),
    transaction_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the execution occurred.' })
      .exactOptional(),
    type: z
      .enum(['fill', 'partial_fill'])
      .meta({ description: 'fill or partial_fill', examples: ['fill'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type TradingActivities = z.infer<typeof TradingActivitiesSchema>

export const TravelRuleValidationErrorCodeSchema = z
  .enum([
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ])
  .meta({
    description: 'Machine-readable code identifying the travel rule validation failure.',
    examples: ['BENEFICIARY_NAME_REQUIRED'],
  })

export type TravelRuleValidationErrorCode = z.infer<typeof TravelRuleValidationErrorCodeSchema>

export const TravelRuleFieldOptionSchema = z
  .object({ description: z.string(), value: z.string() })
  .meta({
    description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
  })

export type TravelRuleFieldOption = z.infer<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = z
  .object({
    description: z.string(),
    field: z.string(),
    options: z
      .array(TravelRuleFieldOptionSchema)
      .nullable()
      .meta({
        description: "List of valid choices for 'enum' types. Null for simple strings or booleans.",
      })
      .exactOptional(),
    value_type: z.enum(['string', 'bool']),
  })
  .meta({ description: 'Request field required to complete a travel rule action.' })

export type TravelRuleRequiredField = z.infer<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = z
  .object({
    description: z.string(),
    name: z.string(),
    required_fields: z.array(TravelRuleRequiredFieldSchema).exactOptional(),
    type: z.enum(['REQUIRED', 'ONE_OF']),
  })
  .meta({ description: 'Action the client must take to satisfy travel rule requirements.' })

export type TravelRuleNextAction = z.infer<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = z
  .object({
    error_code: TravelRuleValidationErrorCodeSchema,
    message: z
      .string()
      .meta({
        examples: ["Please provide the beneficiary's name. Select one of the following options."],
      }),
    next_actions: z.array(TravelRuleNextActionSchema).meta({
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
  })
  .meta({ description: 'Travel rule validation failure and the actions required to correct it.' })

export type TravelRuleValidationError = z.infer<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = z
  .strictObject({ message: z.string().meta({ examples: ['travel_rule_info is missing'] }) })
  .meta({ description: 'A wallet error response.' })

export type WalletError = z.infer<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = z
  .xor([TravelRuleValidationErrorSchema, WalletErrorSchema])
  .meta({ description: 'A wallet or travel rule validation error.' })

export type TravelRuleErrorResponse = z.infer<typeof TravelRuleErrorResponseSchema>

export const UpdateWatchlistRequestSchema = z
  .union([z.any(), z.any()])
  .meta({
    description:
      'Request format used for updating an existing watchlist with a set of assets and/or a name.',
  })

export type UpdateWatchlistRequest = z.infer<typeof UpdateWatchlistRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = z
  .object({ travel_rule_info: TravelRuleInfoSchema })
  .meta({ description: 'Travel rule information to associate with a whitelisted address.' })

export type UpdateWhitelistedAddressTravelRuleInfoRequest = z.infer<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WalletFeeEstimateResponseSchema = z
  .object({
    fee: z
      .string()
      .meta({ examples: ['0.0505'] })
      .exactOptional(),
    network_fee: z
      .string()
      .meta({ examples: ['0.0825'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
  })

export type WalletFeeEstimateResponse = z.infer<typeof WalletFeeEstimateResponseSchema>

export const WatchlistSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'account ID' }),
    assets: z
      .array(AssetsSchema)
      .meta({
        description: 'the content of this watchlist, in the order as registered by the client',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid().meta({ description: 'watchlist id' }),
    name: z
      .string()
      .min(1)
      .meta({ description: 'user-defined watchlist name (up to 64 characters)' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({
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
  })

export type Watchlist = z.infer<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'account ID' }),
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid().meta({ description: 'watchlist id' }),
    name: z
      .string()
      .min(1)
      .meta({ description: 'user-defined watchlist name (up to 64 characters)' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({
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
  })

export type WatchlistWithoutAsset = z.infer<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = z.object({
  address: z.string().meta({ description: 'The whitelisted address' }).exactOptional(),
  asset: z
    .string()
    .meta({ description: 'Symbol of underlying asset for the whitelisted address' })
    .exactOptional(),
  chain: z
    .string()
    .meta({ description: 'Underlying network this address represents' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp (RFC3339) of account creation.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique ID for whitelisted address' }).exactOptional(),
  status: z
    .enum(['APPROVED', 'PENDING'])
    .meta({
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
    })
    .exactOptional(),
  travel_rule_info: TravelRuleInfoSchema.meta({
    description: 'Travel rule information associated with the whitelisted address.',
  }).exactOptional(),
})

export type WhitelistedAddress = z.infer<typeof WhitelistedAddressSchema>

export const BicSchema = z
  .string()
  .regex(/^[A-Z0-9]{11}$/)
  .length(11)
  .meta({ description: 'Business Identifier Code (BIC/SWIFT).', examples: ['IRVTUS3NXXX'] })

export type Bic = z.infer<typeof BicSchema>

export const CalendarDaySchema = z
  .object({
    core_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the core market session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      }),
    core_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the core market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      }),
    date: z.iso
      .date()
      .meta({ description: 'The date of the calendar day.', examples: ['2025-01-02'] }),
    lunch_end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time of the lunch session.' })
      .exactOptional(),
    lunch_start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start time of the lunch session.' })
      .exactOptional(),
    post_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the after-hours session.',
        examples: ['2025-01-02T20:00:00-05:00'],
      })
      .exactOptional(),
    post_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the after-hours session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      })
      .exactOptional(),
    pre_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the pre-market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      })
      .exactOptional(),
    pre_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the pre-market session.',
        examples: ['2025-01-02T04:00:00-05:00'],
      })
      .exactOptional(),
    settlement_date: z.iso
      .date()
      .meta({ description: 'The settlement date.', examples: ['2025-01-03'] })
      .exactOptional(),
  })
  .meta({ description: 'A calendar day.' })

export type CalendarDay = z.infer<typeof CalendarDaySchema>

export const MarketAcronymSchema = z
  .string()
  .meta({ description: 'The acronym of the market.', examples: ['NYSE'] })

export type MarketAcronym = z.infer<typeof MarketAcronymSchema>

export const MicSchema = z
  .string()
  .regex(/^[A-Z0-9]{4}$/)
  .length(4)
  .meta({ description: 'Market identifier code (ISO 10383).', examples: ['XNYS'] })

export type Mic = z.infer<typeof MicSchema>

export const MarketNameSchema = z
  .string()
  .meta({ description: 'The full name of the market.', examples: ['New York Stock Exchange'] })

export type MarketName = z.infer<typeof MarketNameSchema>

export const MarketTimezoneSchema = z
  .string()
  .meta({ description: 'The timezone of the market.', examples: ['America/New_York'] })

export type MarketTimezone = z.infer<typeof MarketTimezoneSchema>

export const PublicMarketSchema = z
  .object({
    acronym: MarketAcronymSchema,
    bic: BicSchema.exactOptional(),
    mic: MicSchema.exactOptional(),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  })
  .meta({ description: 'A market.' })

export type PublicMarket = z.infer<typeof PublicMarketSchema>

export const PhaseSchema = z.enum(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = z.infer<typeof PhaseSchema>

export const ClockSchema = z.object({
  is_market_day: z.boolean().meta({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Next market close timestamp' }),
  next_market_open: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end of the current phase.' }),
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The time on the clock.' }),
})

export type Clock = z.infer<typeof ClockSchema>

export const ClockRespSchema = z
  .object({ clocks: z.array(ClockSchema) })
  .meta({ description: 'Clock response.' })

export type ClockResp = z.infer<typeof ClockRespSchema>

export const LegacyCalendarDaySchema = z
  .object({
    close: z
      .string()
      .meta({
        description: 'The time the market closes at on this date in HH:MM format.',
        examples: ['16:00'],
      }),
    date: z.iso
      .date()
      .meta({ description: 'Date string in YYYY-MM-DD format.', examples: ['2025-01-02'] }),
    open: z
      .string()
      .meta({
        description: 'The time the market opens at on this date in HH:MM format.',
        examples: ['09:30'],
      }),
    session_close: z
      .string()
      .meta({
        description: 'The time the session closes at on this date in HHMM format.',
        examples: ['2000'],
      }),
    session_open: z
      .string()
      .meta({
        description: 'The time the session opens at on this date in HHMM format.',
        examples: ['0400'],
      }),
    settlement_date: z.iso
      .date()
      .meta({
        description:
          'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
        examples: ['2025-01-03'],
      }),
  })
  .meta({ description: 'A calendar day.' })

export type LegacyCalendarDay = z.infer<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = z
  .object({
    is_open: z.boolean().meta({ description: 'Whether or not the market is open.' }),
    next_close: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Next market close timestamp.' }),
    next_open: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Next market open timestamp.' }),
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current timestamp.' }),
  })
  .meta({
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  })

export type LegacyClock = z.infer<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = z.array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = z.infer<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = z
  .enum([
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
  ])
  .meta({ description: 'The market identifier (MIC, BIC, or acronym).' })

export type Market = z.infer<typeof MarketSchema>

export const PublicCalendarRespSchema = z
  .object({
    calendar: z.array(CalendarDaySchema).meta({ description: 'The market calendar.' }),
    market: PublicMarketSchema,
  })
  .meta({ description: 'Calendar response.' })

export type PublicCalendarResp = z.infer<typeof PublicCalendarRespSchema>

export const LegacyIdempotencyKeyParamsSchema = z.string().max(128)
export const PageTokenParamsSchema = z
  .string()
  .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
export const EndParamsSchema = z.iso.date()
export const LegacyDateTypeParamsSchema = z.enum(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = z.iso.datetime({ offset: true })
export const LegacyStartParamsSchema = z.iso.datetime({ offset: true })
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = z.string()
export const StartParamsSchema = z.iso.date()
export const TimeParamsSchema = z.iso.datetime({ offset: true })
export const TimezoneParamsSchema = z.literal('UTC')

export const DeprecatedParamsHeaderSchema = z
  .string()
  .meta({ examples: ['"deprecatedParam", "sort=legacy"'] })
export const RatelimitLimitHeaderSchema = z.int()
export const RatelimitRemainingHeaderSchema = z.int()
export const RatelimitResetHeaderSchema = z.int()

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
  query: z.object({
    page_token: z
      .string()
      .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    status: LocateStatusSchema.exactOptional(),
    symbol: z.string().exactOptional(),
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
  }),
  response: ListLocatesResponseSchema,
})

export const postV1LocatesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: CreateLocateRequestSchema,
  response: LocateSchema,
})

export const getV1LocatesLocateIdHandler = defineHandler({
  param: z.object({ locate_id: z.uuid() }),
  response: LocateSchema,
})

export const getV1LocatesQuotesHandler = defineHandler({
  query: z.object({ symbols: z.string() }),
  response: ListLocateQuotesResponseSchema,
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2AccountHandler = defineHandler({ response: AccountSchema })

export const getV2AccountActivitiesHandler = defineHandler({
  query: z.object({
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
      .default('desc')
      .meta({ examples: ['desc'] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.array(
    z
      .union([TradingActivitiesSchema, NonTradeActivitiesSchema])
      .meta({
        description:
          'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
      }),
  ),
})

export const getV2AccountActivitiesActivityTypeHandler = defineHandler({
  param: z.object({ activity_type: ActivityTypeFilterSchema }),
  query: z.object({
    order_id: z
      .uuid()
      .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
      .exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['desc'] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.array(
    z
      .xor([TradingActivitiesSchema, NonTradeActivitiesSchema])
      .meta({
        description:
          'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
      }),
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
  query: z.object({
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
  response: PortfolioHistorySchema,
})

export const getV2AssetsHandler = defineHandler({
  query: z.object({
    status: z.string().exactOptional(),
    asset_class: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AssetAttributeSchema),
      )
      .default([])
      .meta({ examples: [['ptp_no_exception', 'ipo']] })
      .exactOptional(),
  }),
  response: z.array(AssetsSchema),
})

export const getV2AssetsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ symbol_or_asset_id: z.string() }),
  response: AssetsSchema,
})

export const getV2CalendarHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
  }),
  response: LegacyPublicCalendarRespSchema,
})

export const getV2ClockHandler = defineHandler({ response: LegacyClockSchema })

export const getV2CorporateActionsAnnouncementsHandler = defineHandler({
  query: z.object({
    ca_types: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(CorporateActionCaTypeSchema),
    ),
    since: z.string(),
    until: z.string(),
    symbol: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    date_type: z
      .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
      .default('payable_date')
      .exactOptional(),
  }),
  response: z.array(CorporateAnnouncementSchema),
})

export const getV2CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CorporateAnnouncementSchema,
})

export const getV2OptionsContractsHandler = defineHandler({
  query: z.object({
    underlying_symbols: z.string().exactOptional(),
    show_deliverables: z.stringbool().exactOptional(),
    status: z.enum(['active', 'inactive']).exactOptional(),
    expiration_date: z.iso.date().exactOptional(),
    expiration_date_gte: z.iso.date().exactOptional(),
    expiration_date_lte: z.iso.date().exactOptional(),
    root_symbol: z.string().exactOptional(),
    type: OptionContractTypeSchema.exactOptional(),
    style: OptionContractStyleSchema.exactOptional(),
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
      .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ppind: z.stringbool().exactOptional(),
  }),
  response: OptionContractsResponseSchema,
})

export const getV2OptionsContractsSymbolOrIdHandler = defineHandler({
  param: z.object({ symbol_or_id: z.string() }),
  response: OptionContractSchema,
})

export const getV2OrdersHandler = defineHandler({
  query: z.object({
    status: z
      .enum(['open', 'closed', 'all'])
      .meta({ examples: ['open'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    until: z.string().exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    nested: z.stringbool().exactOptional(),
    symbols: z.string().exactOptional(),
    side: z.string().exactOptional(),
    asset_class: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    before_order_id: z.string().exactOptional(),
    after_order_id: z.string().exactOptional(),
  }),
  response: z.array(OrderSchema),
})

export const postV2OrdersHandler = defineHandler({
  json: CreateOrderRequestSchema,
  response: OrderSchema,
})

export const deleteV2OrdersHandler = defineHandler({
  response: z.array(CanceledOrderResponseSchema),
})

export const getV2OrdersOrderIdHandler = defineHandler({
  param: z.object({ order_id: z.uuid() }),
  query: z.object({ nested: z.stringbool().exactOptional() }),
  response: OrderSchema,
})

export const deleteV2OrdersOrderIdHandler = defineHandler({
  param: z.object({ order_id: z.uuid() }),
})

export const patchV2OrdersOrderIdHandler = defineHandler({
  param: z.object({ order_id: z.uuid() }),
  json: PatchOrderRequestSchema,
  response: OrderSchema,
})

export const getV2OrdersByClientOrderIdHandler = defineHandler({
  query: z.object({ client_order_id: z.string() }),
  response: OrderSchema,
})

export const getV2PositionsHandler = defineHandler({ response: z.array(PositionSchema) })

export const deleteV2PositionsHandler = defineHandler({
  query: z.object({ cancel_orders: z.stringbool().exactOptional() }),
  response: z.array(PositionClosedResponseSchema),
})

export const getV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ symbol_or_asset_id: z.string() }),
  response: PositionSchema,
})

export const deleteV2PositionsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ symbol_or_asset_id: z.string() }),
  query: z.object({
    qty: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    percentage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: OrderSchema,
})

export const postV2PositionsSymbolOrContractIdDoNotExerciseHandler = defineHandler({
  param: z.object({ symbol_or_contract_id: z.uuid() }),
})

export const postV2PositionsSymbolOrContractIdExerciseHandler = defineHandler({
  param: z.object({ symbol_or_contract_id: z.uuid() }),
})

export const postV2TokenizationMintHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: TokenizationMintRequestSchema,
  response: TokenizationMintResponseSchema,
})

export const getV2TokenizationRequestsHandler = defineHandler({
  query: z.object({
    type: TokenizationRequestTypeSchema.exactOptional(),
    status: TokenizationRequestStatusSchema.exactOptional(),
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
  response: z.array(TokenizationRequestSchema),
})

export const getV2TokenizationRequestsTokenizationRequestIdHandler = defineHandler({
  param: z.object({ tokenization_request_id: z.uuid() }),
  response: TokenizationRequestSchema,
})

export const getV2TokenizationRequestsByClientRequestIdHandler = defineHandler({
  query: z.object({
    client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }),
  }),
  response: TokenizationRequestSchema,
})

export const getV2WalletsHandler = defineHandler({
  query: z.object({
    asset: z.string().exactOptional(),
    chain: CryptoChainSchema.exactOptional(),
    network: z.enum(['ethereum', 'solana']).exactOptional(),
  }),
  response: CryptoWalletSchema,
})

export const getV2WalletsFeesEstimateHandler = defineHandler({
  query: z.object({
    asset: z.string().exactOptional(),
    from_address: z.string().exactOptional(),
    to_address: z.string().exactOptional(),
    amount: z.string().exactOptional(),
  }),
  response: WalletFeeEstimateResponseSchema,
})

export const getV2WalletsTransfersHandler = defineHandler({ response: CryptoTransferSchema })

export const getV2WalletsTransfersTransferIdHandler = defineHandler({
  param: z.object({ transfer_id: z.string() }),
  response: CryptoTransferSchema,
})

export const getV2WalletsTravelRuleVaspsHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    emailDomain: z.string().exactOptional(),
    chainalysisName: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: SearchVASPsResponseSchema,
})

export const getV2WalletsWhitelistsHandler = defineHandler({ response: WhitelistedAddressSchema })

export const postV2WalletsWhitelistsHandler = defineHandler({
  json: CreateWhitelistedAddressRequestSchema,
  response: WhitelistedAddressSchema,
})

export const deleteV2WalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: z.object({ whitelisted_address_id: z.string() }),
})

export const patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler = defineHandler({
  param: z.object({ whitelisted_address_id: z.uuid() }),
  json: UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
})

export const getV2WatchlistsHandler = defineHandler({
  response: z.array(WatchlistWithoutAssetSchema),
})

export const postV2WatchlistsHandler = defineHandler({
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const getV2WatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ watchlist_id: z.uuid() }),
  response: WatchlistSchema,
})

export const putV2WatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ watchlist_id: z.uuid() }),
  json: UpdateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV2WatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ watchlist_id: z.uuid() }),
  json: AddAssetToWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const deleteV2WatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ watchlist_id: z.uuid() }),
})

export const deleteV2WatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: z.object({ watchlist_id: z.uuid(), symbol: z.string() }),
  response: WatchlistSchema,
})

export const getV2WatchlistsByNameHandler = defineHandler({
  query: z.object({ name: z.string() }),
  response: WatchlistSchema,
})

export const putV2WatchlistsByNameHandler = defineHandler({
  query: z.object({ name: z.string() }),
  json: UpdateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV2WatchlistsByNameHandler = defineHandler({
  query: z.object({ name: z.string() }),
  json: AddAssetToWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const deleteV2WatchlistsByNameHandler = defineHandler({
  query: z.object({ name: z.string() }),
})

export const getV3CalendarMarketHandler = defineHandler({
  param: z.object({ market: MarketSchema }),
  query: z.object({
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    timezone: z.literal('UTC').exactOptional(),
  }),
  response: PublicCalendarRespSchema,
})

export const getV3ClockHandler = defineHandler({
  query: z.object({
    markets: z.string().exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ClockRespSchema,
})
