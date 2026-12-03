import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configHandler = new Hono().get(
  '/config',
  sValidator(
    'query',
    v.partial(v.object({ pid: v.pipe(v.string(), v.metadata({ examples: [21307] })) })),
  ),
  sValidator(
    'header',
    v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
