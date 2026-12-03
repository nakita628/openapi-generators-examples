import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesClusterInfoTargetsSchema } from '../components'

export const infoHandler = new Hono().get(
  '/_info/:target',
  tbValidator('param', Type.Object({ target: TypesClusterInfoTargetsSchema })),
  (c) => { throw new Error('Not implemented') },
)
