import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  tbValidator(
    'param',
    Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
