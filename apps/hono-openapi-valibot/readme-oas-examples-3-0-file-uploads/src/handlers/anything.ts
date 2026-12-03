import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          filename: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          orderId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          documentFile: v.file(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
