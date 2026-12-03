import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NLSearchModelCreateSchemaSchema } from '../components'

export const nlSearchModelsHandler = new Hono()
  .get('/nl_search_models', (c) => { throw new Error('Not implemented') })
  .post('/nl_search_models', tbValidator('json', NLSearchModelCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/nl_search_models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/nl_search_models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('json', NLSearchModelCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nl_search_models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
