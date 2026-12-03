import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchSecretIdSchema, PostSecretsSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostSecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/secrets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete('/secrets/:secretId', sValidator('param', z.object({ secretId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/secrets/:secretId',
    sValidator('param', z.object({ secretId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/:secretId',
    sValidator('param', z.object({ secretId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchSecretIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
