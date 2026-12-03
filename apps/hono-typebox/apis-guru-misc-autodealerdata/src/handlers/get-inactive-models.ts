import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getInactiveModelsHandler = new Hono().get(
  '/getInactiveModels',
  tbValidator('query', Type.Object({ jwt: Type.String(), brandName: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
