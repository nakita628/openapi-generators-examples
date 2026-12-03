import { Hono } from 'hono'
import {
  getSapiV1MarginBorrowRepayHandler,
  postSapiV1MarginBorrowRepayHandler,
  getSapiV1MarginTransferHandler,
  getSapiV1MarginAllAssetsHandler,
  getSapiV1MarginAllPairsHandler,
  getSapiV1MarginPriceIndexHandler,
  getSapiV1MarginOrderHandler,
  postSapiV1MarginOrderHandler,
  deleteSapiV1MarginOrderHandler,
  getSapiV1MarginInterestHistoryHandler,
  getSapiV1MarginForceLiquidationRecHandler,
  getSapiV1MarginAccountHandler,
  getSapiV1MarginOpenOrdersHandler,
  deleteSapiV1MarginOpenOrdersHandler,
  getSapiV1MarginAllOrdersHandler,
  postSapiV1MarginOrderOcoHandler,
  getSapiV1MarginOrderListHandler,
  deleteSapiV1MarginOrderListHandler,
  getSapiV1MarginAllOrderListHandler,
  getSapiV1MarginOpenOrderListHandler,
  getSapiV1MarginMyTradesHandler,
  getSapiV1MarginMaxBorrowableHandler,
  getSapiV1MarginMaxTransferableHandler,
  getSapiV1MarginTradeCoeffHandler,
  getSapiV1MarginIsolatedAccountHandler,
  postSapiV1MarginIsolatedAccountHandler,
  deleteSapiV1MarginIsolatedAccountHandler,
  getSapiV1MarginIsolatedAccountLimitHandler,
  getSapiV1MarginIsolatedAllPairsHandler,
  getSapiV1BnbBurnHandler,
  postSapiV1BnbBurnHandler,
  getSapiV1MarginInterestRateHistoryHandler,
  getSapiV1MarginCrossMarginDataHandler,
  getSapiV1MarginIsolatedMarginDataHandler,
  getSapiV1MarginIsolatedMarginTierHandler,
  getSapiV1MarginRateLimitOrderHandler,
  getSapiV1MarginCrossMarginCollateralRatioHandler,
  getSapiV1MarginExchangeSmallLiabilityHandler,
  getSapiV1MarginExchangeSmallLiabilityHistoryHandler,
  getSapiV1MarginNextHourlyInterestRateHandler,
  getSapiV1MarginCapitalFlowHandler,
  getSapiV1MarginDelistScheduleHandler,
  getSapiV1MarginAvailableInventoryHandler,
  postSapiV1MarginManualLiquidationHandler,
  postSapiV1MarginOrderOtoHandler,
  postSapiV1MarginOrderOtocoHandler,
  postSapiV1MarginMaxLeverageHandler,
  getSapiV1MarginLeverageBracketHandler,
  getSapiV1SystemStatusHandler,
  getSapiV1CapitalConfigGetallHandler,
  getSapiV1AccountSnapshotHandler,
  postSapiV1AccountDisableFastWithdrawSwitchHandler,
  postSapiV1AccountEnableFastWithdrawSwitchHandler,
  postSapiV1CapitalWithdrawApplyHandler,
  getSapiV1CapitalDepositHisrecHandler,
  getSapiV1CapitalWithdrawHistoryHandler,
  getSapiV1CapitalDepositAddressHandler,
  getSapiV1AccountStatusHandler,
  getSapiV1AccountApiTradingStatusHandler,
  getSapiV1AssetDribbletHandler,
  postSapiV1AssetDustBtcHandler,
  postSapiV1AssetDustHandler,
  getSapiV1AssetAssetDividendHandler,
  getSapiV1AssetAssetDetailHandler,
  getSapiV1AssetTradeFeeHandler,
  getSapiV1AssetTransferHandler,
  postSapiV1AssetTransferHandler,
  postSapiV1AssetGetFundingAssetHandler,
  postSapiV3AssetGetUserAssetHandler,
  postSapiV1AssetConvertTransferHandler,
  getSapiV1AssetConvertTransferQueryByPageHandler,
  getSapiV1AssetLedgerTransferCloudMiningQueryByPageHandler,
  getSapiV1AccountApiRestrictionsHandler,
  getSapiV1CapitalContractConvertibleCoinsHandler,
  postSapiV1CapitalContractConvertibleCoinsHandler,
  postSapiV1SubAccountVirtualSubAccountHandler,
  getSapiV1SubAccountListHandler,
  getSapiV1SubAccountSubTransferHistoryHandler,
  getSapiV1SubAccountFuturesInternalTransferHandler,
  postSapiV1SubAccountFuturesInternalTransferHandler,
  getSapiV3SubAccountAssetsHandler,
  getSapiV1SubAccountSpotSummaryHandler,
  getSapiV1CapitalDepositSubAddressHandler,
  getSapiV1CapitalDepositSubHisrecHandler,
  postSapiV1CapitalDepositCreditApplyHandler,
  getSapiV1AssetWalletBalanceHandler,
  getSapiV1AssetCustodyTransferHistoryHandler,
  getSapiV1CapitalDepositAddressListHandler,
  getSapiV1SpotDelistScheduleHandler,
  getSapiV1CapitalWithdrawAddressListHandler,
  getSapiV1AccountInfoHandler,
  getSapiV1SubAccountStatusHandler,
  postSapiV1SubAccountMarginEnableHandler,
  getSapiV1SubAccountMarginAccountHandler,
  getSapiV1SubAccountMarginAccountSummaryHandler,
  postSapiV1SubAccountFuturesEnableHandler,
  getSapiV1SubAccountFuturesAccountHandler,
  getSapiV1SubAccountFuturesAccountSummaryHandler,
  getSapiV1SubAccountFuturesPositionRiskHandler,
  postSapiV1SubAccountFuturesTransferHandler,
  postSapiV1SubAccountMarginTransferHandler,
  postSapiV1SubAccountTransferSubToSubHandler,
  postSapiV1SubAccountTransferSubToMasterHandler,
  getSapiV1SubAccountTransferSubUserHistoryHandler,
  getSapiV1SubAccountUniversalTransferHandler,
  postSapiV1SubAccountUniversalTransferHandler,
  getSapiV2SubAccountFuturesAccountHandler,
  getSapiV2SubAccountFuturesAccountSummaryHandler,
  getSapiV2SubAccountFuturesPositionRiskHandler,
  postSapiV1SubAccountBlvtEnableHandler,
  postSapiV1ManagedSubaccountDepositHandler,
  getSapiV1ManagedSubaccountAssetHandler,
  postSapiV1ManagedSubaccountWithdrawHandler,
  getSapiV1ManagedSubaccountAccountSnapshotHandler,
  getSapiV1ManagedSubaccountQueryTransLogForInvestorHandler,
  getSapiV1ManagedSubaccountQueryTransLogForTradeParentHandler,
  getSapiV1ManagedSubaccountFetchFutureAssetHandler,
  getSapiV1ManagedSubaccountMarginAssetHandler,
  getSapiV1ManagedSubaccountInfoHandler,
  getSapiV1ManagedSubaccountDepositAddressHandler,
  getSapiV1ManagedSubaccountQueryTransLogHandler,
  getSapiV1SubAccountSubAccountApiIpRestrictionHandler,
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListHandler,
  getSapiV1SubAccountTransactionStatisticsHandler,
  postSapiV1SubAccountEoptionsEnableHandler,
  postSapiV2SubAccountSubAccountApiIpRestrictionHandler,
  getSapiV4SubAccountAssetsHandler,
  putSapiV1UserDataStreamHandler,
  postSapiV1UserDataStreamHandler,
  deleteSapiV1UserDataStreamHandler,
  putSapiV1UserDataStreamIsolatedHandler,
  postSapiV1UserDataStreamIsolatedHandler,
  deleteSapiV1UserDataStreamIsolatedHandler,
  getSapiV1FiatOrdersHandler,
  getSapiV1FiatPaymentsHandler,
  getSapiV1LendingProjectListHandler,
  postSapiV1LendingCustomizedFixedPurchaseHandler,
  getSapiV1LendingProjectPositionListHandler,
  postSapiV1LendingPositionChangedHandler,
  getSapiV1MiningPubAlgoListHandler,
  getSapiV1MiningPubCoinListHandler,
  getSapiV1MiningWorkerDetailHandler,
  getSapiV1MiningWorkerListHandler,
  getSapiV1MiningPaymentListHandler,
  getSapiV1MiningPaymentOtherHandler,
  getSapiV1MiningHashTransferConfigDetailsListHandler,
  getSapiV1MiningHashTransferProfitDetailsHandler,
  postSapiV1MiningHashTransferConfigHandler,
  postSapiV1MiningHashTransferConfigCancelHandler,
  getSapiV1MiningStatisticsUserStatusHandler,
  getSapiV1MiningStatisticsUserListHandler,
  getSapiV1MiningPaymentUidHandler,
  getSapiV1FuturesTransferHandler,
  postSapiV1FuturesTransferHandler,
  getSapiV1FuturesHistDataLinkHandler,
  postSapiV1AlgoFuturesNewOrderVpHandler,
  postSapiV1AlgoFuturesNewOrderTwapHandler,
  deleteSapiV1AlgoFuturesOrderHandler,
  getSapiV1AlgoFuturesOpenOrdersHandler,
  getSapiV1AlgoFuturesHistoricalOrdersHandler,
  getSapiV1AlgoFuturesSubOrdersHandler,
  postSapiV1AlgoSpotNewOrderTwapHandler,
  deleteSapiV1AlgoSpotOrderHandler,
  getSapiV1AlgoSpotOpenOrdersHandler,
  getSapiV1AlgoSpotHistoricalOrdersHandler,
  getSapiV1AlgoSpotSubOrdersHandler,
  getSapiV1PortfolioAccountHandler,
  getSapiV1PortfolioCollateralRateHandler,
  getSapiV2PortfolioCollateralRateHandler,
  getSapiV1PortfolioPmLoanHandler,
  postSapiV1PortfolioRepayHandler,
  getSapiV1PortfolioInterestHistoryHandler,
  getSapiV1PortfolioAssetIndexPriceHandler,
  postSapiV1PortfolioAutoCollectionHandler,
  postSapiV1PortfolioBnbTransferHandler,
  getSapiV1PortfolioRepayFuturesSwitchHandler,
  postSapiV1PortfolioRepayFuturesSwitchHandler,
  postSapiV1PortfolioRepayFuturesNegativeBalanceHandler,
  getSapiV1PortfolioMarginAssetLeverageHandler,
  postSapiV1PortfolioAssetCollectionHandler,
  getSapiV1BlvtTokenInfoHandler,
  postSapiV1BlvtSubscribeHandler,
  getSapiV1BlvtSubscribeRecordHandler,
  postSapiV1BlvtRedeemHandler,
  getSapiV1BlvtRedeemRecordHandler,
  getSapiV1BlvtUserLimitHandler,
  getSapiV1C2cOrderMatchListUserOrderHistoryHandler,
  getSapiV1LoanVipOngoingOrdersHandler,
  postSapiV1LoanVipRepayHandler,
  getSapiV1LoanVipRepayHistoryHandler,
  getSapiV1LoanVipCollateralAccountHandler,
  postSapiV1LoanVipBorrowHandler,
  getSapiV1LoanVipLoanableDataHandler,
  getSapiV1LoanVipCollateralDataHandler,
  getSapiV1LoanVipRequestDataHandler,
  getSapiV1LoanVipRequestInterestRateHandler,
  postSapiV1LoanVipRenewHandler,
  getSapiV1LoanIncomeHandler,
  postSapiV1LoanBorrowHandler,
  getSapiV1LoanBorrowHistoryHandler,
  getSapiV1LoanOngoingOrdersHandler,
  postSapiV1LoanRepayHandler,
  getSapiV1LoanRepayHistoryHandler,
  postSapiV1LoanAdjustLtvHandler,
  getSapiV1LoanLtvAdjustmentHistoryHandler,
  getSapiV1LoanLoanableDataHandler,
  getSapiV1LoanCollateralDataHandler,
  getSapiV1LoanRepayCollateralRateHandler,
  postSapiV1LoanCustomizeMarginCallHandler,
  postSapiV2LoanFlexibleBorrowHandler,
  getSapiV2LoanFlexibleOngoingOrdersHandler,
  getSapiV2LoanFlexibleBorrowHistoryHandler,
  postSapiV2LoanFlexibleRepayHandler,
  getSapiV2LoanFlexibleRepayHistoryHandler,
  postSapiV2LoanFlexibleAdjustLtvHandler,
  getSapiV2LoanFlexibleLtvAdjustmentHistoryHandler,
  getSapiV2LoanFlexibleLoanableDataHandler,
  getSapiV2LoanFlexibleCollateralDataHandler,
  getSapiV1PayTransactionsHandler,
  getSapiV1ConvertExchangeInfoHandler,
  getSapiV1ConvertAssetInfoHandler,
  postSapiV1ConvertGetQuoteHandler,
  postSapiV1ConvertAcceptQuoteHandler,
  getSapiV1ConvertOrderStatusHandler,
  postSapiV1ConvertLimitPlaceOrderHandler,
  postSapiV1ConvertLimitCancelOrderHandler,
  getSapiV1ConvertLimitQueryOpenOrdersHandler,
  getSapiV1ConvertTradeFlowHandler,
  getSapiV1RebateTaxQueryHandler,
  getSapiV1NftHistoryTransactionsHandler,
  getSapiV1NftHistoryDepositHandler,
  getSapiV1NftHistoryWithdrawHandler,
  getSapiV1NftUserGetAssetHandler,
  postSapiV1GiftcardCreateCodeHandler,
  postSapiV1GiftcardRedeemCodeHandler,
  getSapiV1GiftcardVerifyHandler,
  getSapiV1GiftcardCryptographyRsaPublicKeyHandler,
  postSapiV1GiftcardBuyCodeHandler,
  getSapiV1GiftcardBuyCodeTokenLimitHandler,
  getSapiV1LendingAutoInvestTargetAssetListHandler,
  getSapiV1LendingAutoInvestTargetAssetRoiListHandler,
  getSapiV1LendingAutoInvestAllAssetHandler,
  getSapiV1LendingAutoInvestSourceAssetListHandler,
  postSapiV1LendingAutoInvestPlanAddHandler,
  postSapiV1LendingAutoInvestPlanEditHandler,
  postSapiV1LendingAutoInvestPlanEditStatusHandler,
  getSapiV1LendingAutoInvestPlanListHandler,
  getSapiV1LendingAutoInvestPlanIdHandler,
  getSapiV1LendingAutoInvestHistoryListHandler,
  getSapiV1LendingAutoInvestIndexInfoHandler,
  getSapiV1LendingAutoInvestIndexUserSummaryHandler,
  postSapiV1LendingAutoInvestOneOffHandler,
  getSapiV1LendingAutoInvestOneOffStatusHandler,
  postSapiV1LendingAutoInvestRedeemHandler,
  getSapiV1LendingAutoInvestRedeemHistoryHandler,
  getSapiV1LendingAutoInvestRebalanceHistoryHandler,
  postSapiV2EthStakingEthStakeHandler,
  postSapiV1EthStakingEthRedeemHandler,
  getSapiV1EthStakingEthHistoryStakingHistoryHandler,
  getSapiV1EthStakingEthHistoryRedemptionHistoryHandler,
  getSapiV1EthStakingEthHistoryRewardsHistoryHandler,
  getSapiV1EthStakingEthQuotaHandler,
  getSapiV1EthStakingEthHistoryRateHistoryHandler,
  getSapiV2EthStakingAccountHandler,
  postSapiV1EthStakingWbethWrapHandler,
  getSapiV1EthStakingWbethHistoryWrapHistoryHandler,
  getSapiV1EthStakingWbethHistoryUnwrapHistoryHandler,
  getSapiV1EthStakingEthHistoryWbethRewardsHistoryHandler,
  getSapiV1CopyTradingFuturesUserStatusHandler,
  getSapiV1CopyTradingFuturesLeadSymbolHandler,
  getSapiV1SimpleEarnFlexibleListHandler,
  getSapiV1SimpleEarnLockedListHandler,
  postSapiV1SimpleEarnFlexibleSubscribeHandler,
  postSapiV1SimpleEarnLockedSubscribeHandler,
  postSapiV1SimpleEarnFlexibleRedeemHandler,
  postSapiV1SimpleEarnLockedRedeemHandler,
  getSapiV1SimpleEarnFlexiblePositionHandler,
  getSapiV1SimpleEarnLockedPositionHandler,
  getSapiV1SimpleEarnAccountHandler,
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordHandler,
  getSapiV1SimpleEarnLockedHistorySubscriptionRecordHandler,
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordHandler,
  getSapiV1SimpleEarnLockedHistoryRedemptionRecordHandler,
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecordHandler,
  getSapiV1SimpleEarnLockedHistoryRewardsRecordHandler,
  postSapiV1SimpleEarnFlexibleSetAutoSubscribeHandler,
  postSapiV1SimpleEarnLockedSetAutoSubscribeHandler,
  getSapiV1SimpleEarnFlexiblePersonalLeftQuotaHandler,
  getSapiV1SimpleEarnLockedPersonalLeftQuotaHandler,
  getSapiV1SimpleEarnFlexibleSubscriptionPreviewHandler,
  getSapiV1SimpleEarnLockedSubscriptionPreviewHandler,
  getSapiV1SimpleEarnLockedSetRedeemOptionHandler,
  getSapiV1SimpleEarnFlexibleHistoryRateHistoryHandler,
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecordHandler,
  getSapiV1DciProductListHandler,
  postSapiV1DciProductSubscribeHandler,
  getSapiV1DciProductPositionsHandler,
  getSapiV1DciProductAccountsHandler,
  postSapiV1DciProductAutoCompoundEditStatusHandler,
} from '../routes'

