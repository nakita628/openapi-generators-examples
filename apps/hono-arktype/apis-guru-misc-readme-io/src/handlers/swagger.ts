import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    sValidator('form', type({ 'swagger?': type('File').describe('Swagger file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('form', type({ 'swagger?': type('File').describe('Swagger file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/swagger/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
