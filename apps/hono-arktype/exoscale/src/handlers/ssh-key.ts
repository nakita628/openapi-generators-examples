import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sshKeyHandler = new Hono()
  .get('/ssh-key/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/ssh-key/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ssh-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/ssh-key',
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .describe('SSH key name'),
        'public-key': type('string').describe('Public key value'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
