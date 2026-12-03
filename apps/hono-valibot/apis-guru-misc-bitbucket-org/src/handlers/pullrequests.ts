import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  sValidator('param', v.object({ selected_user: v.string() })),
  sValidator(
    'query',
    v.partial(v.object({ state: v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
