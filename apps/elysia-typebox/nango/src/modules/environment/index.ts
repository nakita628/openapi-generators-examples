import { Elysia } from 'elysia'
import { StdErrorSchema } from '../../components/schemas'
import { EnvironmentModel } from './model'

export const environment = new Elysia()
  .model({ StdError: StdErrorSchema })
  .post('/environment/webhook-signing-key/rotate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnvironmentModel.postEnvironmentWebhookSigningKeyRotateBody,
    response: {
      200: EnvironmentModel.postEnvironmentWebhookSigningKeyRotateResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      409: 'StdError',
      500: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Rotate the webhook signing key',
      description:
        'Replace the key Nango signs its webhooks with. The previous key stops being used within 5 minutes,\nso verify against both during that window.\n',
      operationId: 'postEnvironmentWebhookSigningKeyRotate',
    },
  })
