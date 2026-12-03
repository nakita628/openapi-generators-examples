import { Hono } from 'hono'
import {
  accountNumberHandler,
  actionAddPermissionHandler,
  actionCancelMessageMoveTaskHandler,
  actionChangeMessageVisibilityHandler,
  actionChangeMessageVisibilityBatchHandler,
  actionCreateQueueHandler,
  actionDeleteMessageHandler,
  actionDeleteMessageBatchHandler,
  actionDeleteQueueHandler,
  actionGetQueueAttributesHandler,
  actionGetQueueUrlHandler,
  actionListDeadLetterSourceQueuesHandler,
  actionListMessageMoveTasksHandler,
  actionListQueueTagsHandler,
  actionListQueuesHandler,
  actionPurgeQueueHandler,
  actionReceiveMessageHandler,
  actionRemovePermissionHandler,
  actionSendMessageHandler,
  actionSendMessageBatchHandler,
  actionSetQueueAttributesHandler,
  actionStartMessageMoveTaskHandler,
  actionTagQueueHandler,
  actionUntagQueueHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionAddPermissionHandler)
  .route('/', actionCancelMessageMoveTaskHandler)
  .route('/', actionChangeMessageVisibilityHandler)
  .route('/', actionChangeMessageVisibilityBatchHandler)
  .route('/', actionCreateQueueHandler)
  .route('/', actionDeleteMessageHandler)
  .route('/', actionDeleteMessageBatchHandler)
  .route('/', actionDeleteQueueHandler)
  .route('/', actionGetQueueAttributesHandler)
  .route('/', actionGetQueueUrlHandler)
  .route('/', actionListDeadLetterSourceQueuesHandler)
  .route('/', actionListMessageMoveTasksHandler)
  .route('/', actionListQueueTagsHandler)
  .route('/', actionListQueuesHandler)
  .route('/', actionPurgeQueueHandler)
  .route('/', actionReceiveMessageHandler)
  .route('/', actionRemovePermissionHandler)
  .route('/', actionSendMessageHandler)
  .route('/', actionSendMessageBatchHandler)
  .route('/', actionSetQueueAttributesHandler)
  .route('/', actionStartMessageMoveTaskHandler)
  .route('/', actionTagQueueHandler)
  .route('/', actionUntagQueueHandler)
  .route('/', accountNumberHandler)

export default app
