import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sshKeyHandler = new Hono()
  .get('/ssh-key/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/ssh-key/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ssh-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/ssh-key',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
          v.description('SSH key name'),
        ),
        'public-key': v.pipe(v.string(), v.description('Public key value')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
