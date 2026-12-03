import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ItvAssignBtTokenRequestSchema } from '../components'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bt/plans', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bt/token/assign',
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvAssignBtTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/token/validate',
    sValidator(
      'query',
      type({
        id: 'string',
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
