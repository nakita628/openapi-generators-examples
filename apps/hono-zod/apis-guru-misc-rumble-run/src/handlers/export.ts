import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.csv',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.json',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.nmap.xml',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/assets.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/assets.servicenow.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/assets/sync/created/assets.json',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        since: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        since: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.csv',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.json',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/services.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/sites.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/sites.json',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.csv',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.json',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
