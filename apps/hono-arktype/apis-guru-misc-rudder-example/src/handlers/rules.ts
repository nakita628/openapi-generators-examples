import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  RuleCategorySchema,
  RuleCategoryUpdateSchema,
  RuleNewSchema,
  RuleWithCategorySchema,
} from '../components'

export const rulesHandler = new Hono()
  .get('/rules', (c) => { throw new Error('Not implemented') })
  .put('/rules', sValidator('json', RuleNewSchema), (c) => { throw new Error('Not implemented') })
  .put('/rules/categories', sValidator('json', RuleCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/categories/:ruleCategoryId',
    sValidator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/categories/:ruleCategoryId',
    sValidator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    sValidator('json', RuleCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/categories/:ruleCategoryId',
    sValidator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/tree', (c) => { throw new Error('Not implemented') })
  .get('/rules/:ruleId', sValidator('param', type({ ruleId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string.uuid' })),
    sValidator('json', RuleWithCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rules/:ruleId', sValidator('param', type({ ruleId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
