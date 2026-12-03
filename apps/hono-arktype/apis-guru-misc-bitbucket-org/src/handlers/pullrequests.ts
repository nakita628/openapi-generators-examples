import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  sValidator('param', type({ selected_user: 'string' })),
  sValidator('query', type({ 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" })),
  (c) => { throw new Error('Not implemented') },
)
