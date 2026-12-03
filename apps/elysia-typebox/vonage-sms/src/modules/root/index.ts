import { Elysia } from 'elysia'
import { ErrorSchema, ErrorMessageSchema, MessageSchema, SMSSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorMessage: ErrorMessageSchema,
    Message: MessageSchema,
    SMS: SMSSchema,
  })
  .post('/:format', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.sendAnSmsParams,
    body: RootModel.sendAnSmsBody,
    response: { 200: RootModel.sendAnSmsResponse200 },
    detail: {
      tags: [],
      summary: 'Send an SMS',
      description: 'Send an outbound SMS from your Vonage account',
      operationId: 'send-an-sms',
      callbacks: {
        'delivery-receipt': {
          '{$request.body#/callback}': {
            post: {
              description:
                'The following are parameters sent in as a [delivery receipt](/messaging/sms/guides/delivery-receipts) callback. You can subscribe to [webhooks](/concepts/guides/webhooks) to receive notification when the delivery status of an SMS that you have sent with Vonage changes.',
              operationId: 'delivery-receipt',
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/DeliveryReceipt' } },
                },
                required: true,
              },
              responses: {
                '200': { description: 'Your server returns this code if it accepts the callback' },
              },
              summary: 'Delivery Receipt',
            },
          },
        },
      },
    },
  })
