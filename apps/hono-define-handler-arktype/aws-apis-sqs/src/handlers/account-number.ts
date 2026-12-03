import { Hono } from 'hono'
import {
  getAccountNumberQueueNameActionAddPermissionHandler,
  getAccountNumberQueueNameActionChangeMessageVisibilityHandler,
  getAccountNumberQueueNameActionChangeMessageVisibilityBatchHandler,
  getAccountNumberQueueNameActionDeleteMessageHandler,
  getAccountNumberQueueNameActionDeleteMessageBatchHandler,
  getAccountNumberQueueNameActionDeleteQueueHandler,
  getAccountNumberQueueNameActionGetQueueAttributesHandler,
  getAccountNumberQueueNameActionListDeadLetterSourceQueuesHandler,
  getAccountNumberQueueNameActionListQueueTagsHandler,
  getAccountNumberQueueNameActionPurgeQueueHandler,
  getAccountNumberQueueNameActionReceiveMessageHandler,
  getAccountNumberQueueNameActionRemovePermissionHandler,
  getAccountNumberQueueNameActionSendMessageHandler,
  getAccountNumberQueueNameActionSendMessageBatchHandler,
  getAccountNumberQueueNameActionSetQueueAttributesHandler,
  getAccountNumberQueueNameActionTagQueueHandler,
  getAccountNumberQueueNameActionUntagQueueHandler,
} from '../routes'

export const accountNumberHandler = new Hono()
  .get(
    '/:AccountNumber/:QueueName/#Action=AddPermission',
    getAccountNumberQueueNameActionAddPermissionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibility',
    getAccountNumberQueueNameActionChangeMessageVisibilityHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibilityBatch',
    getAccountNumberQueueNameActionChangeMessageVisibilityBatchHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessage',
    getAccountNumberQueueNameActionDeleteMessageHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessageBatch',
    getAccountNumberQueueNameActionDeleteMessageBatchHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteQueue',
    getAccountNumberQueueNameActionDeleteQueueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=GetQueueAttributes',
    getAccountNumberQueueNameActionGetQueueAttributesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListDeadLetterSourceQueues',
    getAccountNumberQueueNameActionListDeadLetterSourceQueuesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListQueueTags',
    getAccountNumberQueueNameActionListQueueTagsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=PurgeQueue',
    getAccountNumberQueueNameActionPurgeQueueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ReceiveMessage',
    getAccountNumberQueueNameActionReceiveMessageHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=RemovePermission',
    getAccountNumberQueueNameActionRemovePermissionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessage',
    getAccountNumberQueueNameActionSendMessageHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessageBatch',
    getAccountNumberQueueNameActionSendMessageBatchHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SetQueueAttributes',
    getAccountNumberQueueNameActionSetQueueAttributesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=TagQueue',
    getAccountNumberQueueNameActionTagQueueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=UntagQueue',
    getAccountNumberQueueNameActionUntagQueueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
