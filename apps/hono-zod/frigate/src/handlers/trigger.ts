import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    sValidator('query', z.object({ camera_name: z.string(), name: z.string() })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', z.object({ camera_name: z.string(), name: z.string() })),
    sValidator('json', TriggerEmbeddingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    sValidator('param', z.object({ camera_name: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
