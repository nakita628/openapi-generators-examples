import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  tbValidator(
    'query',
    Type.Object({ license: Type.String(), firstname: Type.String(), lastname: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
