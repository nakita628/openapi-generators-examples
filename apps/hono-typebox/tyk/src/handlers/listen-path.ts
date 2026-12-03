import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BatchRequestStructureSchema } from '../components'

export const listenPathHandler = new Hono().post(
  '/:listen_path/tyk/batch',
  tbValidator('param', Type.Object({ listen_path: Type.String() })),
  tbValidator('json', BatchRequestStructureSchema),
  (c) => { throw new Error('Not implemented') },
)
