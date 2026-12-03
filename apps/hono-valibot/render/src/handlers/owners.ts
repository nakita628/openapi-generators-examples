import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TeamMemberRoleSchema } from '../components'

export const ownersHandler = new Hono()
  .delete(
    '/owners/:ownerId/members/:userId',
    sValidator(
      'param',
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owners/:ownerId/members/:userId',
    sValidator(
      'param',
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
      }),
    ),
    sValidator('json', v.object({ role: TeamMemberRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners',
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
        email: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
  .get('/owners/:ownerId', sValidator('param', v.object({ ownerId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/owners/:ownerId/members',
    sValidator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId/audit-logs',
    sValidator('param', v.object({ ownerId: v.string() })),
    sValidator(
      'query',
      v.object({
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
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
