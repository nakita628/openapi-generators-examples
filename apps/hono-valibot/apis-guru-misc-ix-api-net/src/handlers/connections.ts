import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          state: v.string(),
          state__is_not: v.string(),
          mode: v.string(),
          mode__is_not: v.string(),
          name: v.string(),
          metro_area_network: v.string(),
          pop: v.string(),
          facility: v.string(),
          external_ref: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
