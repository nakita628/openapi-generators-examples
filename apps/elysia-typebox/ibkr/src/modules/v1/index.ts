import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  User2Schema,
  AccountAttributesSchema,
  AccountSummaryResponseSchema,
  AdvancedOrderRejectSchema,
  AlertSchema,
  AlertActivationRequestSchema,
  AlertActivationResponseSchema,
  AlertConditionSchema,
  AlertCreationRequestSchema,
  AlertCreationResponseSchema,
  AlertDeletionResponseSchema,
  AlertDetailsSchema,
  AlertsSchema,
  AlgoParamSchema,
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
  ErrorOnlyResponseSchema,
  FailedTickleResponseSchema,
  FeaturesSchema,
  ForecastDetailsResponseSchema,
  ForecastMarketResponseSchema,
  ForecastRulesResponseSchema,
  ForecastSchedulesResponseSchema,
  FundsSchema,
  FyiEnableDeviceOptionSchema,
  FyiSettingsSchema,
  FyiVTSchema,
  GetInvestedAccountsSummarySchema,
  IndividualComboPositionSchema,
  IndividualPositionSchema,
  IndividualPositionArraySchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  IserverScannerParamsSchema,
  IserverScannerRunRequestSchema,
  IserverScannerRunResponseSchema,
  IserverSnapshotSchema,
  LedgerSchema,
  LiveOrdersResponseSchema,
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
  OrdersSubmissionRequestSchema,
  PerformanceResponseSchema,
  PnlPartitionedResponseSchema,
  Portfolio2PositionsSchema,
  PortfolioAllocationsSchema,
  PortfolioSummarySchema,
  PortfolioSummaryValueSchema,
  PresetsSchema,
  RebalanceAllocationSchema,
  RebalanceAllocationPreviewSchema,
  RebalanceAllocationTotalSchema,
  RebalanceSubscriptionResponseSchema,
  ScheduleResponseSchema,
  SecDefInfoResponseSchema,
  SecdefSearchResponseSchema,
  SetAccountResponseSchema,
  SignatureAndOwnersSchema,
  SingleHistoricalBarBidAskSchema,
  SingleHistoricalBarLastSchema,
  SingleHistoricalBarMidpointSchema,
  SingleOrderSubmissionRequestSchema,
  SingleWatchlistSchema,
  SingleWatchlistEntrySchema,
  SsoValidateResponseSchema,
  StocksSchema,
  SubAccountsSchema,
  Subaccounts2ResponseSchema,
  SuccessfulTickleResponseSchema,
  SummaryMarketValueResponseSchema,
  SummaryOfAccountBalancesResponseSchema,
  SummaryOfAccountMarginResponseSchema,
  TickleResponseSchema,
  TradesResponseSchema,
  TradingScheduleSchema,
  TransactionsResponseSchema,
  TrsrvSecDefResponseSchema,
  TwsInvestDivestAllocationSchema,
  TwsInvestDivestCashTransferSchema,
  TwsInvestDivestResponseSchema,
  UserAccountsResponseSchema,
  WatchlistDeleteSuccessSchema,
  WatchlistsResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    User2: User2Schema,
    AccountAttributes: AccountAttributesSchema,
    AccountSummaryResponse: AccountSummaryResponseSchema,
    AdvancedOrderReject: AdvancedOrderRejectSchema,
    Alert: AlertSchema,
    AlertActivationRequest: AlertActivationRequestSchema,
    AlertActivationResponse: AlertActivationResponseSchema,
    AlertCondition: AlertConditionSchema,
    AlertCreationRequest: AlertCreationRequestSchema,
    AlertCreationResponse: AlertCreationResponseSchema,
    AlertDeletionResponse: AlertDeletionResponseSchema,
    AlertDetails: AlertDetailsSchema,
    Alerts: AlertsSchema,
    AlgoParam: AlgoParamSchema,
    AlgosResponse: AlgosResponseSchema,
    AllocationGroup: AllocationGroupSchema,
    AllocationGroups: AllocationGroupsSchema,
    AllocationMethod: AllocationMethodSchema,
    AllocationResponse: AllocationResponseSchema,
    AvailableFundsResponse: AvailableFundsResponseSchema,
    BondFiltersResponse: BondFiltersResponseSchema,
    BrokerageSessionInitRequest: BrokerageSessionInitRequestSchema,
    BrokerageSessionStatus: BrokerageSessionStatusSchema,
    CashAnalyzerResponse: CashAnalyzerResponseSchema,
    CategoryTreeResponse: CategoryTreeResponseSchema,
    ComboPositionResponse: ComboPositionResponseSchema,
    ContractInfo: ContractInfoSchema,
    ContractRules: ContractRulesSchema,
    CurrencyPairs: CurrencyPairsSchema,
    DeliveryOptions: DeliveryOptionsSchema,
    DetailedContractInformation: DetailedContractInformationSchema,
    DisclaimerInfo: DisclaimerInfoSchema,
    DynAccountSearchResponse: DynAccountSearchResponseSchema,
    ErrorOnlyResponse: ErrorOnlyResponseSchema,
    FailedTickleResponse: FailedTickleResponseSchema,
    Features: FeaturesSchema,
    ForecastDetailsResponse: ForecastDetailsResponseSchema,
    ForecastMarketResponse: ForecastMarketResponseSchema,
    ForecastRulesResponse: ForecastRulesResponseSchema,
    ForecastSchedulesResponse: ForecastSchedulesResponseSchema,
    Funds: FundsSchema,
    FyiEnableDeviceOption: FyiEnableDeviceOptionSchema,
    FyiSettings: FyiSettingsSchema,
    FyiVT: FyiVTSchema,
    GetInvestedAccountsSummary: GetInvestedAccountsSummarySchema,
    IndividualComboPosition: IndividualComboPositionSchema,
    IndividualPosition: IndividualPositionSchema,
    IndividualPositionArray: IndividualPositionArraySchema,
    IserverHistoryBidAskResponse: IserverHistoryBidAskResponseSchema,
    IserverHistoryLastResponse: IserverHistoryLastResponseSchema,
    IserverHistoryMidpointResponse: IserverHistoryMidpointResponseSchema,
    IserverScannerParams: IserverScannerParamsSchema,
    IserverScannerRunRequest: IserverScannerRunRequestSchema,
    IserverScannerRunResponse: IserverScannerRunResponseSchema,
    IserverSnapshot: IserverSnapshotSchema,
    Ledger: LedgerSchema,
    LiveOrdersResponse: LiveOrdersResponseSchema,
    ModelListResponse: ModelListResponseSchema,
    ModelPositionResponse: ModelPositionResponseSchema,
    ModelPresetsResponse: ModelPresetsResponseSchema,
    ModelSummaryResponse: ModelSummaryResponseSchema,
    NotificationReadAcknowledge: NotificationReadAcknowledgeSchema,
    Notifications: NotificationsSchema,
    OrderCancelSuccess: OrderCancelSuccessSchema,
    OrderPreview: OrderPreviewSchema,
    OrderReplyMessage: OrderReplyMessageSchema,
    OrderReplyNotFound: OrderReplyNotFoundSchema,
    OrderStatus: OrderStatusSchema,
    OrderSubmitError: OrderSubmitErrorSchema,
    OrderSubmitSuccess: OrderSubmitSuccessSchema,
    OrdersSubmissionRequest: OrdersSubmissionRequestSchema,
    PerformanceResponse: PerformanceResponseSchema,
    PnlPartitionedResponse: PnlPartitionedResponseSchema,
    Portfolio2Positions: Portfolio2PositionsSchema,
    PortfolioAllocations: PortfolioAllocationsSchema,
    PortfolioSummary: PortfolioSummarySchema,
    PortfolioSummaryValue: PortfolioSummaryValueSchema,
    Presets: PresetsSchema,
    RebalanceAllocation: RebalanceAllocationSchema,
    RebalanceAllocationPreview: RebalanceAllocationPreviewSchema,
    RebalanceAllocationTotal: RebalanceAllocationTotalSchema,
    RebalanceSubscriptionResponse: RebalanceSubscriptionResponseSchema,
    ScheduleResponse: ScheduleResponseSchema,
    SecDefInfoResponse: SecDefInfoResponseSchema,
    SecdefSearchResponse: SecdefSearchResponseSchema,
    SetAccountResponse: SetAccountResponseSchema,
    SignatureAndOwners: SignatureAndOwnersSchema,
    SingleHistoricalBarBidAsk: SingleHistoricalBarBidAskSchema,
    SingleHistoricalBarLast: SingleHistoricalBarLastSchema,
    SingleHistoricalBarMidpoint: SingleHistoricalBarMidpointSchema,
    SingleOrderSubmissionRequest: SingleOrderSubmissionRequestSchema,
    SingleWatchlist: SingleWatchlistSchema,
    SingleWatchlistEntry: SingleWatchlistEntrySchema,
    SsoValidateResponse: SsoValidateResponseSchema,
    Stocks: StocksSchema,
    SubAccounts: SubAccountsSchema,
    Subaccounts2Response: Subaccounts2ResponseSchema,
    SuccessfulTickleResponse: SuccessfulTickleResponseSchema,
    SummaryMarketValueResponse: SummaryMarketValueResponseSchema,
    SummaryOfAccountBalancesResponse: SummaryOfAccountBalancesResponseSchema,
    SummaryOfAccountMarginResponse: SummaryOfAccountMarginResponseSchema,
    TickleResponse: TickleResponseSchema,
    TradesResponse: TradesResponseSchema,
    TradingSchedule: TradingScheduleSchema,
    TransactionsResponse: TransactionsResponseSchema,
    TrsrvSecDefResponse: TrsrvSecDefResponseSchema,
    TwsInvestDivestAllocation: TwsInvestDivestAllocationSchema,
    TwsInvestDivestCashTransfer: TwsInvestDivestCashTransferSchema,
    TwsInvestDivestResponse: TwsInvestDivestResponseSchema,
    UserAccountsResponse: UserAccountsResponseSchema,
    WatchlistDeleteSuccess: WatchlistDeleteSuccessSchema,
    WatchlistsResponse: WatchlistsResponseSchema,
  })
  .post('/v1/api/fa/fa-preset/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getModelPresetsBody,
    response: {
      200: 'ModelPresetsResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Model Preset',
      description: 'Get the preset behavior for model rebalancing.',
      operationId: 'getModelPresets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/fa-preset/save', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModelPresetsResponse',
    response: {
      200: V1Model.setModelPresetsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Preset',
      description: 'Set the preset behavior for models.',
      operationId: 'setModelPresets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/is-full-master', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.isFullMasterBody,
    response: {
      200: V1Model.isFullMasterResponse200,
      400: t.Void(),
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Is Full Master Account',
      description:
        'Determine whether the authenticated advisor account is a full master account (i.e. has full authority to create and manage models, invest sub-accounts, and submit transfers).\nNOTE - This endpoint does not accept a `model` parameter. Supplying one has been observed to return `400 Bad Request` on live traffic.\n',
      operationId: 'isFullMaster',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/accounts-details', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getAccountsInModelBody,
    response: {
      200: V1Model.getAccountsInModelResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Models Accounts',
      description: 'Request all accounts held within a model.',
      operationId: 'getAccountsInModel',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/cash-analyzer', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.modelCashAnalyzerBody,
    response: {
      200: 'CashAnalyzerResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Model Cash Analyzer',
      description:
        'Run the model cash analyzer to review pending cash transfers, FX conversion orders, and any margin warnings that would result from the currently pending model allocation plan.\n',
      operationId: 'modelCashAnalyzer',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/invest-divest', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setAccountinvestmentInModelBody,
    response: {
      200: V1Model.setAccountinvestmentInModelResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Invest Account Into Model',
      description:
        'Submit invest or divest instructions for one or more accounts into a **single** destination model, with a **per-account** cash amount. Each entry in `accountList` pairs an account identifier with the individual `amtToInvest` value applied to that account (positive to invest, negative to divest).\n\nConstraints and comparison to `/fa/model/tws-invest-divest`:\n * Only a **single model** may be targeted per request (the top-level `model`\n   field). To invest into multiple models in one call, use\n   `/fa/model/tws-invest-divest` and its `modelList`.\n * The model must be denominated in a **single currency**; multi-currency\n   models are not supported by this endpoint. Use `/fa/model/tws-invest-divest`\n   for models holding instruments across multiple currencies.\n * FA pre-trade allocation **groups are not supported** here â€” each account\n   and its individual investment amount must be listed explicitly in\n   `accountList`.\n * Because each account is listed individually, this endpoint allows a\n   **different investment amount per account**. `/fa/model/tws-invest-divest`,\n   by contrast, splits a single `amtToInvest` equally across accounts when a\n   `group` or `accountList` is used.\n',
      operationId: 'setAccountinvestmentInModel',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/invest-divest-positions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getInvestedAccountsInModelBody,
    response: {
      200: 'GetInvestedAccountsSummary',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Summary Of Accounts Invested In The Model',
      description:
        'Request the list of all accounts already invested in the provided model and a summary of their investment.',
      operationId: 'getInvestedAccountsInModel',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getAllmodelsBody,
    response: {
      200: 'ModelListResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request All Models',
      description: 'Retrieve summaries for all models under the advisor account.',
      operationId: 'getAllmodels',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/positions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getAllModelPositionsBody,
    response: {
      200: 'ModelPositionResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Positions',
      description: 'Request all positions held within the model.',
      operationId: 'getAllModelPositions',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/rebalance/to-existing-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.rebalanceToExistingTargetsBody,
    response: {
      200: 'RebalanceSubscriptionResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Existing Targets',
      description:
        'Rebalance the specified model back to its currently saved target allocations. The response returns a subscription key that is used to poll for the resulting allocation preview via the standard subscription workflow.\n',
      operationId: 'rebalanceToExistingTargets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/rebalance/to-new-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.rebalanceToNewTargetsBody,
    response: {
      200: 'RebalanceSubscriptionResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To New Targets',
      description:
        'Rebalance the specified model to a brand-new set of target position and cash allocations supplied on the request. The full replacement target set is submitted; the response returns a subscription key for polling the resulting allocation preview.\n',
      operationId: 'rebalanceToNewTargets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/rebalance/to-specific-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.rebalanceToSpecificTargetsBody,
    response: {
      200: 'RebalanceAllocationPreview',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Specific Targets',
      description:
        'Rebalance the specified model by overriding only the supplied position targets, leaving all other model targets unchanged. Unlike `to-new-targets`, this endpoint returns the fully computed allocation preview inline (allocations, allocation totals, transfer plan, and warnings/errors) rather than a subscription key.\n',
      operationId: 'rebalanceToSpecificTargets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/save', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setModelTargetPositionsBody,
    response: {
      200: V1Model.setModelTargetPositionsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Allocations',
      description: "Create or Modify a model's target positions.",
      operationId: 'setModelTargetPositions',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/submit-transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.submitModelOrdersBody,
    response: {
      200: V1Model.submitModelOrdersResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit Transfers',
      description:
        "Submit all pending orders to the models. This is similar to the Model page's Submit All Orders selection.",
      operationId: 'submitModelOrders',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/summary', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getModelSummarySingleBody,
    response: {
      200: 'ModelSummaryResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Summary',
      description: 'Request a summary for a single model.',
      operationId: 'getModelSummarySingle',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fa/model/tws-invest-divest', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.twsInvestDivestBody,
    response: {
      200: 'TwsInvestDivestResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'TWS Invest / Divest',
      description:
        'Submit TWS-style invest or divest instructions across **one or more destination models** for a set of accounts. Positive `amtToInvest` values invest cash into the target model; negative values divest. The response returns the resulting allocation plan and cash transfers between the source cash pool and each destination model.\n\nThe set of accounts to invest can be specified in one of three **mutually exclusive** ways:\n * `account` - a single U-account identifier\n   (e.g. `"account": "DU12349"`).\n * `accountList` - an explicit list of U-account identifiers\n   (e.g. `"accountList": ["DU12349", "DU12350", "DU12351"]`).\n * `group` - the name of an FA pre-trade allocation group\n   (e.g. `"group": "Group1"`), or `"All"` to include every account under the\n   advisor. When `accountList` or `group` is used, each `amtToInvest` value is\n   **divided equally** across the resolved accounts.\n\n\nFeature comparison vs. `/fa/model/invest-divest`:\n * `tws-invest-divest` supports models denominated in **multiple currencies**;\n   `invest-divest` supports only single-currency models.\n * `tws-invest-divest` accepts **multiple destination models** per request\n   (via `modelList`); `invest-divest` targets a single model per request.\n * `invest-divest` allows a **different investment amount per account**\n   because each account is listed individually with its own `amtToInvest`.\n   FA pre-trade allocation groups are not supported by `invest-divest`.\n * When `tws-invest-divest` uses `group` or `accountList`, the single\n   `amtToInvest` is split **equally** across all resolved accounts.\n',
      operationId: 'twsInvestDivest',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fyi/deliveryoptions/device', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FyiEnableDeviceOption',
    response: {
      200: 'FyiVT',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Delivery To A Device',
      description: 'Choose whether a particular device is enabled or disabled.',
      operationId: 'modifyFyiDelivery',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/fyi/settings/:typecode', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.modifyFyiNotificationParams,
    body: V1Model.modifyFyiNotificationBody,
    response: { 200: 'FyiVT', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Modify FYI Notifications',
      description: 'Enable or disable group of notifications by the specific typecode.',
      operationId: 'modifyFyiNotification',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setActiveAccountBody,
    response: {
      200: 'SetAccountResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Switch Selected Account',
      description:
        'Switch the active account for how you request data. Only available for financial advisors and multi-account structures.\n',
      operationId: 'setActiveAccount',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/allocation/group', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AllocationGroups',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'List All Allocation Groups',
      description:
        "Retrieves a list of all of the advisor's allocation groups. This describes the name of the allocation group, number of subaccounts within the group, and the method in use for the group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n",
      operationId: 'getAllocationGroups',
      security: [{ ssoBearer: [] }],
    },
  })
  .put('/v1/api/iserver/account/allocation/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.modifyAllocationGroupBody,
    response: {
      200: V1Model.modifyAllocationGroupResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Modify Allocation Group',
      description: 'Modify an existing allocation group.',
      operationId: 'modifyAllocationGroup',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/allocation/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createAllocationGroupBody,
    response: {
      200: V1Model.createAllocationGroupResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Add Allocation Group',
      description:
        'Add a new allocation group. This group can be used to trade in place of the {accountId} for the /v1/api/iserver/account/{accountId}/orders endpoint.',
      operationId: 'createAllocationGroup',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/allocation/group/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.deleteAllocationGroupBody,
    response: {
      200: V1Model.deleteAllocationGroupResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Delete An Allocation Group',
      description:
        'Deletes a previously created allocation group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'deleteAllocationGroup',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/allocation/group/single', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getSingleAllocationGroupBody,
    response: {
      200: 'AllocationGroup',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Single Allocation Group',
      description:
        'Retrieves the configuration of a single account group.  This describes the name of the allocation group, the specific accounts contained in the group, and the allocation method in use along with any relevant quantities. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getSingleAllocationGroup',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/allocation/presets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Presets', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Allocation Presets',
      description:
        'Retrieve the preset behavior for allocation groups for specific events. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getAllocationPresets',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/allocation/presets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Presets',
    response: {
      200: V1Model.setAllocationPresetResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'Set Allocation Preset',
      description: 'Set the preset behavior for new allocation groups for specific events.',
      operationId: 'setAllocationPreset',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/alert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createAlertParams,
    body: 'AlertCreationRequest',
    response: {
      200: 'AlertCreationResponse',
      400: t.Void(),
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'Create Or Modify Alert',
      description: 'Endpoint used to create a new alert, or modify an existing alert.',
      operationId: 'createAlert',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/alert/activate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateAlertParams,
    body: 'AlertActivationRequest',
    response: { 200: 'AlertActivationResponse', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse' },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'Activate Or Deactivate An Alert',
      description:
        'Activate or Deactivate existing alerts created for this account. This does not delete alerts, but disables notifications until reactivated.',
      operationId: 'activateAlert',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/order/:orderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.modifyOpenOrderParams,
    body: 'SingleOrderSubmissionRequest',
    response: {
      200: V1Model.modifyOpenOrderResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Modify Open Order',
      description: 'Modify an existing, unfilled order.',
      operationId: 'modifyOpenOrder',
      security: [{ ssoBearer: [] }],
    },
  })
  .delete('/v1/api/iserver/account/:accountId/order/:orderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelOpenOrderParams,
    query: V1Model.cancelOpenOrderQuery,
    response: {
      200: V1Model.cancelOpenOrderResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Cancel An Open Order',
      description: 'Cancel an existing, unfilled order.',
      operationId: 'cancelOpenOrder',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitNewOrderParams,
    body: 'OrdersSubmissionRequest',
    response: {
      200: V1Model.submitNewOrderResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Submit New Order',
      description: 'Submit a new order(s) ticket, bracket, or OCA group.',
      operationId: 'submitNewOrder',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/orders/whatif', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.previewMarginImpactParams,
    body: 'OrdersSubmissionRequest',
    response: {
      200: 'OrderPreview',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'New Order Preview',
      description:
        'Preview the projected effects of an order ticket or bracket of orders, including cost and changes to margin and account equity.',
      operationId: 'previewMarginImpact',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/account/:accountId/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitModelPortfolioOrderParams,
    body: V1Model.submitModelPortfolioOrderBody,
    response: {
      200: V1Model.submitModelPortfolioOrderResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit New Model Portfolio Order',
      description:
        'Create Model Portfolio invest or rebalancing order. Submits one or more order instructions against the Model Portfolio identified by `modelCode` in the URL path. Each order entry follows the standard IBKR order submission contract used by `/iserver/account/{accountId}/orders`, with `acctId` set to the target sub-account and orders routed under the model.\n\nThis endpoint returns either a list of successfully submitted order confirmations or a list of reply objects that require follow-up confirmation via `/iserver/reply/{replyId}` before the orders are transmitted.\n',
      operationId: 'submitModelPortfolioOrder',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/auth/ssodh/init', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrokerageSessionInitRequest',
    response: {
      200: 'BrokerageSessionStatus',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Session'],
      summary: 'Initialize Brokerage Session',
      description:
        'After retrieving the access token and subsequent Live Session Token, customers can initialize their brokerage session with the ssodh/init endpoint.',
      operationId: 'initializeSession',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/auth/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BrokerageSessionStatus', 401: 'ErrorResponse' },
    detail: {
      tags: ['Trading Session'],
      summary: 'Brokerage Session Status',
      description:
        'Current Authentication status to the Brokerage system. Market Data and Trading is not possible if not authenticated.',
      operationId: 'getBrokerageStatus',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/contract/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getContractRulesBody,
    response: {
      200: 'ContractRules',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Contract Rules',
      description: 'Returns trading related rules for a specific contract and side.',
      operationId: 'getContractRules',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/dynaccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setDynamicAccountBody,
    response: {
      200: 'SetAccountResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Set Active Dynamic Account',
      description: 'Set the active dynamic account.',
      operationId: 'setDynamicAccount',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/marketdata/unsubscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.closeMdStreamBody,
    response: {
      200: V1Model.closeMdStreamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Market Data'],
      summary: 'Close A Backend Data Stream',
      description:
        'Instruct IServer to close its backend stream for the instrument when real-time snapshots are no longer needed.',
      operationId: 'closeMdStream',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/notification', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.ackServerPromptBody,
    response: { 200: V1Model.ackServerPromptResponse200 },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Dismiss Server Prompt',
      description: 'Respond to a server prompt received via ntf websocket message.',
      operationId: 'ackServerPrompt',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/questions/suppress', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.suppressOrderRepliesBody,
    response: {
      200: V1Model.suppressOrderRepliesResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Suppress Order Reply Messages',
      description:
        'Suppress the specified order reply messages for the duration of the brokerage session.',
      operationId: 'suppressOrderReplies',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/questions/suppress/reset', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.resetOrderSuppressionResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Reset Order Reply Message Suppression',
      description:
        'Removes suppression of all order reply messages that were previously suppressed in the current brokerage session.',
      operationId: 'resetOrderSuppression',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/reply/:replyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.confirmOrderReplyParams,
    body: V1Model.confirmOrderReplyBody,
    response: {
      200: V1Model.confirmOrderReplyResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Confirm Order Reply Message',
      description: 'Confirm an order reply message and continue with submission of order ticket.',
      operationId: 'confirmOrderReply',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/scanner/run', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IserverScannerRunRequest',
    response: {
      200: 'IserverScannerRunResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Scanner'],
      summary: 'Run An IServer Market Scanner',
      description:
        'Searches for contracts according to the filters specified in /iserver/scanner/params endpoint.',
      operationId: 'getScannerResults',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/secdef/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getContractSymbolsQuery,
    response: {
      200: 'SecdefSearchResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      operationId: 'getContractSymbols',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/secdef/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getContractSymbolsFromBodyBody,
    response: {
      200: 'SecdefSearchResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      operationId: 'getContractSymbolsFromBody',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/watchlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSpecificWatchlistQuery,
    response: {
      200: 'SingleWatchlist',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Watchlists'],
      summary: 'Return A Single Saved Watchlist',
      description: "Retrieve details of a single watchlist stored in the username's settings.",
      operationId: 'getSpecificWatchlist',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/iserver/watchlist', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postNewWatchlistBody,
    response: {
      200: V1Model.postNewWatchlistResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Watchlists'],
      summary: 'Create A Watchlist',
      description: 'Create a named watchlist by submitting a set of conids.',
      operationId: 'postNewWatchlist',
      security: [{ ssoBearer: [] }],
    },
  })
  .delete('/v1/api/iserver/watchlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteWatchlistQuery,
    response: {
      200: 'WatchlistDeleteSuccess',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Watchlists'],
      summary: 'Delete A Saved Watchlist',
      description: "Delete a specified watchlist from the username's settings.",
      operationId: 'deleteWatchlist',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.logoutResponse200, 401: 'ErrorResponse' },
    detail: {
      tags: ['Trading Session'],
      summary: 'Terminate Web API Session',
      description:
        'Logs the user out of the gateway session. Any further activity requires re-authentication. Discard client-side cookies upon logout.\n',
      operationId: 'logout',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/oauth/access_token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.reqAccessTokenHeaders,
    response: { 200: V1Model.reqAccessTokenResponse200, 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate An Access Token',
      description:
        'Request an access token for the IB username that has granted authorization to the consumer.',
      operationId: 'reqAccessToken',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/oauth/live_session_token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.reqLiveSessionTokenHeaders,
    response: { 200: V1Model.reqLiveSessionTokenResponse200, 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate A Live Session Token',
      description: 'Generate a Live Session Token shared secret and gain access to Web API.',
      operationId: 'reqLiveSessionToken',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/oauth/request_token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.reqTempTokenHeaders,
    response: { 200: V1Model.reqTempTokenResponse200, 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading OAuth 1.0a'],
      summary: 'Obtain A Request Token',
      description:
        'Request a temporary token as a third party to begin the OAuth 1.0a authorization workflow.',
      operationId: 'reqTempToken',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/pa/allocation', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createAllocationBody,
    response: {
      200: 'AllocationResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio Analyst'],
      summary: 'Portfolio Allocation',
      description:
        'Returns consolidated portfolio allocation by Financial Instrument, Asset Class, Sector, Region, or Country for a given set of accounts. Result is aggregated for the included accounts. Current day data is supported only if all included accounts have the same base currency as specified in the currency parameter.\n',
      operationId: 'createAllocation',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/pa/allperiods', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPerformanceAllPeriodsQuery,
    body: V1Model.getPerformanceAllPeriodsBody,
    response: {
      200: 'DetailedContractInformation',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance (All Time Periods)',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      operationId: 'getPerformanceAllPeriods',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/pa/performance', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getSinglePerformancePeriodBody,
    response: {
      200: 'PerformanceResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      operationId: 'getSinglePerformancePeriod',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/pa/transactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getTransactionsBody,
    response: {
      200: 'TransactionsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio Analyst'],
      summary: 'Transaction History',
      description:
        'Transaction history for a given number of conids and accounts. Types of transactions include dividend payments, buy and sell transactions, transfers.',
      operationId: 'getTransactions',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/portfolio/:accountId/positions/invalidate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invalidatePositionCacheParams,
    response: {
      200: V1Model.invalidatePositionCacheResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Refresh Position Cache',
      description:
        'Instructs IB to discard cached portfolio positions for a given account, so that the next request for positions delivers freshly obtained data.',
      operationId: 'invalidatePositionCache',
      security: [{ ssoBearer: [] }],
    },
  })
  .post('/v1/api/tickle', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TickleResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['Trading Session'],
      summary: 'Brokerage Keep-Alive Ping',
      description:
        'If the gateway has not received any requests for several minutes an open session will automatically timeout. The tickle endpoint pings the server to prevent the session from ending. It is expected to call this endpoint approximately every 60 seconds to maintain the connection to the brokerage session.',
      operationId: 'getSessionToken',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/acesws/:accountId/signatures-and-owners', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountOwnersParams,
    response: { 200: 'SignatureAndOwners', 400: t.Void(), 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'List Account Signatures And Owners',
      description:
        'Receive a list of all applicant names on the account and for which account and entity is represented.',
      operationId: 'getAccountOwners',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/contract/trading-schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTradingScheduleQuery,
    response: {
      200: 'ScheduleResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule (NEW)',
      description:
        'Returns the trading schedule for the 6 total days surrounding the current trading day. Non-Trading days, such as holidays, will not be returned.',
      operationId: 'getTradingSchedule',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/forecast/category/tree', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'CategoryTreeResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Categories',
      description: 'Returns the category names, parent ids, and markets for Event Contracts.',
      operationId: 'getForecastCategories',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/forecast/contract/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getForecastContractQuery,
    response: {
      200: 'ForecastDetailsResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Details',
      description: 'Provides instrument details for the specific forecast contract.',
      operationId: 'getForecastContract',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/forecast/contract/market', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getForecastMarketsQuery,
    response: {
      200: 'ForecastMarketResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Event Contracts'],
      summary: 'Provides All Contracts For Given Underlying Market.',
      description:
        'Returns all high level contract details affiliated with the underlying market conid provided.',
      operationId: 'getForecastMarkets',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/forecast/contract/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getForecastRulesQuery,
    response: {
      200: 'ForecastRulesResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Rules',
      description: 'Provides trading rules for specific event contracts.',
      operationId: 'getForecastRules',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/forecast/contract/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getForecastScheduleQuery,
    response: {
      200: 'ForecastSchedulesResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Schedules',
      description: 'Provides forecast trading schedules.',
      operationId: 'getForecastSchedule',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/fyi/deliveryoptions', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'DeliveryOptions',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Delivery Options',
      description: 'Options for sending fyis to email and other devices.',
      operationId: 'getFyiDelivery',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/fyi/disclaimer/:typecode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFyiDisclaimerssParams,
    response: {
      200: 'DisclaimerInfo',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Disclaimers By FYI Type',
      description: 'Receive additional disclaimers based on the specified typecode.',
      operationId: 'getFyiDisclaimerss',
      security: [{ ssoBearer: [] }],
    },
  })
  .put('/v1/api/fyi/disclaimer/:typecode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.readFyiDisclaimerParams,
    response: {
      200: 'FyiVT',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark FYI Disclaimer Read',
      description: 'Mark a specific disclaimer message as read.',
      operationId: 'readFyiDisclaimer',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/fyi/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllFyisQuery,
    response: {
      200: 'Notifications',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'List All Notifications',
      description: 'Get a list of available notifications.',
      operationId: 'getAllFyis',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/fyi/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FyiSettings', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Notification Settings',
      description: 'Return the current choices of subscriptions for notifications.',
      operationId: 'getFyiSettings',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/fyi/unreadnumber', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getUnreadFyisResponse200,
      401: 'ErrorResponse',
      423: V1Model.getUnreadFyisResponse423,
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Number Of Unread Notifications',
      description: 'Returns the total number of unread notifications',
      operationId: 'getUnreadFyis',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/alert/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAlertDetailsParams,
    query: V1Model.getAlertDetailsQuery,
    response: {
      200: 'AlertDetails',
      400: t.Void(),
      401: 'ErrorResponse',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'Details Of A Specific Alert',
      description: 'Request details of a specific alert by providing the assigned alertId Id.',
      operationId: 'getAlertDetails',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/allocation/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SubAccounts', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading FA Allocation Management'],
      summary: 'List Allocatable Subaccounts',
      description:
        'Retrieves a list of all sub-accounts and returns their net liquidity and available equity for advisors to make decisions on what accounts should be allocated and how. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getAllocatableSubaccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/allocation/models', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getAllocationModelsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FA Model Portfolios'],
      summary: 'List Allocation Models',
      description:
        "Retrieve the list of allocation model portfolios available under the authenticated Financial Advisor account. Each response entry is keyed by the model name and its value is a delimited string containing the master account identifier, model name, and internal model designator/flag tokens separated by the `\\x1d` (ASCII group separator) character.\n\n**IMPORTANT:** Ensure this endpoint is queried **first**, prior to accessing any other Model Portfolio resources in the Web API. The model list returned here primes the session's model context and is required before subsequent Model Portfolio endpoints (model summary, positions, invest/divest, rebalance, order submission, etc.) will return correct results.\n",
      operationId: 'getAllocationModels',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/mta', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AlertDetails' },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'Details Of A Mobile Trading Alert',
      description:
        "Retrieve information about your MTA alert. Each login user only has one mobile trading assistant (MTA) alert with it's own unique tool id that cannot be changed. MTA alerts can not be created or deleted, only modified. When modified a new order Id is generated.\n",
      operationId: 'getMtaDetails',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/order/status/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrderStatusParams,
    response: {
      200: V1Model.getOrderStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Status Of A Single Order',
      description:
        'Retrieve the status of a single order. Only displays orders from the current brokerage session. If orders executed on a previous day or session, queries will 503 error.\n',
      operationId: 'getOrderStatus',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getOpenOrdersQuery,
    response: {
      200: 'LiveOrdersResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'List Open Orders',
      description:
        'Returns open orders and filled or cancelled orders submitted during the current brokerage session.',
      operationId: 'getOpenOrders',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/pnl/partitioned', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PnlPartitionedResponse', 400: t.Void(), 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Account Profit And Loss',
      description:
        'Returns updated profit and loss values for the selected account. Initial request will return an empty array in the upnl object.\n',
      operationId: 'getPnl',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/search/:searchPattern', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDynamicAccountsParams,
    response: { 200: 'DynAccountSearchResponse', 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Search Dynamic Accounts',
      description:
        'Returns a list of accounts matching a query pattern set in the request. Broker accounts configured with the DYNACCT property will not receive account information at login. Instead, they must dynamically query then set their account number. Customers without the DYNACCT property will receive a 503 error.\n',
      operationId: 'getDynamicAccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/trades', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTradeHistoryQuery,
    response: {
      200: 'TradesResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Orders'],
      summary: 'Trade History',
      description: 'Retrieve a list of trades, up to a maximum of 7 days prior.',
      operationId: 'getTradeHistory',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllAlertsParams,
    response: { 200: 'Alerts', 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'List All Alerts',
      description: 'Retrieve a list of all alerts attached to the provided account.',
      operationId: 'getAllAlerts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountSummaryParams,
    response: { 200: 'AccountSummaryResponse', 400: t.Void(), 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Values',
      description: 'Provides a general overview of the account details such as balance values.',
      operationId: 'getAccountSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/summary/available_funds', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFundSummaryParams,
    response: { 200: 'AvailableFundsResponse', 400: t.Void(), 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Summary Of Available Funds',
      description:
        'Provides a summary specific for avilable funds giving more depth than the standard /summary endpoint.',
      operationId: 'getFundSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/summary/balances', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBalanceSummaryParams,
    response: {
      200: 'SummaryOfAccountBalancesResponse',
      400: t.Void(),
      401: 'ErrorResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Balances',
      description:
        "Returns a summary of an account's equity and cash balances, in total and by account segment.",
      operationId: 'getBalanceSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/summary/margins', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMarginSummaryParams,
    response: {
      200: 'SummaryOfAccountMarginResponse',
      400: t.Void(),
      401: 'ErrorResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Margin Usage',
      description: "Returns a summary of an account's margin, in total and by account segment.",
      operationId: 'getMarginSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/account/:accountId/summary/market_value', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountMarketSummaryParams,
    response: {
      200: 'SummaryMarketValueResponse',
      400: t.Void(),
      401: 'ErrorResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Market Value',
      description: "Returns a summary of an account's market value, by currency and asset class.",
      operationId: 'getAccountMarketSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAccountsResponse', 401: 'ErrorResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Accounts'],
      summary: 'List All Tradable Accounts',
      description:
        'Returns a list of accounts the user has trading access to, their respective aliases and the currently selected account. Note this endpoint must be called before modifying an order or querying open orders.',
      operationId: 'getBrokerageAccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/contract/:conid/algos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAlgosByInstrumentParams,
    query: V1Model.getAlgosByInstrumentQuery,
    response: {
      200: 'AlgosResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Algos For An Instrument',
      description:
        'Returns supported IB Algos for an instrument. A pre-flight request must be submitted before retrieving information.',
      operationId: 'getAlgosByInstrument',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/contract/:conid/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInstrumentInfoParams,
    response: {
      200: 'ContractInfo',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'General Instrument Information',
      description: 'Requests full contract details for the given conid.',
      operationId: 'getInstrumentInfo',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/contract/:conid/info-and-rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInfoAndRulesParams,
    response: {
      200: V1Model.getInfoAndRulesResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Instrument Info And Market Rules',
      description:
        'Requests full contract details and trading rules for the given conid. A follow-up request will provide additional trading rules.\n',
      operationId: 'getInfoAndRules',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/currency/pairs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCurrencyPairsQuery,
    response: {
      200: 'CurrencyPairs',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Available Currency Pairs',
      description: 'Obtains available currency pairs corresponding to the given target currency.',
      operationId: 'getCurrencyPairs',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/exchangerate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getExchangeRatesQuery,
    response: {
      200: V1Model.getExchangeRatesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Currency Exchange Rate',
      description: 'Obtains the exchange rates of the currency pair.',
      operationId: 'getExchangeRates',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/marketdata/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getMdHistoryQuery,
    response: {
      200: V1Model.getMdHistoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Market Data'],
      summary: 'Historical OHLC Bar Data',
      description: 'Request historical data for an instrument in the form of OHLC bars.',
      operationId: 'getMdHistory',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/marketdata/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getMdSnapshotQuery,
    response: {
      200: 'IserverSnapshot',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Market Data'],
      summary: 'Live Market Data Snapshot',
      description:
        'Get Market Data for the given conid(s). A pre-flight request must be made prior to ever receiving data. For some fields, it may take more than a few moments to receive information. See response fields for a list of available fields that can be request via fields argument. The endpoint /iserver/accounts must be called prior to /iserver/marketdata/snapshot. For derivative contracts the endpoint /iserver/secdef/search must be called first.\n',
      operationId: 'getMdSnapshot',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/marketdata/unsubscribeall', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.closeAllMdStreamsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Market Data'],
      summary: 'Close All Backend Data Streams',
      description:
        'Instruct IServer to close all of its open backend data streams for all instruments.',
      operationId: 'closeAllMdStreams',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/scanner/params', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'IserverScannerParams',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Scanner'],
      summary: 'Get Valid IServer Scanner Parameters',
      description:
        'Returns an xml file containing all available parameters to be sent for the Iserver scanner request.',
      operationId: 'getScannerParameters',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/secdef/bond-filters', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBondFiltersQuery,
    response: {
      200: 'BondFiltersResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Bond Filter Information',
      description:
        'Request a list of filters relating to a given Bond issuerID. The issuerId is retrieved from /iserver/secdef/search and can be used in /iserver/secdef/info?issuerId={issuerId} for retrieving conIds.',
      operationId: 'getBondFilters',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/secdef/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getContractInfoQuery,
    response: {
      200: 'SecDefInfoResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Instrument Attributes Detail',
      description: 'Returns the attributes of the instrument.',
      operationId: 'getContractInfo',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/secdef/strikes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getContractStrikesQuery,
    response: {
      200: V1Model.getContractStrikesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Strikes For An Underlier',
      description:
        'Returns lists of valid strikes for options contracts on a given underlier, for all currently trading expirations. The /iserver/secdef/search endpoint must be called prior for the underlying. Otherwise empty arrays will return for "puts" and "calls".\n',
      operationId: 'getContractStrikes',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/iserver/watchlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllWatchlistsQuery,
    response: {
      200: 'WatchlistsResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Watchlists'],
      summary: 'Return All Saved Watchlists',
      description:
        'Returns all saved watchlists stored on IB backend for the username in use in the current Web API session.',
      operationId: 'getAllWatchlists',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getAllAccountsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'List All Accounts',
      description: 'return accounts',
      operationId: 'getAllAccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/positions/:conid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllAccountsForConidParams,
    response: {
      200: V1Model.getAllAccountsForConidResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'All Account Positions In An Instrument',
      description: 'Get positions in accounts for a given instrument (no secDef await control)',
      operationId: 'getAllAccountsForConid',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/subaccounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getAllSubaccountsResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'List All Subaccounts',
      description: 'Retrieve attributes of the subaccounts in the account structure.',
      operationId: 'getAllSubaccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/subaccounts2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getManySubaccountsParams,
    query: V1Model.getManySubaccountsQuery,
    response: {
      200: 'Subaccounts2Response',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Portfolio Subaccounts (Large Account Structures)',
      description:
        'Used in tiered account structures (such as Financial Advisor and IBroker Accounts) to return a list of sub-accounts, paginated up to 1000 accounts per page, for which the user can view position and account-related information.  This endpoint must be called prior to calling other /portfolio endpoints for those sub-accounts. If you have less than 100 sub-accounts use /portfolio/subaccounts.  To query a list of accounts the user can trade, see /iserver/accounts.\n',
      operationId: 'getManySubaccounts',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/allocation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAssetAllocationParams,
    query: V1Model.getAssetAllocationQuery,
    response: {
      200: 'PortfolioAllocations',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Allocations',
      description: "Get an account's allocations by asset class, sector group, and sector.",
      operationId: 'getAssetAllocation',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/combo/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getComboPositionsQuery,
    response: {
      200: 'ComboPositionResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Combination Positions',
      description:
        'Provides all positions held in the account acquired as a combination, including values such as ratios, size, and market value.',
      operationId: 'getComboPositions',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/ledger', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPortfolioLedgerParams,
    query: V1Model.getPortfolioLedgerQuery,
    response: { 200: 'Ledger', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Ledger',
      description: "Get the given account's ledger data detailing its balances by currency.",
      operationId: 'getPortfolioLedger',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPortfolioMetadataParams,
    response: {
      200: 'AccountAttributes',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Attributes',
      description: "Get a single account's attributes and capabilities.",
      operationId: 'getPortfolioMetadata',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/position/:conid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPositionByConidParams,
    query: V1Model.getPositionByConidQuery,
    response: {
      200: 'IndividualPositionArray',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Position In An Instrument',
      description: 'Get position for a given instrument in a single account.',
      operationId: 'getPositionByConid',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/positions/:pageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPaginatedPositionsParams,
    query: V1Model.getPaginatedPositionsQuery,
    response: {
      200: V1Model.getPaginatedPositionsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Positions',
      description: 'Get all positions in an account.',
      operationId: 'getPaginatedPositions',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio/:accountId/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPortfolioSummaryParams,
    query: V1Model.getPortfolioSummaryQuery,
    response: {
      200: 'PortfolioSummary',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Portfolio Summary',
      description: 'Returns detailed summary of account values, by segment where appropriate.',
      operationId: 'getPortfolioSummary',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/portfolio2/:accountId/positions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUncachedPositionsParams,
    query: V1Model.getUncachedPositionsQuery,
    response: {
      200: 'Portfolio2Positions',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Portfolio'],
      summary: 'Account Positions (NEW)',
      description:
        'Returns a list of positions for the given account. /v1/api/portfolio/accounts or /portfolio/subaccounts must be called prior to this endpoint. This endpoint provides near-real time updates and removes caching otherwise found in the /portfolio/{accountId}/positions/{pageId} endpoint.\n',
      operationId: 'getUncachedPositions',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/sso/validate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SsoValidateResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['Trading Session'],
      summary: 'Validate SSO Web API Session',
      description: 'Validates the current session for the SSO user.',
      operationId: 'getSessionValidation',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/trsrv/all-conids', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConidsByExchangeQuery,
    response: {
      200: V1Model.getConidsByExchangeResponse200,
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'List All Stock Conids By Exchange',
      description:
        'Send out a request to retrieve all contracts made available on a requested exchange. This returns all contracts that are tradable on the exchange, even those that are not using the exchange as their primary listing.',
      operationId: 'getConidsByExchange',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/trsrv/futures', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFutureBySymbolQuery,
    response: { 200: 'Features', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Futures By Symbol',
      description: 'Returns a list of non-expired future contracts for given symbol(s)',
      operationId: 'getFutureBySymbol',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/trsrv/secdef', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getInstrumentDefinitionQuery,
    response: {
      200: 'TrsrvSecDefResponse',
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Instrument Definition Detail',
      description: 'Returns a list of security definitions for the given conids.',
      operationId: 'getInstrumentDefinition',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/trsrv/secdef/schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTradingScheduleQuery,
    response: {
      200: 'TradingSchedule',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule By Symbol',
      description: 'Returns the trading schedule up to a month for the requested contract.',
      operationId: 'getTradingSchedule',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/trsrv/stocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getStockBySymbolQuery,
    response: {
      200: 'Stocks',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading Contracts'],
      summary: 'Search Stocks By Symbol',
      description: 'Returns an object contains all stock contracts for given symbol(s)',
      operationId: 'getStockBySymbol',
      security: [{ ssoBearer: [] }],
    },
  })
  .get('/v1/api/ws', ({ query, headers, cookie }) => { throw new Error('Not implemented') }, {
    query: V1Model.openWebsocketQuery,
    headers: V1Model.openWebsocketHeaders,
    cookie: V1Model.openWebsocketCookie,
    response: { 101: t.Void() },
    detail: {
      tags: ['Trading Websocket'],
      summary: 'Open Websocket',
      description: 'Open websocket.',
      operationId: 'openWebsocket',
      security: [{ ssoBearer: [] }],
    },
  })
  .put('/v1/api/fyi/deliveryoptions/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.modifyFyiEmailsQuery,
    response: { 200: 'FyiVT', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse', 503: t.Void() },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Email Delivery',
      description: "Enable or disable your account's primary email to receive notifications.",
      operationId: 'modifyFyiEmails',
      security: [{ ssoBearer: [] }],
    },
  })
  .put('/v1/api/fyi/notifications/:notificationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.readFyiNotificationParams,
    response: {
      200: 'NotificationReadAcknowledge',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorOnlyResponse',
      503: t.Void(),
    },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark Notification Read',
      description: 'Mark a particular notification message as read or unread.',
      operationId: 'readFyiNotification',
      security: [{ ssoBearer: [] }],
    },
  })
  .delete('/v1/api/fyi/deliveryoptions/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFyiDeviceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Trading FYIs and Notifications'],
      summary: 'Delete A Device',
      description: 'Delete a specific device from our saved list of notification devices.',
      operationId: 'deleteFyiDevice',
      security: [{ ssoBearer: [] }],
    },
  })
  .delete('/v1/api/iserver/account/:accountId/alert/:alertId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAlertParams,
    body: V1Model.deleteAlertBody,
    response: { 200: 'AlertDeletionResponse', 401: 'ErrorResponse', 500: 'ErrorOnlyResponse' },
    detail: {
      tags: ['Trading Alerts'],
      summary: 'Delete An Alert',
      description:
        'Permanently delete an existing alert. Deleting an MTA alert will reset it to the default state.',
      operationId: 'deleteAlert',
      security: [{ ssoBearer: [] }],
    },
  })
