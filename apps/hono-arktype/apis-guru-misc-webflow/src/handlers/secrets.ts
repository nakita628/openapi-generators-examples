import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchSecretIdSchema, PostSecretsSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostSecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/secrets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete('/secrets/:secretId', sValidator('param', type({ secretId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/secrets/:secretId',
    sValidator('param', type({ secretId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/:secretId',
    sValidator('param', type({ secretId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchSecretIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
