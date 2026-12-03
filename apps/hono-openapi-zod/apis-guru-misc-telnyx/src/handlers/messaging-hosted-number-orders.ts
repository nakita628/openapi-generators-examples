import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
