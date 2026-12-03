import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const antiAffinityGroupHandler = new Hono()
  .get('/anti-affinity-group', (c) => { throw new Error('Not implemented') })
  .post(
    '/anti-affinity-group',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/anti-affinity-group/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/anti-affinity-group/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
