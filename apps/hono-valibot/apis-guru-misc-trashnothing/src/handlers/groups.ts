import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string()),
        latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        distance: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        country: v.optional(v.string()),
        region: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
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
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/multiple', sValidator('query', v.object({ group_ids: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/subscribe',
    sValidator(
      'form',
      v.object({
        group_ids: v.pipe(
          v.string(),
          v.description('A comma separated list of the IDs of the groups to join.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:group_id', sValidator('param', v.object({ group_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:group_id/answers',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/contact',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'form',
      v.object({
        message: v.pipe(v.string(), v.description('The body of the message.')),
        subject: v.pipe(v.string(), v.description('The subject of the message.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/unsubscribe',
    sValidator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
