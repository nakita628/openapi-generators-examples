import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

export const directivesHandler = new Hono()
  .get('/directives', (c) => { throw new Error('Not implemented') })
  .put('/directives', tbValidator('json', DirectiveNewSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/directives/:directiveId',
    tbValidator(
      'param',
      Type.Object({
        directiveId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId',
    tbValidator(
      'param',
      Type.Object({
        directiveId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    tbValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/directives/:directiveId',
    tbValidator(
      'param',
      Type.Object({
        directiveId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId/check',
    tbValidator(
      'param',
      Type.Object({
        directiveId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    tbValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
