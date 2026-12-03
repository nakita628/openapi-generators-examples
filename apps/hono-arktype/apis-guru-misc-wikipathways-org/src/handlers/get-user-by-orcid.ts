import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getUserByOrcidHandler = new Hono().get(
  '/getUserByOrcid',
  sValidator(
    'query',
    type({ orcid: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
