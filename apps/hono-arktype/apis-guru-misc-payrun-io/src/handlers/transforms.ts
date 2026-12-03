import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransformDefinitionSchema } from '../components'

export const transformsHandler = new Hono()
  .get(
    '/Transforms',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Transforms',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
