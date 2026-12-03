import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RuleConfigModelSchema, DictionarySchema } from '../components'

export const ruleConfigHandler = new Hono()
  .get(
    '/rule_config',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rule_config/rule_entity/', sValidator('json', DictionarySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rule_config/rule_entity/:document_id',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rule_config/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rule_config/:scope', sValidator('param', v.object({ scope: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rule_config/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', RuleConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
