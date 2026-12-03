import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const anythingHandler = new Hono()
  .post(
    '/anything/image-png',
    describeRoute({
      summary: '`image/png` uploads',
      description:
        'Support for a `requestBody` with an `image/png` media type to upload a single image binary.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['image/png'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/multipart-formdata',
    describeRoute({
      summary: 'Multiple files',
      description:
        'Support for a `requestBody` with a `multipart/form-data` containing multiple files.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['multipart/form-data'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'form',
      type({
        'filename?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/multipart-formdata',
    describeRoute({
      summary: 'Single file',
      description:
        'Support for a `requestBody` with a `multipart/form-data` media type.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['multipart/form-data'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'form',
      type({
        'orderId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'documentFile?': 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
