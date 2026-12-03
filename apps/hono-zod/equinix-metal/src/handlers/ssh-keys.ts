import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SSHKeyCreateInputSchema, SSHKeyInputSchema } from '../components'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SSHKeyCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ssh-keys/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SSHKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ssh-keys/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
