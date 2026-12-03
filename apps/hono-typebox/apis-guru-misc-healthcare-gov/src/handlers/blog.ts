import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const blogHandler = new Hono().get(
  '/blog/:pageName:mediaTypeExtension',
  tbValidator(
    'param',
    Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
