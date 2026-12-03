import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    tbValidator(
      'query',
      Type.Object({
        redirectUrl: Type.Optional(Type.String()),
        workspaceId: Type.String(),
        typebotId: Type.Optional(Type.String()),
        blockId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    tbValidator('query', Type.Object({ code: Type.String(), state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
