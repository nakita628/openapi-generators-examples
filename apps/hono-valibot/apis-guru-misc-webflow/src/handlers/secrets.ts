import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchSecretIdSchema, PostSecretsSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostSecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/secrets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete('/secrets/:secretId', sValidator('param', v.object({ secretId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/secrets/:secretId',
    sValidator('param', v.object({ secretId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/:secretId',
    sValidator('param', v.object({ secretId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchSecretIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
