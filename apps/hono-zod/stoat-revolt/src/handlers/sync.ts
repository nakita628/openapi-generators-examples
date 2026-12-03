import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OptionsFetchSettingsSchema } from '../components'

export const syncHandler = new Hono()
  .post('/sync/settings/fetch', sValidator('json', OptionsFetchSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sync/settings/set',
    sValidator(
      'query',
      z.object({
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sync/unreads', (c) => { throw new Error('Not implemented') })
