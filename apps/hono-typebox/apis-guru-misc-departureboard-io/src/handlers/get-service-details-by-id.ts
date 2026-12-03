import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  tbValidator('param', Type.Object({ serviceID: Type.String() })),
  tbValidator('query', Type.Object({ apiKey: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
