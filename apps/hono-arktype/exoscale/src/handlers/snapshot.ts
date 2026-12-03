import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const snapshotHandler = new Hono()
  .post('/snapshot/:id:export', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/snapshot/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/snapshot/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/snapshot', (c) => { throw new Error('Not implemented') })
  .post(
    '/snapshot/:id:promote',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Template description'),
        'default-user?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template default user'),
        'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login in the template'),
        'password-enabled?': type('boolean').describe(
          'Enable password-based login in the template',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
