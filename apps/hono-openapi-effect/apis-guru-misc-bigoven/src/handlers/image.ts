import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

export const imageHandler = new Hono().post(
  '/image/avatar',
  describeRoute({
    deprecated: false,
    operationId: 'Images_UploadUserAvatar',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
        },
        description: 'Success',
      },
      '400': { description: 'if bad request (e.g., missing parameters)' },
      '401': { description: 'if the user is unknown' },
      '415': { description: 'if unsupported media type (e.g., bad JPG)' },
    },
    summary:
      'POST: /image/avatar\r\n             \r\n            Testing with Postman (validated 11/20/2015):\r\n            1) Remove the Content-Type header; add authentication information\r\n            2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n            change the type of the input from Text to File.  Browse and choose a JPG.',
    tags: ['Images'],
  }),
  (c) => { throw new Error('Not implemented') },
)
