import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventRuleMinimalSchema } from '../components'

export const eventrulesHandler = new Hono()
  .get(
    '/eventrules',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventrules',
    sValidator(
      'query',
      v.partial(
        v.object({
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventrules/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/eventrules/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/eventrules/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/eventrules/run/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
