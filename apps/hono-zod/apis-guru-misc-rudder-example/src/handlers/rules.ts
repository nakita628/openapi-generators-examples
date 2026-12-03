import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/categories/:ruleCategoryId',
    sValidator(
      'param',
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    ),
    sValidator('json', RuleCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/categories/:ruleCategoryId',
    sValidator(
      'param',
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator('json', RuleWithCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
