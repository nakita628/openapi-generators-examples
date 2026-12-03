import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAttributesSchema,
  AccountSummaryResponseSchema,
  AdvancedOrderRejectSchema,
  AlertActivationResponseSchema,
  AlertCreationResponseSchema,
  AlertDeletionResponseSchema,
  AlertDetailsSchema,
  AlertsSchema,
  AlgosResponseSchema,
  AllocationGroupSchema,
  AllocationGroupsSchema,
  AllocationMethodSchema,
  AllocationResponseSchema,
  AvailableFundsResponseSchema,
  BondFiltersResponseSchema,
  BrokerageSessionInitRequestSchema,
  BrokerageSessionStatusSchema,
  CashAnalyzerResponseSchema,
  CategoryTreeResponseSchema,
  ComboPositionResponseSchema,
  ContractInfoSchema,
  ContractRulesSchema,
  CurrencyPairsSchema,
  DeliveryOptionsSchema,
  DetailedContractInformationSchema,
  DisclaimerInfoSchema,
  DynAccountSearchResponseSchema,
  FeaturesSchema,
  ForecastDetailsResponseSchema,
  ForecastMarketResponseSchema,
  ForecastRulesResponseSchema,
  ForecastSchedulesResponseSchema,
  FyiEnableDeviceOptionSchema,
  FyiSettingsSchema,
  FyiVTSchema,
  GetInvestedAccountsSummarySchema,
  IndividualPositionArraySchema,
  IndividualPositionSchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  IserverScannerParamsSchema,
  IserverScannerRunRequestSchema,
  IserverScannerRunResponseSchema,
  IserverSnapshotSchema,
  LedgerSchema,
  LiveOrdersResponseSchema,
  MdFieldsSchema,
  ModelListResponseSchema,
  ModelPositionResponseSchema,
  ModelPresetsResponseSchema,
  ModelSummaryResponseSchema,
  NotificationReadAcknowledgeSchema,
  NotificationsSchema,
  OrderCancelSuccessSchema,
  OrderPreviewSchema,
  OrderReplyMessageSchema,
  OrderReplyNotFoundSchema,
  OrderStatusSchema,
  OrderSubmitErrorSchema,
  OrderSubmitSuccessSchema,
  PerformanceResponseSchema,
  PnlPartitionedResponseSchema,
  Portfolio2PositionsSchema,
  PortfolioAllocationsSchema,
  PortfolioSummarySchema,
  PresetsSchema,
  RebalanceAllocationPreviewSchema,
  RebalanceSubscriptionResponseSchema,
  ScheduleResponseSchema,
  SecDefInfoResponseSchema,
  SecdefSearchResponseSchema,
  SetAccountResponseSchema,
  SignatureAndOwnersSchema,
  SingleOrderSubmissionRequestSchema,
  SingleWatchlistSchema,
  SsoValidateResponseSchema,
  StocksSchema,
  SubAccountsSchema,
  Subaccounts2ResponseSchema,
  SummaryMarketValueResponseSchema,
  SummaryOfAccountBalancesResponseSchema,
  SummaryOfAccountMarginResponseSchema,
  TickleResponseSchema,
  TradesResponseSchema,
  TradingScheduleSchema,
  TransactionsResponseSchema,
  TrsrvSecDefResponseSchema,
  TwsInvestDivestResponseSchema,
  TypecodesSchema,
  UserAccountsResponseSchema,
  UtcDateTimeSchema,
  WatchlistDeleteSuccessSchema,
  WatchlistsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ApiFaFaPresetGet: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(ModelPresetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaFaPresetSave: t.procedure
    .input(ModelPresetsResponseSchema)
    .output(
      type({
        'error?': type('string').describe('Report the behavior when attempting to save.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaIsFullMaster: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(
      type({
        'isFullMaster?': type('boolean').describe(
          'True if the authenticated advisor is a full master account.',
        ),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelAccountsDetails: t.procedure
    .input(
      type({
        'calcPnls?': type('boolean').describe('Determine if Profit and Loss values'),
        'model?': type('string').describe('Request model to pull account details from.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(
      type({
        'accountInfoList?': type(
          type({
            'account?': type('string').describe('Account identifier.'),
            'accountImbalance?': type('string').describe(
              "Account's imbalance from the target allocation.",
            ),
            'alias?': type('string').describe('Account alias.'),
            'baseCcyAccount?': type('string').describe('Base currency of the account.'),
            'costBasis?': type('string').describe('Cost basis.'),
            'exchangeRate?': type('number').describe(
              'Exchange rate of the account base currency to the model base currency.',
            ),
            'nlv?': type('string').describe('The net liquidation value of the instrument.'),
            'numInstrumentsOutsideRange?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The number of instruments held by the account outside of the alloted range from the presets.',
              ),
            'unrealizedPnL?': type('string').describe(
              'The unrealized profit and loss of the model within the account.',
            ),
          }),
        )
          .array()
          .describe('Collection of accounts held in the model.'),
        'baseCcyMaster?': type('string').describe('Base currency of the model.'),
        'model?': type('string').describe('Model retrieving accounts from.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the request.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelCashAnalyzer: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(CashAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivest: t.procedure
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to invest accounts into.'),
        'accountList?': type(
          type({
            'account?': type('string').describe('Account identifier to invest.'),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest in the model from the account.',
            ),
          }),
        )
          .array()
          .describe('Collection of accounts to invest in a model.'),
      }),
    )
    .output(
      type({
        'reqID?': type('string').describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelInvestDivestPositions: t.procedure
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to retrieve accounts from.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    )
    .output(GetInvestedAccountsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelList: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(ModelListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelPositions: t.procedure
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
        'sortField?': type(
          "'actual' | 'actualRangeMax' | 'actualRangeMin' | 'ccy' | 'conid' | 'dlv' | 'instrumentImbalance' | 'instrument' | 'mismatchType' | 'mv' | 'position' | 'target'",
        ).describe(
          "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
        ),
        'sortDirection?': type("'ASC' | 'DESC'").describe(
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of positions to return.'),
      }),
    )
    .output(ModelPositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToExistingTargets: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToNewTargets: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of position targets for the model.'),
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code of the cash target (ISO 4217).'),
            'target?': type('number').describe(
              'Target allocation for the currency, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the cash target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of currency cash targets for the model.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelRebalanceToSpecificTargets: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe(
            'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          ),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(RebalanceAllocationPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSave: t.procedure
    .input(
      type({
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code to hold positions.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('Array target cash objects'),
        desc: type('string').describe(
          'Personal description of model to read in IBKR GUI elements.',
        ),
        isStatic: type('boolean').describe(
          'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
        ),
        model: type('string').describe('Name of your model.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier, conid, to designate which security to hold.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('List containing all contracts to hold in the model.'),
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSubmitTransfers: t.procedure
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'fpOrderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          ),
      }),
    )
    .output(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelSummary: t.procedure
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
      }),
    )
    .output(ModelSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFaModelTwsInvestDivest: t.procedure
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'account?': type('string').describe(
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
        ),
        'accountList?': type('string[]').describe(
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
        ),
        'group?': type('string').describe(
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
        ),
        modelList: type(
          type({
            'investCurrency?': type('string').describe(
              'Currency (ISO 4217) of the invest/divest amount.',
            ),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest into the model. Use a negative value to divest.',
            ),
            'model?': type('string').describe(
              'Destination model for the invest/divest instruction.',
            ),
          }),
        )
          .array()
          .describe('List of invest/divest instructions, one per model destination.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(TwsInvestDivestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiDeliveryoptionsDevice: t.procedure
    .input(FyiEnableDeviceOptionSchema)
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiFyiSettingsTypecode: t.procedure
    .input(
      type({
        typecode: TypecodesSchema,
        'enabled?': type('boolean').describe('the notification should be enabled or disabled.'),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccount: t.procedure
    .input(
      type({
        'acctId?': type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    )
    .output(SetAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationGroup: t.procedure.output(AllocationGroupsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        'prev_name?': type('string').describe(
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroup: t.procedure
    .input(
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupDelete: t.procedure
    .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAllocationGroupSingle: t.procedure
    .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
    .output(AllocationGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationPresets: t.procedure.output(PresetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApiIserverAccountAllocationPresets: t.procedure
    .input(PresetsSchema)
    .output(
      type({
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlert: t.procedure
    .input(
      type({
        accountId: 'string',
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('optional; used in case of modification and represent Alert Id'),
        alertName: type('string').describe('Alert name.'),
        alertMessage: type('string').describe('Alert message which will be sent'),
        alertRepeatable: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
          ),
        'email?': type('string').describe('Email address you want to send email alerts to'),
        'expireTime?': type('string').describe(
          'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
        ),
        'iTWSOrdersOnly?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('allow (0) or disallow (1) alerts to trigger alerts through the mobile app'),
        outsideRth: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
          ),
        'sendMessage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('allow (1) or disallow (0) alerts to trigger email messages'),
        'showPopup?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
        tif: type("'GTC' | 'GTD'").describe('Time in Force duration of alert.'),
        conditions: type(
          type({
            conidex: type('string').describe(
              'Concatenation of conid and exchange. Formatted as "conid@exchange"',
            ),
            logicBind: type("'a' | 'o' | 'n'").describe(
              'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
            ),
            operator: type("'>=' | '<=' | '>' | '<' | '=='").describe(
              'Indicates whether the trigger should be above or below the given value.',
            ),
            'timeZone?': type('string').describe('Only needed for some MTA alert condition.'),
            triggerMethod: type('string').describe('Pass the string representation of zero, "0"'),
            type: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .to('1n | 3n | 4n | 5n | 6n | 7n | 8n | 9n')
              .describe(
                'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
              ),
            value: type('string').describe('Trigger value based on Type.'),
          }),
        )
          .array()
          .describe('Container for all conditions applied for an alert to trigger.'),
      }),
    )
    .output(AlertCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdAlertActivate: t.procedure
    .input(
      type({
        accountId: 'string',
        alertId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The alert Identifier'),
        alertActive: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('1n | 0n')
          .describe('Set whether or not the alert should be active (1) or inactive (0).'),
      }),
    )
    .output(AlertActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      type({
        accountId: 'string',
        orderId: 'string',
        'acctId?': type('string').describe('Receiving account of the order ticket.'),
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('IB contract ID of the instrument.'),
        'conidex?': type('string').describe(
          'Contract ID and routing destination together in format 123456@EXCHANGE.',
        ),
        'secType?': type('string').describe('IB asset class identifier.'),
        'cOID?': type('string').describe(
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
        ),
        'parentId?': type('string').describe(
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
        ),
        'listingExchange?': type('string').describe('The listing exchange of the instrument.'),
        'isSingleGroup?': type('boolean').describe(
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
        ),
        'outsideRTH?': type('boolean').describe(
          'Instructs IB to permit the order to execute outside of regular trading hours.',
        ),
        'allOrNone?': type('boolean').describe(
          'Instructs IB to execute the order  entirely or not execute at all.',
        ),
        'auxPrice?': type('number').describe(
          'Additional price value used in certain order types, such as stop orders.',
        ),
        'ticker?': type('string').describe('Ticker symbol of the instrument.'),
        'trailingAmt?': type('number').describe('Offset used with Trailing orders.'),
        'trailingType?': type("'amt' | '%'").describe(
          'Specifies the type of trailing used with a Trailing order.',
        ),
        'referrer?': type('string').describe('IB internal identifier for order entry UI element.'),
        'cashQty?': type('number').describe('Quantity of currency used with cash quantity orders.'),
        'useAdaptive?': type('boolean').describe(
          'Instructs IB to apply the Price Management Algo.',
        ),
        'isCcyConv?': type('boolean').describe(
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
        ),
        orderType: type('string').describe('IB order type identifier.'),
        'price?': type('number').describe('Price of the order ticket, where applicable.'),
        side: type("'BUY' | 'SELL'").describe('Side of the order ticket.'),
        tif: type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
          'Time in force of the order ticket.',
        ),
        quantity: type('number').describe(
          'Quantity of the order ticket in units of the instrument.',
        ),
        'strategy?': type('string').describe('The name of an execution algorithm.'),
        'strategyParameters?': type({
          'PLACEHOLDER?': type('string').describe(
            'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
          ),
        }).describe('Parameters governing the selected algorithm, if applicable.'),
        'extOperator?': type('string').describe(
          'ExtOperator is used to identify external operator',
        ),
        'manualIndicator?': type('boolean').describe(
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
        ),
        'taxOptimizerId?': type('string').describe(
          'Identifies set of tax lots selected, for gains and losses management.',
        ),
        'jsonPayload?': type({
          'allocation_profile?': type({
            'alloc_type?': type("'SHARE' | 'CASH'").describe(
              'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
            ),
            'allocations?': type(
              type({
                'account?': type('string').describe('Account to allocate trades to.'),
                'amount?': type('number').describe(
                  'Allocation to the given account based on the alloc_type.',
                ),
              }),
            )
              .array()
              .describe('List of accounts to allocate a trade and the affiliated quantity.'),
          }).describe(
            'The assigned contents for how the order should be allocated amongst subaccount(s).',
          ),
        }),
      }),
    )
    .output(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderSubmitErrorSchema)).or(OrderReplyMessageSchema),
      ).or(AdvancedOrderRejectSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdOrderOrderId: t.procedure
    .input(
      type({
        accountId: 'string',
        orderId: 'string',
        'extOperator?': 'string',
        'manualIndicator?': 'boolean',
        'manualCancelTime?': 'string',
      }),
    )
    .output(type(OrderCancelSuccessSchema).or(OrderSubmitErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrders: t.procedure
    .input(
      type({
        accountId: 'string',
        'orders?': type(SingleOrderSubmissionRequestSchema)
          .array()
          .describe(
            'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          ),
      }),
    )
    .output(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
      ).or(AdvancedOrderRejectSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountAccountIdOrdersWhatif: t.procedure
    .input(
      type({
        accountId: 'string',
        'orders?': type(SingleOrderSubmissionRequestSchema)
          .array()
          .describe(
            'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          ),
      }),
    )
    .output(OrderPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAccountModelCodeOrders: t.procedure
    .input(
      type({
        modelCode: 'string',
        orders: type(
          type({
            'acctId?': type('string').describe(
              'Sub-account identifier the order applies to under the model.',
            ),
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to trade.'),
            'conidex?': type('string').describe(
              'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
            ),
            'secType?': type('string').describe(
              'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
            ),
            'cOID?': type('string').describe(
              'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
            ),
            'parentId?': type('string').describe(
              '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
            ),
            'orderType?': type(
              "'MKT' | 'LMT' | 'STP' | 'STOP_LIMIT' | 'MIDPRICE' | 'TRAIL' | 'TRAILLMT'",
            ).describe('Order type.'),
            'listingExchange?': type('string').describe(
              'Preferred listing exchange for the instrument.',
            ),
            'isSingleGroup?': type('boolean').describe(
              'True to submit the order set as a single OCA group.',
            ),
            'outsideRTH?': type('boolean').describe(
              'True to allow the order to execute outside regular trading hours.',
            ),
            'price?': type('number').describe(
              'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
            ),
            'auxPrice?': type('number').describe(
              'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
            ),
            'side?': type("'BUY' | 'SELL'").describe('Order side.'),
            'ticker?': type('string').describe('Instrument ticker symbol.'),
            'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
              'Time in force for the order.',
            ),
            'trailingAmt?': type('number').describe(
              'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
            ),
            'trailingType?': type("'amt' | '%'").describe('Trailing amount type.'),
            'referrer?': type('string').describe(
              'Optional referrer identifier used for internal tracking.',
            ),
            'quantity?': type('number').describe(
              'Share quantity to trade. Mutually exclusive with `cashQty`.',
            ),
            'cashQty?': type('number').describe(
              'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
            ),
            'fxQty?': type('number').describe('FX quantity for currency conversion orders.'),
            'useAdaptive?': type('boolean').describe(
              'True to route the order using the IB Adaptive algorithm.',
            ),
            'isCcyConv?': type('boolean').describe(
              'True if the order is a currency conversion order.',
            ),
            'allocationMethod?': type('string').describe(
              "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
            ),
            'strategy?': type('string').describe('Optional algorithmic execution strategy name.'),
            'strategyParameters?': type({}).describe(
              'Parameters passed to the selected algorithmic strategy.',
            ),
          }),
        )
          .array()
          .describe('Collection of order instructions to submit against the model portfolio.'),
      }),
    )
    .output(
      type(
        type({
          'order_id?': type('string').describe(
            'Identifier of the submitted model portfolio order.',
          ),
          'order_status?': type('string').describe(
            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
          ),
          'encrypt_message?': type('string').describe(
            'Internal encrypted acknowledgement of the submission.',
          ),
          'id?': type('string').describe(
            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
          ),
          'message?': type('string[]').describe(
            'Confirmation prompts that must be acknowledged before the order is transmitted.',
          ),
          'isSuspended?': type('boolean').describe(
            'True if the order is suspended pending reply confirmation.',
          ),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthSsodhInit: t.procedure
    .input(BrokerageSessionInitRequestSchema)
    .output(BrokerageSessionStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverAuthStatus: t.procedure.output(BrokerageSessionStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApiIserverContractRules: t.procedure
    .input(
      type({
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Contract identifier for the interested contract.'),
        'isBuy?': type('boolean').describe(
          'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
        ),
        'modifyOrder?': type('boolean').describe(
          'Used to find trading rules related to an existing order.',
        ),
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the order identifier used for tracking a given order.'),
      }),
    )
    .output(ContractRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverDynaccount: t.procedure
    .input(
      type({
        acctId: type('string').describe('The account ID that should be set for future requests.'),
      }),
    )
    .output(SetAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverMarketdataUnsubscribe: t.procedure
    .input(
      type({
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
          ),
      }),
    )
    .output(
      type({
        'success?': type('boolean').describe(
          "The sole key 'success' will have boolean value true.",
        ),
      }).describe('Acknowledges a successful request.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverNotification: t.procedure
    .input(
      type({
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
          ),
        'reqId?': type('string').describe(
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
        'text?': type('string').describe(
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
        ),
      }),
    )
    .output(type('string').describe('Confirms successful reply to the server prompt.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppress: t.procedure
    .input(
      type({
        'messageIds?': type(
          type
            .enumerated(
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
            )
            .describe(
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
            ),
        )
          .array()
          .describe('Array of order reply messageId identifier strings to be suppressed.'),
      }),
    )
    .output(
      type({
        'status?': type('string').describe(
          'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
        ),
      }).describe('Confirms successful reply to the server prompt.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverQuestionsSuppressReset: t.procedure
    .output(
      type({
        'status?': type('string').describe(
          'Confirms the successful removal of suppression. Always returns "Submitted".',
        ),
      }).describe('Confirms successful removal of suppression.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverReplyReplyId: t.procedure
    .input(
      type({
        replyId: 'string',
        'confirmed?': type('boolean').describe(
          'Value of true answers the question in the affirmative and proceeds with order submission.',
        ),
      }),
    )
    .output(
      type(
        type(
          type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(
            OrderSubmitErrorSchema,
          ),
        ).or(OrderReplyNotFoundSchema),
      ).or(AdvancedOrderRejectSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverScannerRun: t.procedure
    .input(IserverScannerRunRequestSchema)
    .output(IserverScannerRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefSearch: t.procedure
    .input(
      type({
        'symbol?': type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': "'STK' | 'IND' | 'BOND'",
        'name?': type('boolean').describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
        'more?': 'boolean',
        'fund?': type('boolean').describe('fund search'),
        'fundFamilyConidEx?': 'string',
        'pattern?': type('boolean').describe('pattern search'),
        'referrer?': 'string',
      }),
    )
    .output(SecdefSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverSecdefSearch: t.procedure
    .input(
      type({
        symbol: type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': type("'STK' | 'IND' | 'BOND'").describe(
          'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
        ),
        'name?': type('boolean').describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
        'more?': 'boolean',
        'fund?': type('boolean').describe('fund search'),
        'fundFamilyConidEx?': 'string',
        'pattern?': type('boolean').describe('pattern search'),
        'referrer?': 'string',
      }),
    )
    .output(SecdefSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlist: t.procedure
    .input(type({ id: 'string' }))
    .output(SingleWatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiIserverWatchlist: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
        ),
        name: type('string').describe(
          'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
        ),
        rows: type(type({ 'C?': type('string').describe('Conid as string.') }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('The submitted watchlist ID.'),
        'hash?': type('string').describe("IB's internal hash of the submitted watchlist."),
        'name?': type('string').describe('The submitted human-readable watchlist name.'),
        'readOnly?': type('boolean').describe(
          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
        ),
        'instruments?': type('unknown[]')
          .and(type('unknown[] <= 0'))
          .describe(
            'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverWatchlist: t.procedure
    .input(type({ id: 'string' }))
    .output(WatchlistDeleteSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiLogout: t.procedure
    .output(
      type({
        'status?': type('boolean').describe(
          'Confirms that the logout action was performed successfully.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthAccessToken: t.procedure
    .output(
      type({
        'is_true?': type('boolean').describe(
          'Indicates whether the authorizing username is paper or not.',
        ),
        'oauth_token?': type('string').describe(
          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
        ),
        'oauth_token_secret?': type('string').describe(
          'OAuth token secret value. Base64-encoded string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthLiveSessionToken: t.procedure
    .output(
      type({
        'diffie_hellman_challenge?': type('string').describe(
          'Diffie-Hellman challenge value used to compute live session token locally by client.',
        ),
        'live_session_token_signature?': type('string').describe(
          'Signature value used to validate successful client-side computation of live session token.',
        ),
        'live_session_token_expiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiOauthRequestToken: t.procedure
    .output(
      type({
        'oauth_token?': type('string').describe(
          'Temporary OAuth access token. 20 character hex value.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllocation: t.procedure
    .input(
      type({
        acctIds: type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        type: type(
          "'FINANCIAL_INSTRUMENT' | 'ASSET_CLASS' | 'SECTOR' | 'REGION' | 'COUNTRY' | 'ALL'",
        ).describe(
          'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
        ),
        'currency?': type('string').describe(
          'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
        ),
        'date?': type('string').describe(
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
        ),
        'model?': type('string').describe(
          'Optional. Model portfolio name to use for the allocation calculation.',
        ),
      }),
    )
    .output(AllocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaAllperiods: t.procedure
    .input(
      type({
        'param?': type('string').describe(
          'only one account. If defined, accounts passed in request body ignored',
        ),
        'acctIds?': type('string[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
      }),
    )
    .output(DetailedContractInformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaPerformance: t.procedure
    .input(
      type({
        'acctIds?': type('unknown[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
        'period?': type("'1D' | '7D' | 'MTD' | '1M' | '3M' | '6M' | '12M' | 'YTD'").describe(
          'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
        ),
      }),
    )
    .output(PerformanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPaTransactions: t.procedure
    .input(
      type({
        'acctIds?': type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        'conids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
            ),
        ).array(),
        'currency?': type('string').describe('Define the currency to display price amounts with.'),
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the number of days to receive transaction data for.'),
      }),
    )
    .output(TransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiPortfolioAccountIdPositionsInvalidate: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Account ID whose cached portfolio positions will be discarded.',
        ),
      }),
    )
    .output(
      type({
        'message?': type('string').describe(
          'Indicates success or failure of request to discard cached positions.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiTickle: t.procedure.output(TickleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiAceswsAccountIdSignaturesAndOwners: t.procedure
    .input(
      type({
        accountId: type('string').describe('The account identifier to receive information for'),
      }),
    )
    .output(SignatureAndOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiContractTradingSchedule: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
        'exchange?': type('string').describe(
          'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
        ),
      }),
    )
    .output(ScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastCategoryTree: t.procedure.output(CategoryTreeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiForecastContractDetails: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the information for.',
        ),
      }),
    )
    .output(ForecastDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractMarket: t.procedure
    .input(
      type({
        underlyingConid: type('string').describe('Underlying event index contract identifier.'),
        'exchange?': type('string').describe('Exchange to filter contract by.'),
      }),
    )
    .output(ForecastMarketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractRules: t.procedure
    .input(
      type({
        conid: type('string').describe('Provide the contract identifier to retrieve rules for.'),
      }),
    )
    .output(ForecastRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiForecastContractSchedules: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
      }),
    )
    .output(ForecastSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiDeliveryoptions: t.procedure.output(DeliveryOptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiFyiDisclaimerTypecode: t.procedure
    .input(type({ typecode: TypecodesSchema }))
    .output(DisclaimerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDisclaimerTypecode: t.procedure
    .input(type({ typecode: TypecodesSchema }))
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiNotifications: t.procedure
    .input(
      type({
        max: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
          ),
        'include?': type('unknown').describe(
          'Include only the specified typecode notifications in the request.',
        ),
        'exclude?': type('unknown').describe(
          'Include all subscribed notifications except the typecodes passed here.',
        ),
        'id?': type('unknown').describe(
          'if more required, notifcationId of last notification should be used to define next batch border',
        ),
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiFyiSettings: t.procedure.output(FyiSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiFyiUnreadnumber: t.procedure
    .output(
      type({
        'BN?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Returns the number of unread notifications.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAlertAlertId: t.procedure
    .input(
      type({
        alertId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('alert identifier, internally referenced as order id'),
        type: type("'Q'").describe('queryType'),
      }),
    )
    .output(AlertDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAllocationAccounts: t.procedure.output(SubAccountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverAccountAllocationModels: t.procedure
    .output(
      type({
        '[string]': type('string').describe(
          'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
        ),
      }).describe(
        'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountMta: t.procedure.output(AlertDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverAccountOrderStatusOrderId: t.procedure
    .input(
      type({
        orderId: type('string').describe('The IB-assigned order ID of the desired order ticket.'),
      }),
    )
    .output(OrderStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountOrders: t.procedure
    .input(
      type({
        'filters?':
          "'inactive' | 'pending_submit' | 'pre_submitted' | 'submitted' | 'filled' | 'pending_cancel' | 'cancelled' | 'warn_state' | 'sort_by_time'",
        'force?': 'boolean',
      }),
    )
    .output(LiveOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountPnlPartitioned: t.procedure
    .output(PnlPartitionedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountSearchSearchPattern: t.procedure
    .input(
      type({
        searchPattern: type('string').describe(
          'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
        ),
      }),
    )
    .output(DynAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountTrades: t.procedure
    .input(
      type({
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TradesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdAlerts: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummary: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(AccountSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryAvailableFunds: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(AvailableFundsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryBalances: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryOfAccountBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMargins: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryOfAccountMarginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccountAccountIdSummaryMarketValue: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryMarketValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverAccounts: t.procedure.output(UserAccountsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverContractConidAlgos: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
        'algos?': type("'Adaptive' | 'Vwap'").describe(
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
        ),
        'addDescription?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          ),
        'addParams?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
      }),
    )
    .output(AlgosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfo: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    )
    .output(ContractInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverContractConidInfoAndRules: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    )
    .output(type(ContractInfoSchema).and(type({ 'rules?': ContractRulesSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverCurrencyPairs: t.procedure
    .input(
      type({
        currency: type('string').describe(
          'Specify the target currency you would like to receive official pairs of.',
        ),
      }),
    )
    .output(CurrencyPairsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverExchangerate: t.procedure
    .input(
      type({
        target: type('string').describe('Specify the quote currency to request data for.'),
        source: type('string').describe('Specify the base currency to request data for.'),
      }),
    )
    .output(
      type({
        'rate?': type('number').describe('Returns the exchange rate for the currency pair.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataHistory: t.procedure
    .input(
      type({
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        period: 'string',
        bar: 'string',
        'exchange?': 'string',
        'outsideRth?': 'boolean',
        'startTime?': UtcDateTimeSchema,
        'direction?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('-1n | 1n'),
        'source?': 'string',
      }),
    )
    .output(
      type(type(IserverHistoryBidAskResponseSchema).or(IserverHistoryLastResponseSchema)).or(
        IserverHistoryMidpointResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataSnapshot: t.procedure
    .input(
      type({
        conids: type('string').describe(
          'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
        ),
        'fields?': MdFieldsSchema,
      }),
    )
    .output(IserverSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverMarketdataUnsubscribeall: t.procedure
    .output(
      type({
        'unsubscribed?': type('boolean').describe(
          "The sole key 'unsubscribed' will have boolean value true.",
        ),
      }).describe('Indicates a successful request to unsubscribe all streams.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverScannerParams: t.procedure.output(IserverScannerParamsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiIserverSecdefBondFilters: t.procedure
    .input(
      type({
        symbol: type('string').describe('This should always be set to "BOND"'),
        issuerId: type('string').describe(
          'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
        ),
      }),
    )
    .output(BondFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefInfo: t.procedure
    .input(
      type({
        'conid?': type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        'sectype?': type('unknown').describe(
          'Security type of the requested contract of interest.',
        ),
        'month?': type('unknown').describe('Expiration month for the given derivative.'),
        'exchange?': type('unknown').describe(
          'Designate the exchange you wish to receive information for in relation to the contract.',
        ),
        'strike?': type('unknown').describe(
          'Set the strike price for the requested contract details',
        ),
        'right?': type("'C' | 'P'").describe(
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
        ),
        'issuerId?': type('string').describe('Set the issuerId for the given bond issuer type.'),
        'filters?': type('unknown').describe(
          'comma separted list of additional filters. Applicable when SecTyp is BOND',
        ),
      }),
    )
    .output(SecDefInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverSecdefStrikes: t.procedure
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        sectype: type("'OPT' | 'FOP' | 'WAR'").describe(
          'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
        ),
        month: type('string').describe(
          'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
        ),
        'exchange?': type('string').describe(
          'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
        ),
      }),
    )
    .output(
      type({
        'call?': type(type('number').describe('strike price'))
          .array()
          .describe(
            'Array containing a series of comma separated values representing potential call strikes for the instrument.',
          ),
        'put?': type(type('number').describe('strike price'))
          .array()
          .describe(
            'Array containing a series of comma separated values representing potential put strikes for the instrument.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiIserverWatchlists: t.procedure
    .input(type({ 'SC?': "'USER_WATCHLIST'" }))
    .output(WatchlistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccounts: t.procedure
    .output(
      type(AccountAttributesSchema)
        .array()
        .describe('Array of objects representing accounts in the structure.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioPositionsConid: t.procedure
    .input(
      type({
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument for which positions are requested.'),
      }),
    )
    .output(type({ '[string]': IndividualPositionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts: t.procedure
    .output(type(AccountAttributesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioSubaccounts2: t.procedure
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'nocache?': type('boolean').describe('Set if request should be made without caching.'),
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
          ),
        'pageSize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
          .describe('Number of accounts to return per page.'),
      }),
    )
    .output(Subaccounts2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdAllocation: t.procedure
    .input(
      type({
        accountId: type('string').describe('Account ID whose allocations are requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
        ),
      }),
    )
    .output(PortfolioAllocationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdComboPositions: t.procedure
    .input(
      type({
        'nocache?': type('boolean').describe('Set if request should be made without caching.'),
      }),
    )
    .output(ComboPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdLedger: t.procedure
    .input(
      type({
        accountId: type('string').describe('Account ID whose ledger data is requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
        ),
      }),
    )
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdMeta: t.procedure
    .input(
      type({ accountId: type('string').describe('Account ID whose attributes are requested.') }),
    )
    .output(AccountAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionConid: t.procedure
    .input(
      type({
        accountId: type('string').describe(
          'Account ID whose position in the given instrument is requested.',
        ),
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument whose position in the account is requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
      }),
    )
    .output(IndividualPositionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdPositionsPageId: t.procedure
    .input(
      type({
        accountId: type('string').describe('Account ID whose positions are requested.'),
        pageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
          ),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'sort?': type('unknown').describe(
          'sorting of result positions by specified field. Defaulted to "name" field.',
        ),
        'direction?': type('unknown').describe(
          'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
        ),
        'waitForSecDef?': type('boolean').describe(
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
        ),
      }),
    )
    .output(
      type(IndividualPositionSchema)
        .array()
        .describe('Array of objects reflecting all positions in the given account.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolioAccountIdSummary: t.procedure
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
        ),
      }),
    )
    .output(PortfolioSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiPortfolio2AccountIdPositions: t.procedure
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'direction?': type("'a' | 'd'").describe(
          'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
        ),
      }),
    )
    .output(Portfolio2PositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiSsoValidate: t.procedure.output(SsoValidateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApiTrsrvAllConids: t.procedure
    .input(
      type({
        exchange: type('string').describe(
          'Exchange from which derivatives should be retrieved from.',
        ),
        'assetClass?': type('unknown').describe('asset class'),
      }),
    )
    .output(
      type(
        type({
          'ticker?': type('string').describe('The ticker symbol of the contract.'),
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The contract identifier of the returned contract.'),
          'exchange?': type('string').describe('The primary exchange of the returned contract.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvFutures: t.procedure
    .input(
      type({
        symbols: type('string').describe(
          'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
        ),
        'exchange?': type('string').describe('Primary listing exchange for the Future.'),
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdef: t.procedure
    .input(type({ conids: type('string').describe('A comma separated series of contract IDs.') }))
    .output(TrsrvSecDefResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvSecdefSchedule: t.procedure
    .input(
      type({
        assetClass: type(
          "'STK' | 'OPT' | 'FUT' | 'CFD' | 'WAR' | 'SWP' | 'FND' | 'BND' | 'ICS'",
        ).describe(
          'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
        ),
        symbol: type('string').describe('Specify the symbol for your contract.'),
        'exchange?': type('string').describe('Specify the primary exchange of your contract.'),
        'exchangeFilter?': type('string').describe(
          'Specify all exchanges you want to retrieve data from.',
        ),
      }),
    )
    .output(TradingScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiTrsrvStocks: t.procedure
    .input(
      type({
        symbols: type('string').describe(
          'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
        ),
      }),
    )
    .output(StocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApiWs: t.procedure
    .input(type({ 'bearer_token?': 'string', 'oauth_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiDeliveryoptionsEmail: t.procedure
    .input(
      type({
        enabled: type('unknown').describe(
          'Enable or disable your email. Value format: true: Enable; false: Disable\n',
        ),
      }),
    )
    .output(FyiVTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ApiFyiNotificationsNotificationId: t.procedure
    .input(
      type({
        notificationId: type('unknown').describe(
          'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
        ),
      }),
    )
    .output(NotificationReadAcknowledgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiFyiDeliveryoptionsDeviceId: t.procedure
    .input(
      type({
        deviceId: type('unknown').describe(
          "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApiIserverAccountAccountIdAlertAlertId: t.procedure
    .input(
      type({
        accountId: 'string',
        alertId: type('string').describe(
          'order_id returned from the original alert creation, or from the list of available alerts.',
        ),
        body: type({}),
      }),
    )
    .output(AlertDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
