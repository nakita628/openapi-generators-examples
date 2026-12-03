import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getCurationTagsByNameHandler = new Hono().get(
  '/getCurationTagsByName',
  sValidator(
    'query',
    type({ tagName: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
