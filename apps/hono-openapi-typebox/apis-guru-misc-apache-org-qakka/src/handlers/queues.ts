import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queuesHandler = new Hono()
  .get(
    '/queues',
    describeRoute({
      description: '',
      operationId: 'getListOfQueues',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Queue name or confirm flag missing.' },
      },
      summary: 'Delete Queue.',
      tags: ['queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          confirm: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Queue name or confirm flag missing.' },
      },
      summary: 'Get Queue config.',
      tags: ['queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    describeRoute({
      description: '',
      operationId: 'updateQueueConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'No Queue object posted, or name field is missing' },
      },
      summary: 'Update Queue configuration.',
      tags: ['queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    describeRoute({
      description: '',
      operationId: 'getMessageData',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'Message ID invalid' },
        '404': { description: 'Queue Message or data not found' },
      },
      summary: 'Get data associated with a Queue Message.',
      tags: ['queues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ queueName: Type.String(), queueMessageId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    describeRoute({
      description: '',
      operationId: 'getNextMessages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid count parameter' },
      },
      summary: 'Get next Queue Messages from a Queue',
      tags: ['queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ count: Type.Optional(Type.String({ default: '1' })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    describeRoute({
      description: '',
      operationId: 'sendMessageBinary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Send Queue Message with a binary data (blob) payload.',
      tags: ['queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          regions: Type.Optional(Type.String()),
          delay: Type.Optional(Type.String()),
          expiration: Type.Optional(Type.String()),
          contentType: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Queue Message ID invalid, or message not in-flight' },
      },
      summary: 'Acknowledge that Queue Message has been processed.',
      tags: ['queues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ queueName: Type.String(), queueMessageId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
