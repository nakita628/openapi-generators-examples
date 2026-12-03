import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PolicyCreateRequestSchema, PolicyUpdateRequestSchema } from '../components'

export const policiesHandler = new Hono()
  .get('/policies/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/policies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/policies/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/policies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          group_id: v.string(),
          resource_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies', sValidator('json', PolicyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
