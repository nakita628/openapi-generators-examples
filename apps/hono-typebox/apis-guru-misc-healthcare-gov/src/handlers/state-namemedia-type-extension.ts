import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  tbValidator(
    'param',
    Type.Object({ mediaTypeExtension: Type.Literal('.json'), stateName: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
