import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  ExIdSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .get(
    '/uploads',
    sValidator('query', z.object({ campaignId: CmpIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/uploads', sValidator('json', UploadWritableSchema), (c) => { throw new Error('Not implemented') })
  .get('/uploads/:upl_id', sValidator('param', z.object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/uploads/:upl_id', sValidator('param', z.object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/uploads/:upl_id',
    sValidator('param', z.object({ upl_id: UplIdSchema })),
    sValidator('json', UploadUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    sValidator('param', z.object({ upl_id: UplIdSchema })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    sValidator('param', z.object({ upl_id: UplIdSchema })),
    sValidator(
      'json',
      z.object({ type: z.enum(['all', 'failures', 'successes']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    sValidator('param', z.object({ upl_id: UplIdSchema })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    sValidator('param', z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
