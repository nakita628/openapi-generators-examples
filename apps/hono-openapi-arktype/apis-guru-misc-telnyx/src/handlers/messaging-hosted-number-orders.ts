import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  UploadFileMessagingHostedNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListMessagingHostedNumberOrdersResponseResponse,
  MessagingHostedNumberOrderResponseResponse,
} from '../components'

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    describeRoute({
      operationId: 'listMessagingHostedNumberOrder',
      responses: {
        '200': ListMessagingHostedNumberOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List messaging hosted number orders',
      tags: ['Messaging Hosted Number'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders',
    describeRoute({
      operationId: 'createMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('json', CreateMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_hosted_number_orders/:id',
    describeRoute({
      operationId: 'retrieveMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    describeRoute({
      operationId: 'uploadFileMessagingHostedNumberOrder',
      responses: {
        '200': MessagingHostedNumberOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Upload file required for a messaging hosted number order',
      tags: ['Messaging Hosted Number'],
    }),
    validator('param', type({ id: 'string' })),
    validator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
