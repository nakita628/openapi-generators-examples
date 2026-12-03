import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  RuleCategorySchema,
  RuleCategoryUpdateSchema,
  RuleNewSchema,
  RuleWithCategorySchema,
} from '../components'

export const rulesHandler = new Hono()
  .get('/rules', (c) => { throw new Error('Not implemented') })
  .put('/rules', tbValidator('json', RuleNewSchema), (c) => { throw new Error('Not implemented') })
  .put('/rules/categories', tbValidator('json', RuleCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/categories/:ruleCategoryId',
    tbValidator(
      'param',
      Type.Object({
        ruleCategoryId: Type.String({
          format: 'uuid',
          description: 'Rule category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/categories/:ruleCategoryId',
    tbValidator(
      'param',
      Type.Object({
        ruleCategoryId: Type.String({
          format: 'uuid',
          description: 'Rule category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      }),
    ),
    tbValidator('json', RuleCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/categories/:ruleCategoryId',
    tbValidator(
      'param',
      Type.Object({
        ruleCategoryId: Type.String({
          format: 'uuid',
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
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    tbValidator('json', RuleWithCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
