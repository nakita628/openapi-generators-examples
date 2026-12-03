import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  sValidator(
    'param',
    type({ build: 'string', reference: 'string', begin: 'string', end: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
