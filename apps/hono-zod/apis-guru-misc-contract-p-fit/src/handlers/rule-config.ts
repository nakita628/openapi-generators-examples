import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RuleConfigModelSchema, DictionarySchema } from '../components'

export const ruleConfigHandler = new Hono()
  .get(
    '/rule_config',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rule_config/rule_entity/', sValidator('json', DictionarySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rule_config/rule_entity/:document_id',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', DictionarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rule_config/:scope',
    sValidator('param', z.object({ scope: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rule_config/:scope', sValidator('param', z.object({ scope: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rule_config/:scope',
    sValidator('param', z.object({ scope: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', RuleConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
