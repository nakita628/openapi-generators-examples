import { t, type UnwrapSchema } from 'elysia'
import {
  AccountAttributesSchema,
  AdvancedOrderRejectSchema,
  AllocationMethodSchema,
  ContractInfoSchema,
  ContractRulesSchema,
  IndividualPositionSchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  OrderCancelSuccessSchema,
  OrderReplyMessageSchema,
  OrderReplyNotFoundSchema,
  OrderStatusSchema,
  OrderSubmitErrorSchema,
  OrderSubmitSuccessSchema,
} from '../../components/schemas'

export const V1Model = {
  getModelPresetsBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 540608,
      description: 'Request identifier to uniquely track a request.',
    }),
  }),
  setModelPresetsResponse200: t.Object({
    error: t.Optional(t.String({ description: 'Report the behavior when attempting to save.' })),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ description: 'Signifies that the request was successfully submitted.' }),
    ),
  }),
  isFullMasterBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398899,
      description: 'Request identifier to uniquely track a request.',
    }),
    subscriptionKey: t.Optional(
      t.String({ description: 'Subscription key. Send an empty string on the initial request.' }),
    ),
  }),
  isFullMasterResponse200: t.Object({
    isFullMaster: t.Optional(
      t.Boolean({ description: 'True if the authenticated advisor is a full master account.' }),
    ),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 398899,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
  }),
  getAccountsInModelBody: t.Object({
    calcPnls: t.Optional(t.Boolean({ description: 'Determine if Profit and Loss values' })),
    model: t.Optional(t.String({ description: 'Request model to pull account details from.' })),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 540608,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
  }),
  getAccountsInModelResponse200: t.Object({
    accountInfoList: t.Optional(
      t.Array(
        t.Object({
          account: t.Optional(t.String({ description: 'Account identifier.' })),
          accountImbalance: t.Optional(
            t.String({ description: "Account's imbalance from the target allocation." }),
          ),
          alias: t.Optional(t.String({ description: 'Account alias.' })),
          baseCcyAccount: t.Optional(t.String({ description: 'Base currency of the account.' })),
          costBasis: t.Optional(t.String({ description: 'Cost basis.' })),
          exchangeRate: t.Optional(
            t.Number({
              description: 'Exchange rate of the account base currency to the model base currency.',
            }),
          ),
          nlv: t.Optional(
            t.String({ description: 'The net liquidation value of the instrument.' }),
          ),
          numInstrumentsOutsideRange: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The number of instruments held by the account outside of the alloted range from the presets.',
            }),
          ),
          unrealizedPnL: t.Optional(
            t.String({
              description: 'The unrealized profit and loss of the model within the account.',
            }),
          ),
        }),
        { description: 'Collection of accounts held in the model.' },
      ),
    ),
    baseCcyMaster: t.Optional(t.String({ description: 'Base currency of the model.' })),
    model: t.Optional(t.String({ description: 'Model retrieving accounts from.' })),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the request.',
      }),
    ),
  }),
  modelCashAnalyzerBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398899,
      description: 'Request identifier to uniquely track a request.',
    }),
    subscriptionKey: t.Optional(
      t.String({ description: 'Subscription key. Send an empty string on the initial request.' }),
    ),
  }),
  setAccountinvestmentInModelBody: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Define the model to invest accounts into.' })),
    accountList: t.Optional(
      t.Array(
        t.Object({
          account: t.Optional(t.String({ description: 'Account identifier to invest.' })),
          amtToInvest: t.Optional(
            t.Number({ description: 'Amount of cash to invest in the model from the account.' }),
          ),
        }),
        { description: 'Collection of accounts to invest in a model.' },
      ),
    ),
  }),
  setAccountinvestmentInModelResponse200: t.Object({
    reqID: t.Optional(
      t.String({
        example: '540607',
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
  }),
  getInvestedAccountsInModelBody: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Define the model to retrieve accounts from.' })),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
  }),
  getAllmodelsBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 540608,
      description: 'Request identifier to uniquely track a request.',
    }),
  }),
  getAllModelPositionsBody: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 540609,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    model: t.Optional(t.String({ example: 'Sample-Model', description: 'Name of your model.' })),
    sortField: t.Optional(
      t.UnionEnum(
        [
          'actual',
          'actualRangeMax',
          'actualRangeMin',
          'ccy',
          'conid',
          'dlv',
          'instrumentImbalance',
          'instrument',
          'mismatchType',
          'mv',
          'position',
          'target',
        ],
        {
          description:
            "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
          default: undefined,
        },
      ),
    ),
    sortDirection: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        description:
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description: 'Maximum number of positions to return.',
      }),
    ),
  }),
  rebalanceToExistingTargetsBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398899,
      description: 'Request identifier to uniquely track a request.',
    }),
    model: t.String({ example: 'Sample-Model', description: 'Name of the model to rebalance.' }),
    subscriptionKey: t.Optional(
      t.String({
        description:
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      }),
    ),
  }),
  rebalanceToNewTargetsBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398896,
      description: 'Request identifier to uniquely track a request.',
    }),
    model: t.String({ example: 'Sample-Model', description: 'Name of the model to rebalance.' }),
    positionTargets: t.Array(
      t.Object({
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1715006,
            description: 'Contract identifier for the instrument to target.',
          }),
        ),
        target: t.Optional(
          t.Number({
            example: 0,
            description:
              'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
          }),
        ),
        locked: t.Optional(
          t.Boolean({
            description:
              'Whether the target is locked and should not be adjusted by the rebalancer.',
          }),
        ),
      }),
      { description: 'Full replacement list of position targets for the model.' },
    ),
    cashTargets: t.Array(
      t.Object({
        ccy: t.Optional(
          t.String({ example: 'USD', description: 'Currency code of the cash target (ISO 4217).' }),
        ),
        target: t.Optional(
          t.Number({
            example: 0,
            description:
              'Target allocation for the currency, expressed as a fraction of the model.',
          }),
        ),
        locked: t.Optional(
          t.Boolean({
            description:
              'Whether the cash target is locked and should not be adjusted by the rebalancer.',
          }),
        ),
      }),
      { description: 'Full replacement list of currency cash targets for the model.' },
    ),
    subscriptionKey: t.Optional(
      t.String({
        description:
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      }),
    ),
  }),
  rebalanceToSpecificTargetsBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398899,
      description: 'Request identifier to uniquely track a request.',
    }),
    model: t.String({ example: 'MODEL-API-DEMO', description: 'Name of the model to rebalance.' }),
    positionTargets: t.Array(
      t.Object({
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 268084,
            description: 'Contract identifier for the instrument to target.',
          }),
        ),
        target: t.Optional(
          t.Number({
            example: 0,
            description:
              'Target allocation for the instrument, expressed as a fraction of the model.',
          }),
        ),
        locked: t.Optional(
          t.Boolean({
            description:
              'Whether the target is locked and should not be adjusted by the rebalancer.',
          }),
        ),
      }),
      {
        description:
          'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
      },
    ),
    subscriptionKey: t.Optional(
      t.String({ description: 'Subscription key. Send an empty string on the initial request.' }),
    ),
  }),
  setModelTargetPositionsBody: t.Object({
    cashTargets: t.Array(
      t.Object({
        ccy: t.Optional(
          t.String({ example: 'USD', description: 'Currency code to hold positions.' }),
        ),
        target: t.Optional(
          t.Number({
            example: 0,
            description: 'Percentage of model to distribute to the given currency.',
          }),
        ),
      }),
      { description: 'Array target cash objects' },
    ),
    desc: t.String({ description: 'Personal description of model to read in IBKR GUI elements.' }),
    isStatic: t.Boolean({
      description:
        'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
    }),
    model: t.String({ example: 'Sample-Model', description: 'Name of your model.' }),
    positionTargets: t.Array(
      t.Object({
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 265598,
            description: 'Contract identifier, conid, to designate which security to hold.',
          }),
        ),
        target: t.Optional(
          t.Number({
            example: 0,
            description: 'Percentage of model to distribute to the given currency.',
          }),
        ),
      }),
      { description: 'List containing all contracts to hold in the model.' },
    ),
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 540607,
      description: 'Request identifier to uniquely track a request.',
    }),
  }),
  setModelTargetPositionsResponse200: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 540607,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ description: 'Signifies that the request was successfully submitted.' }),
    ),
  }),
  submitModelOrdersBody: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    fpOrderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
      }),
    ),
  }),
  submitModelOrdersResponse200: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 540608,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ description: 'Signifies that the request was successfully submitted.' }),
    ),
  }),
  getModelSummarySingleBody: t.Object({
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 540609,
        description: 'Request identifier to uniquely track a request.',
      }),
    ),
    model: t.Optional(t.String({ example: 'Sample-Model', description: 'Name of your model.' })),
  }),
  twsInvestDivestBody: t.Object({
    reqID: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 398889,
      description: 'Request identifier to uniquely track a request.',
    }),
    account: t.Optional(
      t.String({
        example: 'DU12349',
        description:
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
      }),
    ),
    accountList: t.Optional(
      t.Array(t.String(), {
        example: ['DU12349', 'DU12350', 'DU12351'],
        description:
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
      }),
    ),
    group: t.Optional(
      t.String({
        example: 'Group1',
        description:
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
      }),
    ),
    modelList: t.Array(
      t.Object({
        investCurrency: t.Optional(
          t.String({
            example: 'USD',
            description: 'Currency (ISO 4217) of the invest/divest amount.',
          }),
        ),
        amtToInvest: t.Optional(
          t.Number({
            example: 1000,
            description: 'Amount of cash to invest into the model. Use a negative value to divest.',
          }),
        ),
        model: t.Optional(
          t.String({
            example: 'MODEL-API-DEMO',
            description: 'Destination model for the invest/divest instruction.',
          }),
        ),
      }),
      { description: 'List of invest/divest instructions, one per model destination.' },
    ),
    subscriptionKey: t.Optional(
      t.String({ description: 'Subscription key. Send an empty string on the initial request.' }),
    ),
  }),
  modifyFyiNotificationParams: t.Object({
    typecode: t.UnionEnum(
      [
        'BA',
        'CA',
        'DA',
        'EA',
        'MF',
        'OE',
        'PR',
        'SE',
        'SG',
        'SM',
        'T2',
        'TO',
        'UA',
        'M8',
        'PS',
        'DL',
        'PT',
        'CB',
        'MS',
        'TD',
        'ST',
        'TI',
        'CT',
      ],
      {
        description:
          'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
        default: undefined,
      },
    ),
  }),
  modifyFyiNotificationBody: t.Object({
    enabled: t.Optional(
      t.Boolean({ description: 'the notification should be enabled or disabled.' }),
    ),
  }),
  setActiveAccountBody: t.Object({
    acctId: t.Optional(
      t.String({
        example: 'U1234567',
        description: 'Identifier for the unique account to retrieve information from.',
      }),
    ),
  }),
  modifyAllocationGroupBody: t.Object({
    name: t.String({
      example: 'Group_1_NetLiq',
      description:
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
    }),
    prev_name: t.Optional(
      t.String({
        example: 'Group_0_NetLiq',
        description:
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
      }),
    ),
    accounts: t.Array(
      t.Object({
        name: t.String({
          example: 'U1234567',
          description: 'The accountId of a given sub-account.',
        }),
        amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 10,
            description:
              'The total distribution value for each sub-account for user-defined allocation methods.',
          }),
        ),
      }),
      {
        description:
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      },
    ),
    default_method: AllocationMethodSchema,
  }),
  modifyAllocationGroupResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  createAllocationGroupBody: t.Object({
    name: t.String({
      example: 'Group_1_NetLiq',
      description:
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
    }),
    accounts: t.Array(
      t.Object({
        name: t.String({
          example: 'U1234567',
          description: 'The accountId of a given sub-account.',
        }),
        amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 10,
            description:
              'The total distribution value for each sub-account for user-defined allocation methods.',
          }),
        ),
      }),
      {
        description:
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      },
    ),
    default_method: AllocationMethodSchema,
  }),
  createAllocationGroupResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteAllocationGroupBody: t.Object({
    name: t.String({
      example: 'Group_1_NetLiq',
      description: 'Name of an existing allocation group.',
    }),
  }),
  deleteAllocationGroupResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getSingleAllocationGroupBody: t.Object({
    name: t.String({
      example: 'Group_1_NetLiq',
      description: 'Name of an existing allocation group.',
    }),
  }),
  setAllocationPresetResponse200: t.Object({
    success: t.Optional(
      t.Boolean({ description: 'Signifies that the request was successfully submitted.' }),
    ),
  }),
  createAlertParams: t.Object({ accountId: t.String({ example: 'U1234567' }) }),
  activateAlertParams: t.Object({ accountId: t.String({ example: 'U1234567' }) }),
  modifyOpenOrderParams: t.Object({
    accountId: t.String({ example: 'DU123456' }),
    orderId: t.String({ example: '1799796559' }),
  }),
  modifyOpenOrderResponse200: t.Union([
    OrderSubmitSuccessSchema,
    OrderSubmitErrorSchema,
    OrderReplyMessageSchema,
    AdvancedOrderRejectSchema,
  ]),
  cancelOpenOrderParams: t.Object({
    accountId: t.String({ example: 'DU123456' }),
    orderId: t.String({ example: '1799796559' }),
  }),
  cancelOpenOrderQuery: t.Object({
    extOperator: t.Optional(t.String()),
    manualIndicator: t.Optional(t.Boolean()),
    manualCancelTime: t.Optional(t.String({ example: '1799796559' })),
  }),
  cancelOpenOrderResponse200: t.Union([OrderCancelSuccessSchema, OrderSubmitErrorSchema]),
  submitNewOrderParams: t.Object({ accountId: t.String({ example: 'DU123456' }) }),
  submitNewOrderResponse200: t.Union([
    OrderSubmitSuccessSchema,
    OrderReplyMessageSchema,
    OrderSubmitErrorSchema,
    AdvancedOrderRejectSchema,
  ]),
  previewMarginImpactParams: t.Object({ accountId: t.String({ example: 'DU123456' }) }),
  submitModelPortfolioOrderParams: t.Object({ accountId: t.String({ example: 'Sample-Model' }) }),
  submitModelPortfolioOrderBody: t.Object({
    orders: t.Array(
      t.Object({
        acctId: t.Optional(
          t.String({
            example: 'DU12345',
            description: 'Sub-account identifier the order applies to under the model.',
          }),
        ),
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 265598,
            description: 'Contract identifier for the instrument to trade.',
          }),
        ),
        conidex: t.Optional(
          t.String({
            example: '265598@SMART',
            description:
              'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
          }),
        ),
        secType: t.Optional(
          t.String({
            example: 'STK',
            description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
          }),
        ),
        cOID: t.Optional(
          t.String({
            example: 'my-model-order-001',
            description:
              'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
          }),
        ),
        parentId: t.Optional(
          t.String({
            description:
              '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
          }),
        ),
        orderType: t.Optional(
          t.UnionEnum(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT'], {
            example: 'MKT',
            description: 'Order type.',
            default: undefined,
          }),
        ),
        listingExchange: t.Optional(
          t.String({
            example: 'SMART',
            description: 'Preferred listing exchange for the instrument.',
          }),
        ),
        isSingleGroup: t.Optional(
          t.Boolean({ description: 'True to submit the order set as a single OCA group.' }),
        ),
        outsideRTH: t.Optional(
          t.Boolean({
            description: 'True to allow the order to execute outside regular trading hours.',
          }),
        ),
        price: t.Optional(
          t.Number({
            description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
          }),
        ),
        auxPrice: t.Optional(
          t.Number({
            description:
              'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
          }),
        ),
        side: t.Optional(
          t.UnionEnum(['BUY', 'SELL'], {
            example: 'BUY',
            description: 'Order side.',
            default: undefined,
          }),
        ),
        ticker: t.Optional(t.String({ example: 'AAPL', description: 'Instrument ticker symbol.' })),
        tif: t.Optional(
          t.UnionEnum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'], {
            example: 'DAY',
            description: 'Time in force for the order.',
            default: undefined,
          }),
        ),
        trailingAmt: t.Optional(
          t.Number({ description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.' }),
        ),
        trailingType: t.Optional(
          t.UnionEnum(['amt', '%'], { description: 'Trailing amount type.', default: undefined }),
        ),
        referrer: t.Optional(
          t.String({
            example: 'ModelPortfolio',
            description: 'Optional referrer identifier used for internal tracking.',
          }),
        ),
        quantity: t.Optional(
          t.Number({
            example: 100,
            description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
          }),
        ),
        cashQty: t.Optional(
          t.Number({
            description: 'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
          }),
        ),
        fxQty: t.Optional(t.Number({ description: 'FX quantity for currency conversion orders.' })),
        useAdaptive: t.Optional(
          t.Boolean({ description: 'True to route the order using the IB Adaptive algorithm.' }),
        ),
        isCcyConv: t.Optional(
          t.Boolean({ description: 'True if the order is a currency conversion order.' }),
        ),
        allocationMethod: t.Optional(
          t.String({
            example: 'AvailableEquity',
            description:
              "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
          }),
        ),
        strategy: t.Optional(
          t.String({ description: 'Optional algorithmic execution strategy name.' }),
        ),
        strategyParameters: t.Optional(
          t.Object({}, { description: 'Parameters passed to the selected algorithmic strategy.' }),
        ),
      }),
      { description: 'Collection of order instructions to submit against the model portfolio.' },
    ),
  }),
  submitModelPortfolioOrderResponse200: t.Array(
    t.Object({
      order_id: t.Optional(
        t.String({ description: 'Identifier of the submitted model portfolio order.' }),
      ),
      order_status: t.Optional(
        t.String({
          description:
            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
        }),
      ),
      encrypt_message: t.Optional(
        t.String({ description: 'Internal encrypted acknowledgement of the submission.' }),
      ),
      id: t.Optional(
        t.String({
          description:
            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
        }),
      ),
      message: t.Optional(
        t.Array(t.String(), {
          description:
            'Confirmation prompts that must be acknowledged before the order is transmitted.',
        }),
      ),
      isSuspended: t.Optional(
        t.Boolean({ description: 'True if the order is suspended pending reply confirmation.' }),
      ),
    }),
  ),
  getContractRulesBody: t.Object({
    conid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Contract identifier for the interested contract.',
    }),
    isBuy: t.Optional(
      t.Boolean({
        description:
          'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
        default: true,
      }),
    ),
    modifyOrder: t.Optional(
      t.Boolean({
        description: 'Used to find trading rules related to an existing order.',
        default: false,
      }),
    ),
    orderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Specify the order identifier used for tracking a given order.',
      }),
    ),
  }),
  setDynamicAccountBody: t.Object({
    acctId: t.String({
      example: 'U1234567',
      description: 'The account ID that should be set for future requests.',
    }),
  }),
  closeMdStreamBody: t.Object({
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 265598,
        description:
          'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
      }),
    ),
  }),
  closeMdStreamResponse200: t.Object(
    {
      success: t.Optional(
        t.Boolean({ description: "The sole key 'success' will have boolean value true." }),
      ),
    },
    { description: 'Acknowledges a successful request.' },
  ),
  ackServerPromptBody: t.Object({
    orderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 987654321,
        description:
          'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
      }),
    ),
    reqId: t.Optional(
      t.String({
        example: '12345',
        description:
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'Yes',
        description:
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
      }),
    ),
  }),
  ackServerPromptResponse200: t.String({
    description: 'Confirms successful reply to the server prompt.',
  }),
  suppressOrderRepliesBody: t.Object({
    messageIds: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'o163',
            'o354',
            'o382',
            'o383',
            'o403',
            'o451',
            'o2136',
            'o2137',
            'o2165',
            'o10082',
            'o10138',
            'o10151',
            'o10152',
            'o10153',
            'o10164',
            'o10223',
            'o10288',
            'o10331',
            'o10332',
            'o10333',
            'o10334',
            'o10335',
            'o10336',
            'p6',
            'p12',
          ],
          {
            description:
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
            default: undefined,
          },
        ),
        { description: 'Array of order reply messageId identifier strings to be suppressed.' },
      ),
    ),
  }),
  suppressOrderRepliesResponse200: t.Object(
    {
      status: t.Optional(
        t.String({
          description:
            'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
        }),
      ),
    },
    { description: 'Confirms successful reply to the server prompt.' },
  ),
  resetOrderSuppressionResponse200: t.Object(
    {
      status: t.Optional(
        t.String({
          description:
            'Confirms the successful removal of suppression. Always returns "Submitted".',
        }),
      ),
    },
    { description: 'Confirms successful removal of suppression.' },
  ),
  confirmOrderReplyParams: t.Object({
    replyId: t.String({ example: '99097238-9824-4830-84ef-46979aa22593' }),
  }),
  confirmOrderReplyBody: t.Object({
    confirmed: t.Optional(
      t.Boolean({
        description:
          'Value of true answers the question in the affirmative and proceeds with order submission.',
      }),
    ),
  }),
  confirmOrderReplyResponse200: t.Union([
    OrderSubmitSuccessSchema,
    OrderReplyMessageSchema,
    OrderSubmitErrorSchema,
    OrderReplyNotFoundSchema,
    AdvancedOrderRejectSchema,
  ]),
  getContractSymbolsQuery: t.Object({
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description:
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      }),
    ),
    secType: t.Optional(t.UnionEnum(['STK', 'IND', 'BOND'], { default: 'STK' })),
    name: t.Optional(
      t.Boolean({
        description:
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      }),
    ),
    more: t.Optional(t.Boolean()),
    fund: t.Optional(t.Boolean({ description: 'fund search' })),
    fundFamilyConidEx: t.Optional(t.String()),
    pattern: t.Optional(t.Boolean({ description: 'pattern search' })),
    referrer: t.Optional(t.String()),
  }),
  getContractSymbolsFromBodyBody: t.Object({
    symbol: t.String({
      example: 'AAPL',
      description:
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
    }),
    secType: t.Optional(
      t.UnionEnum(['STK', 'IND', 'BOND'], {
        description:
          'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
        default: 'STK',
      }),
    ),
    name: t.Optional(
      t.Boolean({
        description:
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      }),
    ),
    more: t.Optional(t.Boolean()),
    fund: t.Optional(t.Boolean({ description: 'fund search' })),
    fundFamilyConidEx: t.Optional(t.String()),
    pattern: t.Optional(t.Boolean({ description: 'pattern search' })),
    referrer: t.Optional(t.String()),
  }),
  getSpecificWatchlistQuery: t.Object({ id: t.String({ example: '1234' }) }),
  postNewWatchlistBody: t.Object({
    id: t.String({
      description:
        'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
    }),
    name: t.String({
      description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
    }),
    rows: t.Array(t.Object({ C: t.Optional(t.String({ description: 'Conid as string.' })) }), {
      uniqueItems: true,
      description: 'Array of JSON objects corresponding to watchlist rows, one per instruments.',
    }),
  }),
  postNewWatchlistResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The submitted watchlist ID.' })),
    hash: t.Optional(t.String({ description: "IB's internal hash of the submitted watchlist." })),
    name: t.Optional(t.String({ description: 'The submitted human-readable watchlist name.' })),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
      }),
    ),
    instruments: t.Optional(
      t.Array(t.Unknown(), {
        maxItems: 0,
        description:
          'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
      }),
    ),
  }),
  deleteWatchlistQuery: t.Object({ id: t.String({ example: '1234' }) }),
  logoutResponse200: t.Object({
    status: t.Optional(
      t.Boolean({ description: 'Confirms that the logout action was performed successfully.' }),
    ),
  }),
  reqAccessTokenHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        example:
          'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
      }),
    ),
  }),
  reqAccessTokenResponse200: t.Object({
    is_true: t.Optional(
      t.Boolean({ description: 'Indicates whether the authorizing username is paper or not.' }),
    ),
    oauth_token: t.Optional(
      t.String({
        description:
          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
      }),
    ),
    oauth_token_secret: t.Optional(
      t.String({ description: 'OAuth token secret value. Base64-encoded string.' }),
    ),
  }),
  reqLiveSessionTokenHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        example:
          'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
      }),
    ),
  }),
  reqLiveSessionTokenResponse200: t.Object({
    diffie_hellman_challenge: t.Optional(
      t.String({
        description:
          'Diffie-Hellman challenge value used to compute live session token locally by client.',
      }),
    ),
    live_session_token_signature: t.Optional(
      t.String({
        description:
          'Signature value used to validate successful client-side computation of live session token.',
      }),
    ),
    live_session_token_expiration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
      }),
    ),
  }),
  reqTempTokenHeaders: t.Object({ authorization: t.Optional(t.String()) }),
  reqTempTokenResponse200: t.Object({
    oauth_token: t.Optional(
      t.String({ description: 'Temporary OAuth access token. 20 character hex value.' }),
    ),
  }),
  createAllocationBody: t.Object({
    acctIds: t.Array(
      t.String({
        example: 'DU123456',
        description: 'Include each account ID as a string to receive data for.',
      }),
    ),
    type: t.UnionEnum(
      ['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL'],
      {
        description:
          'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
        default: undefined,
      },
    ),
    currency: t.Optional(
      t.String({
        description:
          'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
        default: 'USD',
      }),
    ),
    date: t.Optional(
      t.String({
        description:
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
      }),
    ),
    model: t.Optional(
      t.String({
        description: 'Optional. Model portfolio name to use for the allocation calculation.',
      }),
    ),
  }),
  getPerformanceAllPeriodsQuery: t.Object({
    param: t.Optional(
      t.String({
        description: 'only one account. If defined, accounts passed in request body ignored',
      }),
    ),
  }),
  getPerformanceAllPeriodsBody: t.Object({
    acctIds: t.Optional(
      t.Array(t.String({ example: '["DU123456"]' }), {
        description:
          'An array of strings containing each account identifier to retrieve performance details for.',
      }),
    ),
  }),
  getSinglePerformancePeriodBody: t.Object({
    acctIds: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'An array of strings containing each account identifier to retrieve performance details for.',
      }),
    ),
    period: t.Optional(
      t.UnionEnum(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'], {
        description:
          'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
        default: '12M',
      }),
    ),
  }),
  getTransactionsBody: t.Object({
    acctIds: t.Optional(
      t.Array(
        t.String({
          example: 'DU123456',
          description: 'Include each account ID as a string to receive data for.',
        }),
      ),
    ),
    conids: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 265598,
          description:
            'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
        }),
      ),
    ),
    currency: t.Optional(
      t.String({
        description: 'Define the currency to display price amounts with.',
        default: 'USD',
      }),
    ),
    days: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Specify the number of days to receive transaction data for.',
        default: 90,
      }),
    ),
  }),
  invalidatePositionCacheParams: t.Object({
    accountId: t.String({
      example: 'DU123456',
      description: 'Account ID whose cached portfolio positions will be discarded.',
    }),
  }),
  invalidatePositionCacheResponse200: t.Object({
    message: t.Optional(
      t.String({
        description: 'Indicates success or failure of request to discard cached positions.',
      }),
    ),
  }),
  getAccountOwnersParams: t.Object({
    accountId: t.String({ description: 'The account identifier to receive information for' }),
  }),
  getTradingScheduleQuery: t.Object({
    assetClass: t.UnionEnum(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS'], {
      description:
        'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
      default: undefined,
    }),
    symbol: t.String({ example: 'AAPL', description: 'Specify the symbol for your contract.' }),
    exchange: t.Optional(
      t.String({
        example: 'NASDAQ',
        description: 'Specify the primary exchange of your contract.',
      }),
    ),
    exchangeFilter: t.Optional(
      t.String({
        example: 'AMEX,NASDAQ,NYSE',
        description: 'Specify all exchanges you want to retrieve data from.',
      }),
    ),
  }),
  getForecastContractQuery: t.Object({
    conid: t.String({
      description: 'Provide the contract identifier to retrieve the information for.',
    }),
  }),
  getForecastMarketsQuery: t.Object({
    underlyingConid: t.String({ description: 'Underlying event index contract identifier.' }),
    exchange: t.Optional(t.String({ description: 'Exchange to filter contract by.' })),
  }),
  getForecastRulesQuery: t.Object({
    conid: t.String({ description: 'Provide the contract identifier to retrieve rules for.' }),
  }),
  getForecastScheduleQuery: t.Object({
    conid: t.String({
      description: 'Provide the contract identifier to retrieve the trading schedule for.',
    }),
  }),
  getFyiDisclaimerssParams: t.Object({
    typecode: t.UnionEnum(
      [
        'BA',
        'CA',
        'DA',
        'EA',
        'MF',
        'OE',
        'PR',
        'SE',
        'SG',
        'SM',
        'T2',
        'TO',
        'UA',
        'M8',
        'PS',
        'DL',
        'PT',
        'CB',
        'MS',
        'TD',
        'ST',
        'TI',
        'CT',
      ],
      {
        description:
          'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
        default: undefined,
      },
    ),
  }),
  readFyiDisclaimerParams: t.Object({
    typecode: t.UnionEnum(
      [
        'BA',
        'CA',
        'DA',
        'EA',
        'MF',
        'OE',
        'PR',
        'SE',
        'SG',
        'SM',
        'T2',
        'TO',
        'UA',
        'M8',
        'PS',
        'DL',
        'PT',
        'CB',
        'MS',
        'TD',
        'ST',
        'TI',
        'CT',
      ],
      {
        description:
          'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
        default: undefined,
      },
    ),
  }),
  getAllFyisQuery: t.Object({
    max: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 10,
      description:
        'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
    }),
    include: t.Optional(t.Unknown()),
    exclude: t.Optional(t.Unknown()),
    id: t.Optional(t.Unknown()),
  }),
  getUnreadFyisResponse200: t.Object({
    BN: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns the number of unread notifications.',
      }),
    ),
  }),
  getUnreadFyisResponse423: t.Object({ status: t.Optional(t.String()) }),
  getAlertDetailsParams: t.Object({
    alertId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'alert identifier, internally referenced as order id',
    }),
  }),
  getAlertDetailsQuery: t.Object({ type: t.Literal('Q', { description: 'queryType' }) }),
  getAllocationModelsResponse200: t.Record(
    t.String(),
    t.String({
      description:
        'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
    }),
    {
      description:
        'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
    },
  ),
  getOrderStatusParams: t.Object({
    orderId: t.String({
      example: '1799796559',
      description: 'The IB-assigned order ID of the desired order ticket.',
    }),
  }),
  getOrderStatusResponse200: OrderStatusSchema,
  getOpenOrdersQuery: t.Object({
    filters: t.Optional(
      t.UnionEnum(
        [
          'inactive',
          'pending_submit',
          'pre_submitted',
          'submitted',
          'filled',
          'pending_cancel',
          'cancelled',
          'warn_state',
          'sort_by_time',
        ],
        { example: 'filled', default: undefined },
      ),
    ),
    force: t.Optional(t.Boolean()),
  }),
  getDynamicAccountsParams: t.Object({
    searchPattern: t.String({
      example: 'U123',
      description:
        'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
    }),
  }),
  getTradeHistoryQuery: t.Object({
    days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3 })),
  }),
  getAllAlertsParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Identifier for the unique account to retrieve information from.',
    }),
  }),
  getAccountSummaryParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Pass the account identifier to receive information for.',
    }),
  }),
  getFundSummaryParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Pass the account identifier to receive information for.',
    }),
  }),
  getBalanceSummaryParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Pass the account identifier to receive information for.',
    }),
  }),
  getMarginSummaryParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Pass the account identifier to receive information for.',
    }),
  }),
  getAccountMarketSummaryParams: t.Object({
    accountId: t.String({
      example: 'U1234567',
      description: 'Pass the account identifier to receive information for.',
    }),
  }),
  getAlgosByInstrumentParams: t.Object({
    conid: t.String({ description: 'Contract identifier for the requested contract of interest.' }),
  }),
  getAlgosByInstrumentQuery: t.Object({
    algos: t.Optional(
      t.UnionEnum(['Adaptive', 'Vwap'], {
        description:
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
        default: undefined,
      }),
    ),
    addDescription: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], {
              description:
                'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
              default: 0,
            }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    addParams: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], {
              description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
              default: 0,
            }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getInstrumentInfoParams: t.Object({
    conid: t.String({
      example: '265598',
      description: 'Contract identifier for the requested contract of interest.',
    }),
  }),
  getInfoAndRulesParams: t.Object({
    conid: t.String({
      example: '265598',
      description: 'Contract identifier for the requested contract of interest.',
    }),
  }),
  getInfoAndRulesResponse200: t.Intersect([
    ContractInfoSchema,
    t.Object({ rules: t.Optional(ContractRulesSchema) }),
  ]),
  getCurrencyPairsQuery: t.Object({
    currency: t.String({
      example: 'USD',
      description: 'Specify the target currency you would like to receive official pairs of.',
    }),
  }),
  getExchangeRatesQuery: t.Object({
    target: t.String({
      example: 'EUR',
      description: 'Specify the quote currency to request data for.',
    }),
    source: t.String({
      example: 'USD',
      description: 'Specify the base currency to request data for.',
    }),
  }),
  getExchangeRatesResponse200: t.Object({
    rate: t.Optional(t.Number({ description: 'Returns the exchange rate for the currency pair.' })),
  }),
  getMdHistoryQuery: t.Object({
    conid: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 265598 }),
    period: t.String({ example: '6d', default: '1d' }),
    bar: t.String({ example: '5min', default: '1min' }),
    exchange: t.Optional(t.String({ example: 'NASDAQ' })),
    outsideRth: t.Optional(t.Boolean({ default: false })),
    startTime: t.Optional(
      t.String({
        example: '20231018-16:00:00',
        description: 'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('-1'), t.Literal('1')]),
            t.UnionEnum([-1, 1], { default: -1 }),
          ]),
        )
        .Decode((v): -1 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    source: t.Optional(t.String({ example: 'Midpoint', default: 'Last' })),
  }),
  getMdHistoryResponse200: t.Union([
    IserverHistoryBidAskResponseSchema,
    IserverHistoryLastResponseSchema,
    IserverHistoryMidpointResponseSchema,
  ]),
  getMdSnapshotQuery: t.Object({
    conids: t.String({
      example: '265598,8314',
      description:
        'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
    }),
    fields: t.Optional(
      t.String({
        example: '55,31,84,86',
        description:
          "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
      }),
    ),
  }),
  closeAllMdStreamsResponse200: t.Object(
    {
      unsubscribed: t.Optional(
        t.Boolean({ description: "The sole key 'unsubscribed' will have boolean value true." }),
      ),
    },
    { description: 'Indicates a successful request to unsubscribe all streams.' },
  ),
  getBondFiltersQuery: t.Object({
    symbol: t.String({ example: 'BOND', description: 'This should always be set to "BOND"' }),
    issuerId: t.String({
      example: 'e1400715',
      description:
        'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
    }),
  }),
  getContractInfoQuery: t.Object({
    conid: t.Optional(
      t.String({
        example: '265598',
        description:
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      }),
    ),
    sectype: t.Optional(t.Unknown()),
    month: t.Optional(t.Unknown()),
    exchange: t.Optional(t.Unknown()),
    strike: t.Optional(t.Unknown()),
    right: t.Optional(
      t.UnionEnum(['C', 'P'], {
        description:
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
        default: undefined,
      }),
    ),
    issuerId: t.Optional(
      t.String({
        example: 'e1234567',
        description: 'Set the issuerId for the given bond issuer type.',
      }),
    ),
    filters: t.Optional(t.Unknown()),
  }),
  getContractStrikesQuery: t.Object({
    conid: t.String({
      example: '265598',
      description:
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
    }),
    sectype: t.UnionEnum(['OPT', 'FOP', 'WAR'], {
      description:
        'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
      default: undefined,
    }),
    month: t.String({
      example: 'JAN24',
      description:
        'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
    }),
    exchange: t.Optional(
      t.String({
        example: 'CME',
        description:
          'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
        default: 'SMART',
      }),
    ),
  }),
  getContractStrikesResponse200: t.Object({
    call: t.Optional(
      t.Array(t.Number({ description: 'strike price' }), {
        description:
          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
      }),
    ),
    put: t.Optional(
      t.Array(t.Number({ description: 'strike price' }), {
        description:
          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
      }),
    ),
  }),
  getAllWatchlistsQuery: t.Object({
    SC: t.Optional(t.Literal('USER_WATCHLIST', { example: 'USER_WATCHLIST' })),
  }),
  getAllAccountsResponse200: t.Array(AccountAttributesSchema, {
    description: 'Array of objects representing accounts in the structure.',
  }),
  getAllAccountsForConidParams: t.Object({
    conid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8314,
      description: 'Conid of the instrument for which positions are requested.',
    }),
  }),
  getAllAccountsForConidResponse200: t.Record(t.String(), IndividualPositionSchema),
  getAllSubaccountsResponse200: t.Array(AccountAttributesSchema),
  getManySubaccountsParams: t.Object({
    accountId: t.String({ example: 'DU123456', description: 'accountId' }),
  }),
  getManySubaccountsQuery: t.Object({
    nocache: t.Optional(
      t.Boolean({ description: 'Set if request should be made without caching.', default: false }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 2,
        description:
          'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 1000,
        example: 2,
        description: 'Number of accounts to return per page.',
        default: 20,
      }),
    ),
  }),
  getAssetAllocationParams: t.Object({
    accountId: t.String({ description: 'Account ID whose allocations are requested.' }),
  }),
  getAssetAllocationQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
      }),
    ),
  }),
  getComboPositionsQuery: t.Object({
    nocache: t.Optional(
      t.Boolean({ description: 'Set if request should be made without caching.', default: false }),
    ),
  }),
  getPortfolioLedgerParams: t.Object({
    accountId: t.String({
      example: 'DU123456',
      description: 'Account ID whose ledger data is requested.',
    }),
  }),
  getPortfolioLedgerQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
      }),
    ),
  }),
  getPortfolioMetadataParams: t.Object({
    accountId: t.String({
      example: 'DU123456',
      description: 'Account ID whose attributes are requested.',
    }),
  }),
  getPositionByConidParams: t.Object({
    accountId: t.String({
      example: 'DU123456',
      description: 'Account ID whose position in the given instrument is requested.',
    }),
    conid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 265598,
      description: 'Conid of the instrument whose position in the account is requested.',
    }),
  }),
  getPositionByConidQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      }),
    ),
  }),
  getPaginatedPositionsParams: t.Object({
    accountId: t.String({
      example: 'DU123456',
      description: 'Account ID whose positions are requested.',
    }),
    pageId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description:
        'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
    }),
  }),
  getPaginatedPositionsQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      }),
    ),
    sort: t.Optional(t.Unknown()),
    direction: t.Optional(t.Unknown()),
    waitForSecDef: t.Optional(
      t.Boolean({
        description:
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
      }),
    ),
  }),
  getPaginatedPositionsResponse200: t.Array(IndividualPositionSchema, {
    description: 'Array of objects reflecting all positions in the given account.',
  }),
  getPortfolioSummaryParams: t.Object({
    accountId: t.String({ example: 'DU123456', description: 'accountId' }),
  }),
  getPortfolioSummaryQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
      }),
    ),
  }),
  getUncachedPositionsParams: t.Object({
    accountId: t.String({ example: 'DU123456', description: 'accountId' }),
  }),
  getUncachedPositionsQuery: t.Object({
    model: t.Optional(
      t.String({
        example: 'MP.Sample-Model',
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      }),
    ),
    direction: t.Optional(
      t.UnionEnum(['a', 'd'], {
        description:
          'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
        default: 'a',
      }),
    ),
  }),
  getConidsByExchangeQuery: t.Object({
    exchange: t.String({
      example: 'AMEX',
      description: 'Exchange from which derivatives should be retrieved from.',
    }),
    assetClass: t.Optional(t.Unknown()),
  }),
  getConidsByExchangeResponse200: t.Array(
    t.Object({
      ticker: t.Optional(t.String({ description: 'The ticker symbol of the contract.' })),
      conid: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The contract identifier of the returned contract.',
        }),
      ),
      exchange: t.Optional(
        t.String({ description: 'The primary exchange of the returned contract.' }),
      ),
    }),
  ),
  getFutureBySymbolQuery: t.Object({
    symbols: t.String({
      example: 'ES,MES',
      description:
        'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
    }),
    exchange: t.Optional(
      t.String({ example: 'CME', description: 'Primary listing exchange for the Future.' }),
    ),
  }),
  getInstrumentDefinitionQuery: t.Object({
    conids: t.String({
      example: '265598,8314',
      description: 'A comma separated series of contract IDs.',
    }),
  }),
  getStockBySymbolQuery: t.Object({
    symbols: t.String({
      example: 'AAPL,IBKR',
      description:
        'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
    }),
  }),
  openWebsocketQuery: t.Object({
    bearer_token: t.Optional(
      t.String({
        example:
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
      }),
    ),
    oauth_token: t.Optional(t.String({ example: 'a1b2c3d4' })),
  }),
  openWebsocketHeaders: t.Object({
    connection: t.Literal('Upgrade'),
    upgrade: t.Literal('websocket'),
  }),
  openWebsocketCookie: t.Cookie({ api: t.String({ example: 'c8fh17fnjr01hfnrh39rhfh8shd1hd93' }) }),
  modifyFyiEmailsQuery: t.Object({ enabled: t.Unknown() }),
  readFyiNotificationParams: t.Object({ notificationId: t.Unknown() }),
  deleteFyiDeviceParams: t.Object({ deviceId: t.Unknown() }),
  deleteAlertParams: t.Object({
    accountId: t.String({ example: 'U1234567' }),
    alertId: t.String({
      example: '9876543210',
      description:
        'order_id returned from the original alert creation, or from the list of available alerts.',
    }),
  }),
  deleteAlertBody: t.Object({}),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
