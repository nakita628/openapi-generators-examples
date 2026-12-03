import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getModelsHandler = new Hono().get(
  '/getModels',
  tbValidator('query', Type.Object({ jwt: Type.String(), brandName: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