export const sapiHandler = new Hono()
  .get(
    '/sapi/v1/margin/borrow-repay',
    getSapiV1MarginBorrowRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/borrow-repay',
    postSapiV1MarginBorrowRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/transfer',
    getSapiV1MarginTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/allAssets',
    getSapiV1MarginAllAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/allPairs',
    getSapiV1MarginAllPairsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/priceIndex',
    getSapiV1MarginPriceIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/order',
    getSapiV1MarginOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/order',
    postSapiV1MarginOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/margin/order',
    deleteSapiV1MarginOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/interestHistory',
    getSapiV1MarginInterestHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/forceLiquidationRec',
    getSapiV1MarginForceLiquidationRecHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/account',
    getSapiV1MarginAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/openOrders',
    getSapiV1MarginOpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/margin/openOrders',
    deleteSapiV1MarginOpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/allOrders',
    getSapiV1MarginAllOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/order/oco',
    postSapiV1MarginOrderOcoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/orderList',
    getSapiV1MarginOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/margin/orderList',
    deleteSapiV1MarginOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/allOrderList',
    getSapiV1MarginAllOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/openOrderList',
    getSapiV1MarginOpenOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/myTrades',
    getSapiV1MarginMyTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/maxBorrowable',
    getSapiV1MarginMaxBorrowableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/maxTransferable',
    getSapiV1MarginMaxTransferableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/tradeCoeff',
    getSapiV1MarginTradeCoeffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/isolated/account',
    getSapiV1MarginIsolatedAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/isolated/account',
    postSapiV1MarginIsolatedAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/margin/isolated/account',
    deleteSapiV1MarginIsolatedAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/isolated/accountLimit',
    getSapiV1MarginIsolatedAccountLimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/isolated/allPairs',
    getSapiV1MarginIsolatedAllPairsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/bnbBurn',
    getSapiV1BnbBurnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/bnbBurn',
    postSapiV1BnbBurnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/interestRateHistory',
    getSapiV1MarginInterestRateHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/crossMarginData',
    getSapiV1MarginCrossMarginDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/isolatedMarginData',
    getSapiV1MarginIsolatedMarginDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/isolatedMarginTier',
    getSapiV1MarginIsolatedMarginTierHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/rateLimit/order',
    getSapiV1MarginRateLimitOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/crossMarginCollateralRatio',
    getSapiV1MarginCrossMarginCollateralRatioHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/exchange-small-liability',
    getSapiV1MarginExchangeSmallLiabilityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/exchange-small-liability-history',
    getSapiV1MarginExchangeSmallLiabilityHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/next-hourly-interest-rate',
    getSapiV1MarginNextHourlyInterestRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/capital-flow',
    getSapiV1MarginCapitalFlowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/delist-schedule',
    getSapiV1MarginDelistScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/available-inventory',
    getSapiV1MarginAvailableInventoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/manual-liquidation',
    postSapiV1MarginManualLiquidationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/order/oto',
    postSapiV1MarginOrderOtoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/order/otoco',
    postSapiV1MarginOrderOtocoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/margin/max-leverage',
    postSapiV1MarginMaxLeverageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/margin/leverageBracket',
    getSapiV1MarginLeverageBracketHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/system/status',
    getSapiV1SystemStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/config/getall',
    getSapiV1CapitalConfigGetallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/accountSnapshot',
    getSapiV1AccountSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/account/disableFastWithdrawSwitch',
    postSapiV1AccountDisableFastWithdrawSwitchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/account/enableFastWithdrawSwitch',
    postSapiV1AccountEnableFastWithdrawSwitchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/capital/withdraw/apply',
    postSapiV1CapitalWithdrawApplyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/deposit/hisrec',
    getSapiV1CapitalDepositHisrecHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/withdraw/history',
    getSapiV1CapitalWithdrawHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/deposit/address',
    getSapiV1CapitalDepositAddressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/account/status',
    getSapiV1AccountStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/account/apiTradingStatus',
    getSapiV1AccountApiTradingStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/dribblet',
    getSapiV1AssetDribbletHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/asset/dust-btc',
    postSapiV1AssetDustBtcHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/asset/dust',
    postSapiV1AssetDustHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/assetDividend',
    getSapiV1AssetAssetDividendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/assetDetail',
    getSapiV1AssetAssetDetailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/tradeFee',
    getSapiV1AssetTradeFeeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/transfer',
    getSapiV1AssetTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/asset/transfer',
    postSapiV1AssetTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/asset/get-funding-asset',
    postSapiV1AssetGetFundingAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v3/asset/getUserAsset',
    postSapiV3AssetGetUserAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/asset/convert-transfer',
    postSapiV1AssetConvertTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/convert-transfer/queryByPage',
    getSapiV1AssetConvertTransferQueryByPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage',
    getSapiV1AssetLedgerTransferCloudMiningQueryByPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/account/apiRestrictions',
    getSapiV1AccountApiRestrictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/contract/convertible-coins',
    getSapiV1CapitalContractConvertibleCoinsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/capital/contract/convertible-coins',
    postSapiV1CapitalContractConvertibleCoinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/virtualSubAccount',
    postSapiV1SubAccountVirtualSubAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/list',
    getSapiV1SubAccountListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/sub/transfer/history',
    getSapiV1SubAccountSubTransferHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/futures/internalTransfer',
    getSapiV1SubAccountFuturesInternalTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/futures/internalTransfer',
    postSapiV1SubAccountFuturesInternalTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v3/sub-account/assets',
    getSapiV3SubAccountAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/spotSummary',
    getSapiV1SubAccountSpotSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/deposit/subAddress',
    getSapiV1CapitalDepositSubAddressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/deposit/subHisrec',
    getSapiV1CapitalDepositSubHisrecHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/capital/deposit/credit-apply',
    postSapiV1CapitalDepositCreditApplyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/wallet/balance',
    getSapiV1AssetWalletBalanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/asset/custody/transfer-history',
    getSapiV1AssetCustodyTransferHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/deposit/address/list',
    getSapiV1CapitalDepositAddressListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/spot/delist-schedule',
    getSapiV1SpotDelistScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/capital/withdraw/address/list',
    getSapiV1CapitalWithdrawAddressListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/account/info',
    getSapiV1AccountInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/status',
    getSapiV1SubAccountStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/margin/enable',
    postSapiV1SubAccountMarginEnableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/margin/account',
    getSapiV1SubAccountMarginAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/margin/accountSummary',
    getSapiV1SubAccountMarginAccountSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/futures/enable',
    postSapiV1SubAccountFuturesEnableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/futures/account',
    getSapiV1SubAccountFuturesAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/futures/accountSummary',
    getSapiV1SubAccountFuturesAccountSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/futures/positionRisk',
    getSapiV1SubAccountFuturesPositionRiskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/futures/transfer',
    postSapiV1SubAccountFuturesTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/margin/transfer',
    postSapiV1SubAccountMarginTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/transfer/subToSub',
    postSapiV1SubAccountTransferSubToSubHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/transfer/subToMaster',
    postSapiV1SubAccountTransferSubToMasterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/transfer/subUserHistory',
    getSapiV1SubAccountTransferSubUserHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/universalTransfer',
    getSapiV1SubAccountUniversalTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/universalTransfer',
    postSapiV1SubAccountUniversalTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/sub-account/futures/account',
    getSapiV2SubAccountFuturesAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/sub-account/futures/accountSummary',
    getSapiV2SubAccountFuturesAccountSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/sub-account/futures/positionRisk',
    getSapiV2SubAccountFuturesPositionRiskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/blvt/enable',
    postSapiV1SubAccountBlvtEnableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/managed-subaccount/deposit',
    postSapiV1ManagedSubaccountDepositHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/asset',
    getSapiV1ManagedSubaccountAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/managed-subaccount/withdraw',
    postSapiV1ManagedSubaccountWithdrawHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/accountSnapshot',
    getSapiV1ManagedSubaccountAccountSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/queryTransLogForInvestor',
    getSapiV1ManagedSubaccountQueryTransLogForInvestorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/queryTransLogForTradeParent',
    getSapiV1ManagedSubaccountQueryTransLogForTradeParentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/fetch-future-asset',
    getSapiV1ManagedSubaccountFetchFutureAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/marginAsset',
    getSapiV1ManagedSubaccountMarginAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/info',
    getSapiV1ManagedSubaccountInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/deposit/address',
    getSapiV1ManagedSubaccountDepositAddressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/managed-subaccount/query-trans-log',
    getSapiV1ManagedSubaccountQueryTransLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/subAccountApi/ipRestriction',
    getSapiV1SubAccountSubAccountApiIpRestrictionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList',
    deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/sub-account/transaction-statistics',
    getSapiV1SubAccountTransactionStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/sub-account/eoptions/enable',
    postSapiV1SubAccountEoptionsEnableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v2/sub-account/subAccountApi/ipRestriction',
    postSapiV2SubAccountSubAccountApiIpRestrictionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v4/sub-account/assets',
    getSapiV4SubAccountAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sapi/v1/userDataStream',
    putSapiV1UserDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/userDataStream',
    postSapiV1UserDataStreamHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/userDataStream',
    deleteSapiV1UserDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sapi/v1/userDataStream/isolated',
    putSapiV1UserDataStreamIsolatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/userDataStream/isolated',
    postSapiV1UserDataStreamIsolatedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/userDataStream/isolated',
    deleteSapiV1UserDataStreamIsolatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/fiat/orders',
    getSapiV1FiatOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/fiat/payments',
    getSapiV1FiatPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/project/list',
    getSapiV1LendingProjectListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/customizedFixed/purchase',
    postSapiV1LendingCustomizedFixedPurchaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/project/position/list',
    getSapiV1LendingProjectPositionListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/positionChanged',
    postSapiV1LendingPositionChangedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/pub/algoList',
    getSapiV1MiningPubAlgoListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/pub/coinList',
    getSapiV1MiningPubCoinListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/worker/detail',
    getSapiV1MiningWorkerDetailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/worker/list',
    getSapiV1MiningWorkerListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/payment/list',
    getSapiV1MiningPaymentListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/payment/other',
    getSapiV1MiningPaymentOtherHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/hash-transfer/config/details/list',
    getSapiV1MiningHashTransferConfigDetailsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/hash-transfer/profit/details',
    getSapiV1MiningHashTransferProfitDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/mining/hash-transfer/config',
    postSapiV1MiningHashTransferConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/mining/hash-transfer/config/cancel',
    postSapiV1MiningHashTransferConfigCancelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/statistics/user/status',
    getSapiV1MiningStatisticsUserStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/statistics/user/list',
    getSapiV1MiningStatisticsUserListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/mining/payment/uid',
    getSapiV1MiningPaymentUidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/futures/transfer',
    getSapiV1FuturesTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/futures/transfer',
    postSapiV1FuturesTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/futures/histDataLink',
    getSapiV1FuturesHistDataLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/algo/futures/newOrderVp',
    postSapiV1AlgoFuturesNewOrderVpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/algo/futures/newOrderTwap',
    postSapiV1AlgoFuturesNewOrderTwapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/algo/futures/order',
    deleteSapiV1AlgoFuturesOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/futures/openOrders',
    getSapiV1AlgoFuturesOpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/futures/historicalOrders',
    getSapiV1AlgoFuturesHistoricalOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/futures/subOrders',
    getSapiV1AlgoFuturesSubOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/algo/spot/newOrderTwap',
    postSapiV1AlgoSpotNewOrderTwapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sapi/v1/algo/spot/order',
    deleteSapiV1AlgoSpotOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/spot/openOrders',
    getSapiV1AlgoSpotOpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/spot/historicalOrders',
    getSapiV1AlgoSpotHistoricalOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/algo/spot/subOrders',
    getSapiV1AlgoSpotSubOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/account',
    getSapiV1PortfolioAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/collateralRate',
    getSapiV1PortfolioCollateralRateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/portfolio/collateralRate',
    getSapiV2PortfolioCollateralRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/pmLoan',
    getSapiV1PortfolioPmLoanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/repay',
    postSapiV1PortfolioRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/interest-history',
    getSapiV1PortfolioInterestHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/asset-index-price',
    getSapiV1PortfolioAssetIndexPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/auto-collection',
    postSapiV1PortfolioAutoCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/bnb-transfer',
    postSapiV1PortfolioBnbTransferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/repay-futures-switch',
    getSapiV1PortfolioRepayFuturesSwitchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/repay-futures-switch',
    postSapiV1PortfolioRepayFuturesSwitchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/repay-futures-negative-balance',
    postSapiV1PortfolioRepayFuturesNegativeBalanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/portfolio/margin-asset-leverage',
    getSapiV1PortfolioMarginAssetLeverageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/portfolio/asset-collection',
    postSapiV1PortfolioAssetCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/blvt/tokenInfo',
    getSapiV1BlvtTokenInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/blvt/subscribe',
    postSapiV1BlvtSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/blvt/subscribe/record',
    getSapiV1BlvtSubscribeRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/blvt/redeem',
    postSapiV1BlvtRedeemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/blvt/redeem/record',
    getSapiV1BlvtRedeemRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/blvt/userLimit',
    getSapiV1BlvtUserLimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/c2c/orderMatch/listUserOrderHistory',
    getSapiV1C2cOrderMatchListUserOrderHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/ongoing/orders',
    getSapiV1LoanVipOngoingOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/vip/repay',
    postSapiV1LoanVipRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/repay/history',
    getSapiV1LoanVipRepayHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/collateral/account',
    getSapiV1LoanVipCollateralAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/vip/borrow',
    postSapiV1LoanVipBorrowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/loanable/data',
    getSapiV1LoanVipLoanableDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/collateral/data',
    getSapiV1LoanVipCollateralDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/request/data',
    getSapiV1LoanVipRequestDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/vip/request/interestRate',
    getSapiV1LoanVipRequestInterestRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/vip/renew',
    postSapiV1LoanVipRenewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/income',
    getSapiV1LoanIncomeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/borrow',
    postSapiV1LoanBorrowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/borrow/history',
    getSapiV1LoanBorrowHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/ongoing/orders',
    getSapiV1LoanOngoingOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/repay',
    postSapiV1LoanRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/repay/history',
    getSapiV1LoanRepayHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/adjust/ltv',
    postSapiV1LoanAdjustLtvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/ltv/adjustment/history',
    getSapiV1LoanLtvAdjustmentHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/loanable/data',
    getSapiV1LoanLoanableDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/collateral/data',
    getSapiV1LoanCollateralDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/loan/repay/collateral/rate',
    getSapiV1LoanRepayCollateralRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/loan/customize/margin_call',
    postSapiV1LoanCustomizeMarginCallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v2/loan/flexible/borrow',
    postSapiV2LoanFlexibleBorrowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/ongoing/orders',
    getSapiV2LoanFlexibleOngoingOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/borrow/history',
    getSapiV2LoanFlexibleBorrowHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v2/loan/flexible/repay',
    postSapiV2LoanFlexibleRepayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/repay/history',
    getSapiV2LoanFlexibleRepayHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v2/loan/flexible/adjust/ltv',
    postSapiV2LoanFlexibleAdjustLtvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/ltv/adjustment/history',
    getSapiV2LoanFlexibleLtvAdjustmentHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/loanable/data',
    getSapiV2LoanFlexibleLoanableDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/loan/flexible/collateral/data',
    getSapiV2LoanFlexibleCollateralDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/pay/transactions',
    getSapiV1PayTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/convert/exchangeInfo',
    getSapiV1ConvertExchangeInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/convert/assetInfo',
    getSapiV1ConvertAssetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/convert/getQuote',
    postSapiV1ConvertGetQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/convert/acceptQuote',
    postSapiV1ConvertAcceptQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/convert/orderStatus',
    getSapiV1ConvertOrderStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/convert/limit/placeOrder',
    postSapiV1ConvertLimitPlaceOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/convert/limit/cancelOrder',
    postSapiV1ConvertLimitCancelOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/convert/limit/queryOpenOrders',
    getSapiV1ConvertLimitQueryOpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/convert/tradeFlow',
    getSapiV1ConvertTradeFlowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/rebate/taxQuery',
    getSapiV1RebateTaxQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/nft/history/transactions',
    getSapiV1NftHistoryTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/nft/history/deposit',
    getSapiV1NftHistoryDepositHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/nft/history/withdraw',
    getSapiV1NftHistoryWithdrawHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/nft/user/getAsset',
    getSapiV1NftUserGetAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/giftcard/createCode',
    postSapiV1GiftcardCreateCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/giftcard/redeemCode',
    postSapiV1GiftcardRedeemCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/giftcard/verify',
    getSapiV1GiftcardVerifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/giftcard/cryptography/rsa-public-key',
    getSapiV1GiftcardCryptographyRsaPublicKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/giftcard/buyCode',
    postSapiV1GiftcardBuyCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/giftcard/buyCode/token-limit',
    getSapiV1GiftcardBuyCodeTokenLimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/target-asset/list',
    getSapiV1LendingAutoInvestTargetAssetListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/target-asset/roi/list',
    getSapiV1LendingAutoInvestTargetAssetRoiListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/all/asset',
    getSapiV1LendingAutoInvestAllAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/source-asset/list',
    getSapiV1LendingAutoInvestSourceAssetListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/auto-invest/plan/add',
    postSapiV1LendingAutoInvestPlanAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/auto-invest/plan/edit',
    postSapiV1LendingAutoInvestPlanEditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/auto-invest/plan/edit-status',
    postSapiV1LendingAutoInvestPlanEditStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/plan/list',
    getSapiV1LendingAutoInvestPlanListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/plan/id',
    getSapiV1LendingAutoInvestPlanIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/history/list',
    getSapiV1LendingAutoInvestHistoryListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/index/info',
    getSapiV1LendingAutoInvestIndexInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/index/user-summary',
    getSapiV1LendingAutoInvestIndexUserSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/auto-invest/one-off',
    postSapiV1LendingAutoInvestOneOffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/one-off/status',
    getSapiV1LendingAutoInvestOneOffStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/lending/auto-invest/redeem',
    postSapiV1LendingAutoInvestRedeemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/redeem/history',
    getSapiV1LendingAutoInvestRedeemHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/lending/auto-invest/rebalance/history',
    getSapiV1LendingAutoInvestRebalanceHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v2/eth-staking/eth/stake',
    postSapiV2EthStakingEthStakeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/eth-staking/eth/redeem',
    postSapiV1EthStakingEthRedeemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/history/stakingHistory',
    getSapiV1EthStakingEthHistoryStakingHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/history/redemptionHistory',
    getSapiV1EthStakingEthHistoryRedemptionHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/history/rewardsHistory',
    getSapiV1EthStakingEthHistoryRewardsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/quota',
    getSapiV1EthStakingEthQuotaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/history/rateHistory',
    getSapiV1EthStakingEthHistoryRateHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v2/eth-staking/account',
    getSapiV2EthStakingAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/eth-staking/wbeth/wrap',
    postSapiV1EthStakingWbethWrapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/wbeth/history/wrapHistory',
    getSapiV1EthStakingWbethHistoryWrapHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/wbeth/history/unwrapHistory',
    getSapiV1EthStakingWbethHistoryUnwrapHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/eth-staking/eth/history/wbethRewardsHistory',
    getSapiV1EthStakingEthHistoryWbethRewardsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/copyTrading/futures/userStatus',
    getSapiV1CopyTradingFuturesUserStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/copyTrading/futures/leadSymbol',
    getSapiV1CopyTradingFuturesLeadSymbolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/list',
    getSapiV1SimpleEarnFlexibleListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/list',
    getSapiV1SimpleEarnLockedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/flexible/subscribe',
    postSapiV1SimpleEarnFlexibleSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/locked/subscribe',
    postSapiV1SimpleEarnLockedSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/flexible/redeem',
    postSapiV1SimpleEarnFlexibleRedeemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/locked/redeem',
    postSapiV1SimpleEarnLockedRedeemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/position',
    getSapiV1SimpleEarnFlexiblePositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/position',
    getSapiV1SimpleEarnLockedPositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/account',
    getSapiV1SimpleEarnAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/history/subscriptionRecord',
    getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/history/subscriptionRecord',
    getSapiV1SimpleEarnLockedHistorySubscriptionRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/history/redemptionRecord',
    getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/history/redemptionRecord',
    getSapiV1SimpleEarnLockedHistoryRedemptionRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/history/rewardsRecord',
    getSapiV1SimpleEarnFlexibleHistoryRewardsRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/history/rewardsRecord',
    getSapiV1SimpleEarnLockedHistoryRewardsRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/flexible/setAutoSubscribe',
    postSapiV1SimpleEarnFlexibleSetAutoSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/simple-earn/locked/setAutoSubscribe',
    postSapiV1SimpleEarnLockedSetAutoSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/personalLeftQuota',
    getSapiV1SimpleEarnFlexiblePersonalLeftQuotaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/personalLeftQuota',
    getSapiV1SimpleEarnLockedPersonalLeftQuotaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/subscriptionPreview',
    getSapiV1SimpleEarnFlexibleSubscriptionPreviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/subscriptionPreview',
    getSapiV1SimpleEarnLockedSubscriptionPreviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/locked/setRedeemOption',
    getSapiV1SimpleEarnLockedSetRedeemOptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/history/rateHistory',
    getSapiV1SimpleEarnFlexibleHistoryRateHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/simple-earn/flexible/history/collateralRecord',
    getSapiV1SimpleEarnFlexibleHistoryCollateralRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/dci/product/list',
    getSapiV1DciProductListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/dci/product/subscribe',
    postSapiV1DciProductSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/dci/product/positions',
    getSapiV1DciProductPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sapi/v1/dci/product/accounts',
    getSapiV1DciProductAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sapi/v1/dci/product/auto_compound/edit-status',
    postSapiV1DciProductAutoCompoundEditStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
