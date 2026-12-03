import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NLSearchModelCreateSchemaSchema } from '../components'

export const nlSearchModelsHandler = new Hono()
  .get('/nl_search_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/nl_search_models',
    sValidator('json', Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nl_search_models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/nl_search_models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nl_search_models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
