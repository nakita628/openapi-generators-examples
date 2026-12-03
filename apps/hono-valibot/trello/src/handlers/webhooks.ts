import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrelloIDSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/',
    sValidator(
      'query',
      v.object({
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        callbackURL: v.pipe(v.string(), v.url()),
        idModel: TrelloIDSchema,
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
          callbackURL: v.pipe(v.string(), v.url()),
          idModel: TrelloIDSchema,
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:id/:field',
    sValidator(
      'param',
      v.object({
        id: TrelloIDSchema,
        field: v.picklist([
          'active',
          'callbackURL',
          'description',
          'idModel',
          'consecutiveFailures',
          'firstConsecutiveFailDate',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
