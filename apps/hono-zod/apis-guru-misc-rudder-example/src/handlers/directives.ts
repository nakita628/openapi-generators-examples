import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

export const directivesHandler = new Hono()
  .get('/directives', (c) => { throw new Error('Not implemented') })
  .put('/directives', sValidator('json', DirectiveNewSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/directives/:directiveId',
    sValidator(
      'param',
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId',
    sValidator(
      'param',
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    sValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/directives/:directiveId',
    sValidator(
      'param',
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId/check',
    sValidator(
      'param',
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    sValidator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
