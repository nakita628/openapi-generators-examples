import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  BooleanOptionalSchema,
  InvalidResourceStateFaultSchema,
  StringSchema,
  UpdateSubscriptionsToEventBridgeMessageSchema,
  UpdateSubscriptionsToEventBridgeResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101UpdatesubscriptionstoeventbridgeModel } from './model'

export const xAmzTargetAmazondmsv20160101Updatesubscriptionstoeventbridge = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    BooleanOptional: BooleanOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    String: StringSchema,
    UpdateSubscriptionsToEventBridgeMessage: UpdateSubscriptionsToEventBridgeMessageSchema,
    UpdateSubscriptionsToEventBridgeResponse: UpdateSubscriptionsToEventBridgeResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101UpdatesubscriptionstoeventbridgeModel.UpdateSubscriptionsToEventBridgeHeaders,
      body: 'UpdateSubscriptionsToEventBridgeMessage',
      response: {
        200: 'UpdateSubscriptionsToEventBridgeResponse',
        480: 'AccessDeniedFault',
        481: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.6 or higher. If any replication instances are from versions earlier than 3.4.6, the operation raises an error and tells you to upgrade these instances to version 3.4.6 or higher. To enable migration regardless of version, set the <code>Force</code> option to true. However, if you don\'t upgrade instances earlier than version 3.4.6, some types of events might not be available when you use Amazon EventBridge.</p> <p>To call this operation, make sure that you have certain permissions added to your user account. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html#CHAP_Events-migrate-to-eventbridge">Migrating event subscriptions to Amazon EventBridge</a> in the <i>Amazon Web Services Database Migration Service User Guide</i>.</p>',
        operationId: 'UpdateSubscriptionsToEventBridge',
      },
    },
  )
