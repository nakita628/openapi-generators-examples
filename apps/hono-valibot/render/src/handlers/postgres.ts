import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RegionSchema, PostgresPOSTInputSchema, PostgresPATCHInputSchema } from '../components'

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionSchema),
          ),
        ),
        suspended: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['suspended', 'not_suspended'])),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeReplicas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        cursor: v.optional(v.string()),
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
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/postgres', sValidator('json', PostgresPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/postgres/:postgresId',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/postgres/:postgresId',
    sValidator('param', v.object({ postgresId: v.string() })),
    sValidator('json', PostgresPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/connection-info',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/recovery',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/recovery',
    sValidator('param', v.object({ postgresId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          restoreName: v.pipe(v.string(), v.description('Name of the new database.')),
          restoreTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
            ),
          ),
          datadogApiKey: v.pipe(
            v.string(),
            v.description(
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
            ),
          ),
          datadogSite: v.pipe(
            v.string(),
            v.description(
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
            ),
          ),
          plan: v.pipe(
            v.string(),
            v.description(
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
            ),
          ),
          environmentId: v.pipe(
            v.string(),
            v.description(
              'The environment to create the new database in. Defaults to the environment of the original database.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/suspend',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/resume',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/restart',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/failover',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/export',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/export',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/credentials',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/credentials',
    sValidator('param', v.object({ postgresId: v.string() })),
    sValidator(
      'json',
      v.object({ username: v.pipe(v.string(), v.description('Name of the new user.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    sValidator('param', v.object({ postgresId: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/processes',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    sValidator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
