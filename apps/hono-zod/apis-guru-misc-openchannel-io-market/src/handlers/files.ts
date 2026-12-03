import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesHandler = new Hono()
  .get(
    '/files',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    sValidator(
      'query',
      z.object({ isPrivate: z.stringbool().exactOptional(), hash: z.string().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'The file to be uploaded' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/byIdOrUrl', sValidator('query', z.object({ fileIdOrUrl: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/download',
    sValidator(
      'query',
      z.object({
        fileId: z.string(),
        validSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/url',
    sValidator('query', z.object({ url: z.string(), isPrivate: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
