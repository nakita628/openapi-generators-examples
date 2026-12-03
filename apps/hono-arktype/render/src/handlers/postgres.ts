import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegionSchema, PostgresPOSTInputSchema, PostgresPATCHInputSchema } from '../components'

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'suspended?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suspended' | 'not_suspended'").array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environmentId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/postgres', sValidator('json', PostgresPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/postgres/:postgresId', sValidator('param', type({ postgresId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/postgres/:postgresId', sValidator('param', type({ postgresId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/postgres/:postgresId',
    sValidator('param', type({ postgresId: 'string' })),
    sValidator('json', PostgresPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/connection-info',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/recovery',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/recovery',
    sValidator('param', type({ postgresId: 'string' })),
    sValidator(
      'json',
      type({
        'restoreName?': type('string').describe('Name of the new database.'),
        'restoreTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
        ),
        'datadogApiKey?': type('string').describe(
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
        ),
        'datadogSite?': type('string').describe(
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
        ),
        'plan?': type('string').describe(
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
        ),
        'environmentId?': type('string').describe(
          'The environment to create the new database in. Defaults to the environment of the original database.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/suspend',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/resume',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/restart',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/failover',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/export',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/export',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/credentials',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/credentials',
    sValidator('param', type({ postgresId: 'string' })),
    sValidator('json', type({ username: type('string').describe('Name of the new user.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    sValidator('param', type({ postgresId: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/processes',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    sValidator('param', type({ postgresId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
