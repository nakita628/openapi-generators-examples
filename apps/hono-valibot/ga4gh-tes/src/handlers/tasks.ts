import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TesStateSchema, TesTaskSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      v.object({
        name_prefix: v.optional(v.string()),
        state: v.optional(TesStateSchema),
        tag_key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tag_value: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        page_token: v.optional(v.string()),
        view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks', sValidator('json', TesTaskSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/:id:cancel', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
