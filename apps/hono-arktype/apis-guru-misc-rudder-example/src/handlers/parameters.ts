import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

export const parametersHandler = new Hono()
  .get('/parameters', (c) => { throw new Error('Not implemented') })
  .put('/parameters', sValidator('json', ParameterSchema), (c) => { throw new Error('Not implemented') })
  .get('/parameters/:parameterId', sValidator('param', type({ parameterId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/parameters/:parameterId', sValidator('param', type({ parameterId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/parameters/:parameterId',
    sValidator('param', type({ parameterId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
