import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    sValidator('query', type({ camera_name: 'string', name: 'string' })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', type({ camera_name: 'string', name: 'string' })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', type({ camera_name: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
