import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RuleConfigModelSchema, DictionarySchema } from '../components'

export const ruleConfigHandler = new Hono()
  .get('/rule_config', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/rule_config/rule_entity/', sValidator('json', DictionarySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rule_config/rule_entity/:document_id',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rule_config/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rule_config/:scope', sValidator('param', type({ scope: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rule_config/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', RuleConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
