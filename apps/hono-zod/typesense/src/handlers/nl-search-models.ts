import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NLSearchModelCreateSchemaSchema } from '../components'

export const nlSearchModelsHandler = new Hono()
  .get('/nl_search_models', (c) => { throw new Error('Not implemented') })
  .post('/nl_search_models', sValidator('json', NLSearchModelCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/nl_search_models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/nl_search_models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('json', NLSearchModelCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nl_search_models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
