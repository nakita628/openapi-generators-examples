import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentPublicSchema,
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  GenericErrorResponse,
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentPublicCreateSchema)),
            },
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AttachmentPublicSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentPublicReadSchema)),
            },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          itemId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(AttachmentPublicContentListingSchema)),
              ),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'attachment-publicUUID': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
