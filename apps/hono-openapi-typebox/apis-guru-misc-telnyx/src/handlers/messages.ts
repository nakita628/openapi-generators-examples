import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  GenericErrorResponseResponse,
  MessageResponseResponse,
} from '../components'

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

export const messagesHandler = new Hono()
  .post(
    '/messages',
    describeRoute({
      description:
        'Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number Pool.\n\nThis endpoint allows you to send a message with any messaging resource.\nCurrent messaging resources include: long-code, short-code, number-pool, and\nalphanumeric-sender-id.\n',
      operationId: 'createMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a message',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/long_code',
    describeRoute({
      operationId: 'createLongCodeMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a long code message',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateLongCodeMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/number_pool',
    describeRoute({
      operationId: 'createNumberPoolMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a message using number pool',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateNumberPoolMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/short_code',
    describeRoute({
      operationId: 'createShortCodeMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a short code message',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateShortCodeMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:id',
    describeRoute({
      description:
        'Note: This API endpoint can only retrieve messages that are no older than 10 days since their creation. If you require messages older than this, please generate an [MDR report.](https://developers.telnyx.com/docs/api/v1/reports/MDR-Reports)',
      operationId: 'retrieveMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a message',
      tags: ['Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
