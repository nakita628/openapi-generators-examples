import { Hono } from 'hono'
import {
  rootHandler,
  bucketHandler,
  bucketAccelerateHandler,
  bucketAclHandler,
  bucketAnalyticsHandler,
  bucketAnalyticsIdHandler,
  bucketCorsHandler,
  bucketDeleteHandler,
  bucketEncryptionHandler,
  bucketIntelligentTieringHandler,
  bucketIntelligentTieringIdHandler,
  bucketInventoryHandler,
  bucketInventoryIdHandler,
  bucketLifecycleHandler,
  bucketLifecycleDeprecatedHandler,
  bucketListType2Handler,
  bucketLocationHandler,
  bucketLoggingHandler,
  bucketMetricsHandler,
  bucketMetricsIdHandler,
  bucketNotificationHandler,
  bucketNotificationDeprecatedHandler,
  bucketObjectLockHandler,
  bucketOwnershipControlsHandler,
  bucketPolicyHandler,
  bucketPolicyStatusHandler,
  bucketPublicAccessBlockHandler,
  bucketReplicationHandler,
  bucketRequestPaymentHandler,
  bucketTaggingHandler,
  bucketUploadsHandler,
  bucketVersioningHandler,
  bucketVersionsHandler,
  bucketWebsiteHandler,
  writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler)
  .route('/', bucketHandler)
  .route('/', bucketAccelerateHandler)
  .route('/', bucketAclHandler)
  .route('/', bucketAnalyticsHandler)
  .route('/', bucketAnalyticsIdHandler)
  .route('/', bucketCorsHandler)
  .route('/', bucketDeleteHandler)
  .route('/', bucketEncryptionHandler)
  .route('/', bucketIntelligentTieringHandler)
  .route('/', bucketIntelligentTieringIdHandler)
  .route('/', bucketInventoryHandler)
  .route('/', bucketInventoryIdHandler)
  .route('/', bucketLifecycleHandler)
  .route('/', bucketLifecycleDeprecatedHandler)
  .route('/', bucketListType2Handler)
  .route('/', bucketLocationHandler)
  .route('/', bucketLoggingHandler)
  .route('/', bucketMetricsHandler)
  .route('/', bucketMetricsIdHandler)
  .route('/', bucketNotificationHandler)
  .route('/', bucketNotificationDeprecatedHandler)
  .route('/', bucketObjectLockHandler)
  .route('/', bucketOwnershipControlsHandler)
  .route('/', bucketPolicyHandler)
  .route('/', bucketPolicyStatusHandler)
  .route('/', bucketPublicAccessBlockHandler)
  .route('/', bucketReplicationHandler)
  .route('/', bucketRequestPaymentHandler)
  .route('/', bucketTaggingHandler)
  .route('/', bucketUploadsHandler)
  .route('/', bucketVersioningHandler)
  .route('/', bucketVersionsHandler)
  .route('/', bucketWebsiteHandler)

export default app
