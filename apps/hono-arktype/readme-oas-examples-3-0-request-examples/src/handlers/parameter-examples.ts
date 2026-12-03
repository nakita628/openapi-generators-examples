import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    sValidator('param', type({ param1: 'string', param2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    sValidator('param', type({ param1: 'string', param2: 'string' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    sValidator('param', type({ param1: 'string', param2: 'string' })),
    sValidator('query', type({ 'param3?': 'string', 'param4?': 'string' })),
    sValidator('header', type({ param5: 'string', 'param6?': 'string' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
