import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('form', UploadFileMessagingHostedNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
