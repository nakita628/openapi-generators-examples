import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const snapshotsHandler = new Hono()
  .get('/snapshots', (c) => { throw new Error('Not implemented') })
  .post(
    '/snapshots',
    sValidator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:snapshot_name',
    sValidator('param', v.object({ snapshot_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:snapshot_name',
    sValidator('param', v.object({ snapshot_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
