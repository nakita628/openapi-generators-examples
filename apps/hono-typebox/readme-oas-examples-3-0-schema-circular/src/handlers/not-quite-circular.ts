import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  tbValidator('json', Type.Object({ rules: Type.Optional(ZoneRulesSchema) })),
  (c) => { throw new Error('Not implemented') },
)
