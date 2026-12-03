import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionSetqueueattributesModel } from './model'

export const actionSetqueueattributes = new Elysia()
  .model({ String: StringSchema })
  .get(
    '/:AccountNumber/:QueueName/#Action=SetQueueAttributes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ActionSetqueueattributesModel.GET_SetQueueAttributesParams,
      query: ActionSetqueueattributesModel.GET_SetQueueAttributesQuery,
      headers: ActionSetqueueattributesModel.GET_SetQueueAttributesHeaders,
      response: { 200: t.Void(), 480: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Sets the value of one or more queue attributes. When you change a queue\'s attributes, the change can take up to 60 seconds for most of the attributes to propagate throughout the Amazon SQS system. Changes made to the <code>MessageRetentionPeriod</code> attribute can take up to 15 minutes and will impact existing messages in the queue potentially causing them to be expired and deleted if the <code>MessageRetentionPeriod</code> is reduced below the age of existing messages.</p> <note> <ul> <li> <p>In the future, new attributes might be added. If you write code that calls this action, we recommend that you structure your code so that it can handle new attributes gracefully.</p> </li> <li> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </li> <li> <p>To remove the ability to change queue permissions, you must deny permission to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetQueueAttributes</code> actions in your IAM policy.</p> </li> </ul> </note>',
        operationId: 'GET_SetQueueAttributes',
      },
    },
  )
  .post('/#Action=SetQueueAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetqueueattributesModel.POST_SetQueueAttributesQuery,
    headers: ActionSetqueueattributesModel.POST_SetQueueAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the value of one or more queue attributes. When you change a queue\'s attributes, the change can take up to 60 seconds for most of the attributes to propagate throughout the Amazon SQS system. Changes made to the <code>MessageRetentionPeriod</code> attribute can take up to 15 minutes and will impact existing messages in the queue potentially causing them to be expired and deleted if the <code>MessageRetentionPeriod</code> is reduced below the age of existing messages.</p> <note> <ul> <li> <p>In the future, new attributes might be added. If you write code that calls this action, we recommend that you structure your code so that it can handle new attributes gracefully.</p> </li> <li> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </li> <li> <p>To remove the ability to change queue permissions, you must deny permission to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetQueueAttributes</code> actions in your IAM policy.</p> </li> </ul> </note>',
      operationId: 'POST_SetQueueAttributes',
    },
  })
