import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AttachmentPublicSchema,
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  GenericErrorResponse,
} from '../components'

export const attachmentPublicHandler = new Hono()
  .post(
    '/attachment-public',
    describeRoute({
      description:
        'Create a new public attachment. Create a POST request with a payload that contains a binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg, or image/png) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      operationId: 'CREATE_AttachmentPublic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentPublicCreateSchema) } },
          description:
            'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['attachment-public'],
    }),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', AttachmentPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachment-public/:attachment-publicUUID/content',
    describeRoute({
      description: 'Get the raw content of a specific attachment.',
      operationId: 'List_all_Content_for_AttachmentPublic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(AttachmentPublicContentListingSchema).array()),
            },
          },
          description:
            'Fetch the raw content of a public attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['content'],
    }),
    validator('param', type({ 'attachment-publicUUID': 'string' })),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachment-public/:itemId',
    describeRoute({
      description:
        "Get a specific attachment's metadata through its UUID. The Content-Type header of the response will describe the MIME type of the attachment file.",
      operationId: 'READ_AttachmentPublic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentPublicReadSchema) } },
          description:
            'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['attachment-public'],
    }),
    validator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
