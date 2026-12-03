import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIdSchema } from '../components'

export const pitHandler = new Hono().delete(
  '/_pit',
  tbValidator('json', Type.Object({ id: TypesIdSchema })),
  (c) => { throw new Error('Not implemented') },
)
