import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SuppressionGroupRequestBaseSchema, SuppressionsRequestSchema } from '../components'

export const asmHandler = new Hono()
  .get(
    '/asm/groups',
    sValidator(
      'query',
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SuppressionGroupRequestBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/asm/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SuppressionGroupRequestBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id/suppressions',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions/search',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id/suppressions/:email',
    sValidator('param', type({ group_id: 'string', email: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/asm/suppressions', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/asm/suppressions/global',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/global/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/suppressions/global/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
