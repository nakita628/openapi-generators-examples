import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.csv',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.json',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.nmap.xml',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/assets.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/assets.servicenow.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/assets/sync/created/assets.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.csv',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.json',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/services.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/sites.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/sites.json',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.csv',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.json',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
