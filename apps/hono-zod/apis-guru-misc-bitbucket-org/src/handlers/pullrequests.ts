import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  sValidator('param', z.object({ selected_user: z.string() })),
  sValidator(
    'query',
    z.object({ state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
