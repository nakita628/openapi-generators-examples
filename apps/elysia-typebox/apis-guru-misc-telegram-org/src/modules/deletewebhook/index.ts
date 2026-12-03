import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { DeletewebhookModel } from './model'

export const deletewebhook = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/deleteWebhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeletewebhookModel.postDeleteWebhookBody,
    response: { 200: DeletewebhookModel.postDeleteWebhookResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
      operationId: 'postDeleteWebhook',
    },
  })
