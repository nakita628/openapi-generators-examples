import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    tbValidator('query', Type.Object({ camera_name: Type.String(), name: Type.String() })),
    tbValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    tbValidator('param', Type.Object({ camera_name: Type.String(), name: Type.String() })),
    tbValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    tbValidator('param', Type.Object({ camera_name: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
