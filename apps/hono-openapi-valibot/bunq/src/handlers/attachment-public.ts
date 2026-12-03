import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      tags: ['attachment-public'],
      summary: '',
      operationId: 'CREATE_AttachmentPublic',
      description:
        'Create a new public attachment. Create a POST request with a payload that contains a binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg, or image/png) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      responses: {
        '200': {
          description:
            'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
          content: { 'application/json': { schema: resolver(AttachmentPublicCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    validator('json', AttachmentPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachment-public/:itemId',
    describeRoute({
      tags: ['attachment-public'],
      summary: '',
      operationId: 'READ_AttachmentPublic',
      description:
        "Get a specific attachment's metadata through its UUID. The Content-Type header of the response will describe the MIME type of the attachment file.",
      responses: {
        '200': {
          description:
            'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
          content: { 'application/json': { schema: resolver(AttachmentPublicReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachment-public/:attachment-publicUUID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_AttachmentPublic',
      description: 'Get the raw content of a specific attachment.',
      responses: {
        '200': {
          description:
            'Fetch the raw content of a public attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
          content: {
            'application/json': { schema: resolver(v.array(AttachmentPublicContentListingSchema)) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator('param', v.object({ 'attachment-publicUUID': v.string() })),
    validator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
