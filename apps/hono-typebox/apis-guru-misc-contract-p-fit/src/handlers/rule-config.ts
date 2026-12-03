import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RuleConfigModelSchema, DictionarySchema } from '../components'

export const ruleConfigHandler = new Hono()
  .get(
    '/rule_config',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rule_config/rule_entity/', tbValidator('json', DictionarySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rule_config/rule_entity/:document_id',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rule_config/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rule_config/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rule_config/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', RuleConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
