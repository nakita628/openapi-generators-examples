import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    sValidator('query', v.object({ camera_name: v.string(), name: v.string() })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', v.object({ camera_name: v.string(), name: v.string() })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', v.object({ camera_name: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
