import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything',
    sValidator(
      'header',
      v.partial(
        v.object({
          content: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  stock: v.partial(
                    v.object({
                      test_param: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(SalesLineSchema),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything', sValidator('json', v.partial(v.object({ circular: OffsetSchema }))), (c) => { throw new Error('Not implemented') })
