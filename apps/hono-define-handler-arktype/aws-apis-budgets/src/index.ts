import { Hono } from 'hono'
import {
  xAmzTargetAwsBudgetServiceGatewayCreateBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler,
  xAmzTargetAwsBudgetServiceGatewayCreateNotificationHandler,
  xAmzTargetAwsBudgetServiceGatewayCreateSubscriberHandler,
  xAmzTargetAwsBudgetServiceGatewayDeleteBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayDeleteBudgetActionHandler,
  xAmzTargetAwsBudgetServiceGatewayDeleteNotificationHandler,
  xAmzTargetAwsBudgetServiceGatewayDeleteSubscriberHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHistoriesHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForAccountHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeBudgetsHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeNotificationsForBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayDescribeSubscribersForNotificationHandler,
  xAmzTargetAwsBudgetServiceGatewayExecuteBudgetActionHandler,
  xAmzTargetAwsBudgetServiceGatewayUpdateBudgetHandler,
  xAmzTargetAwsBudgetServiceGatewayUpdateBudgetActionHandler,
  xAmzTargetAwsBudgetServiceGatewayUpdateNotificationHandler,
  xAmzTargetAwsBudgetServiceGatewayUpdateSubscriberHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsBudgetServiceGatewayCreateBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayCreateNotificationHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayCreateSubscriberHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDeleteBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDeleteBudgetActionHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDeleteNotificationHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDeleteSubscriberHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHistoriesHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForAccountHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeBudgetsHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeNotificationsForBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayDescribeSubscribersForNotificationHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayExecuteBudgetActionHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayUpdateBudgetHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayUpdateBudgetActionHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayUpdateNotificationHandler)
  .route('/', xAmzTargetAwsBudgetServiceGatewayUpdateSubscriberHandler)

export default app
