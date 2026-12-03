import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  ExIdSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .get('/uploads', sValidator('query', v.partial(v.object({ campaignId: CmpIdSchema }))), (c) => { throw new Error('Not implemented') })
  .post('/uploads', sValidator('json', UploadWritableSchema), (c) => { throw new Error('Not implemented') })
  .get('/uploads/:upl_id', sValidator('param', v.object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/uploads/:upl_id', sValidator('param', v.object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/uploads/:upl_id',
    sValidator('param', v.object({ upl_id: UplIdSchema })),
    sValidator('json', UploadUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    sValidator('param', v.object({ upl_id: UplIdSchema })),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    sValidator('param', v.object({ upl_id: UplIdSchema })),
    sValidator('json', v.partial(v.object({ type: v.picklist(['all', 'failures', 'successes']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    sValidator('param', v.object({ upl_id: UplIdSchema })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    sValidator('param', v.object({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
