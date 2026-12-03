import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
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
          managing_account: v.string(),
          billable: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          external_ref: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', AccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', AccountUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
