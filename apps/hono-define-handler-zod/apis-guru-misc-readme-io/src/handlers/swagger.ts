import { Hono } from 'hono'
import { postSwaggerHandler, putSwaggerIdHandler, deleteSwaggerIdHandler } from '../routes'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    postSwaggerHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/swagger/:id',
    putSwaggerIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/swagger/:id',
    deleteSwaggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
