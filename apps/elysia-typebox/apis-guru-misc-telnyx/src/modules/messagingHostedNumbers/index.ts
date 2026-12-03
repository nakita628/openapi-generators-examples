import { Elysia } from 'elysia'
import { ErrorSchema, ErrorsSchema, HostedNumberSchema } from '../../components/schemas'
import { MessagingHostedNumbersModel } from './model'

export const messagingHostedNumbers = new Elysia()
  .model({ Error: ErrorSchema, Errors: ErrorsSchema, HostedNumber: HostedNumberSchema })
  .delete('/messaging_hosted_numbers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingHostedNumbersModel.deleteMessagingHostedNumberParams,
    response: {
      200: MessagingHostedNumbersModel.deleteMessagingHostedNumberResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Hosted Number'],
      summary: 'Delete a messaging hosted number',
      operationId: 'deleteMessagingHostedNumber',
    },
  })
