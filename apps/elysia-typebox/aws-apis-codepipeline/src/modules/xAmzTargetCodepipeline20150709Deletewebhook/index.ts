import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteWebhookInputSchema,
  DeleteWebhookOutputSchema,
  ValidationExceptionSchema,
  WebhookNameSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709DeletewebhookModel } from './model'

export const xAmzTargetCodepipeline20150709Deletewebhook = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteWebhookInput: DeleteWebhookInputSchema,
    DeleteWebhookOutput: DeleteWebhookOutputSchema,
    ValidationException: ValidationExceptionSchema,
    WebhookName: WebhookNameSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.DeleteWebhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709DeletewebhookModel.DeleteWebhookHeaders,
    body: 'DeleteWebhookInput',
    response: {
      200: 'DeleteWebhookOutput',
      480: 'ValidationException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL.',
      operationId: 'DeleteWebhook',
    },
  })
