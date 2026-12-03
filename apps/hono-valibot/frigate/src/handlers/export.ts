import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ExportRecordingsBodySchema,
  ExportRecordingsCustomBodySchema,
  ExportRenameBodySchema,
} from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/:camera_name/start/:start_time/end/:end_time',
    sValidator(
      'param',
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('json', ExportRecordingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/export/:event_id/rename',
    sValidator('param', v.object({ event_id: v.string() })),
    sValidator('json', ExportRenameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/custom/:camera_name/start/:start_time/end/:end_time',
    sValidator(
      'param',
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('json', ExportRecordingsCustomBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
