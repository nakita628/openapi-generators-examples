import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchSecretIdSchema, PostSecretsSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostSecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/secrets', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/secrets/:secretId',
    tbValidator('param', Type.Object({ secretId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/secrets/:secretId',
    tbValidator('param', Type.Object({ secretId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/:secretId',
    tbValidator('param', Type.Object({ secretId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchSecretIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
