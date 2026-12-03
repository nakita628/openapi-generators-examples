import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema, WebhookInfoSchema } from '../../components/schemas'
import { GetwebhookinfoModel } from './model'

export const getwebhookinfo = new Elysia()
  .model({
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
    WebhookInfo: WebhookInfoSchema,
  })
  .post('/getWebhookInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: GetwebhookinfoModel.postGetWebhookInfoResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to get current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api/#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api/#getupdates), will return an object with the *url* field empty.',
      operationId: 'postGetWebhookInfo',
    },
  })
