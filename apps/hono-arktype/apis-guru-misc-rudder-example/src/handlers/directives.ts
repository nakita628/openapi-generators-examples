import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

export const directivesHandler = new Hono()
  .get('/directives', (c) => { throw new Error('Not implemented') })
  .put('/directives', sValidator('json', DirectiveNewSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/directives/:directiveId',
    sValidator('param', type({ directiveId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId',
    sValidator('param', type({ directiveId: 'string.uuid' })),
    sValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/directives/:directiveId',
    sValidator('param', type({ directiveId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId/check',
    sValidator('param', type({ directiveId: 'string.uuid' })),
    sValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
