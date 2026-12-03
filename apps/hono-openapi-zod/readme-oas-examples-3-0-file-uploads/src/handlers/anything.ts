import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        filename: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .exactOptional(),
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
      z.object({
        orderId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        documentFile: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
