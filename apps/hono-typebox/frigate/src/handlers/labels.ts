import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const labelsHandler = new Hono().get(
  '/labels',
  tbValidator('query', Type.Object({ camera: Type.Optional(Type.String({ default: '' })) })),
  (c) => { throw new Error('Not implemented') },
)
