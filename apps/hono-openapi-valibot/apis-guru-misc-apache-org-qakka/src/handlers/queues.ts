import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const queuesHandler = new Hono()
  .get(
    '/queues',
    describeRoute({
      description: '',
      operationId: 'getListOfQueues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get list of all Queues.',
      tags: ['queues'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues',
    describeRoute({
      description: '',
      operationId: 'createQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'No Queue object posted, or name field is missing' },
      },
      summary: 'Create new queue.',
      tags: ['queues'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName',
    describeRoute({
      description: '',
      operationId: 'deleteQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Queue name or confirm flag missing.' },
      },
      summary: 'Delete Queue.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string() })),
    validator(
      'query',
      v.object({
        confirm: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/config',
    describeRoute({
      description: '',
      operationId: 'getQueueConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Queue name or confirm flag missing.' },
      },
      summary: 'Get Queue config.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    describeRoute({
      description: '',
      operationId: 'updateQueueConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'No Queue object posted, or name field is missing' },
      },
      summary: 'Update Queue configuration.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    describeRoute({
      description: '',
      operationId: 'getMessageData',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Message ID invalid' },
        '404': { description: 'Queue Message or data not found' },
      },
      summary: 'Get data associated with a Queue Message.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string(), queueMessageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    describeRoute({
      description: '',
      operationId: 'getNextMessages',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Invalid count parameter' },
      },
      summary: 'Get next Queue Messages from a Queue',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string() })),
    validator('query', v.object({ count: v.optional(v.string(), '1') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    describeRoute({
      description: '',
      operationId: 'sendMessageBinary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Send Queue Message with a binary data (blob) payload.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string() })),
    validator(
      'query',
      v.object({
        regions: v.optional(v.string()),
        delay: v.optional(v.string()),
        expiration: v.optional(v.string()),
        contentType: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    describeRoute({
      description: '',
      operationId: 'ackMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Queue Message ID invalid, or message not in-flight' },
      },
      summary: 'Acknowledge that Queue Message has been processed.',
      tags: ['queues'],
    }),
    validator('param', v.object({ queueName: v.string(), queueMessageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
