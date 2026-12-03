import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ platform: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    tbValidator('query', Type.Object({ platform: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        bannerId: Type.String({
          description: 'The banner ID that you want to dismiss.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(
          Type.String({ description: 'Optional existing push token document ID to update.' }),
        ),
        type: Type.String({ description: 'The possible values are `apn` or `gcm`.' }),
        value: Type.String({ description: 'The token value.' }),
        appName: Type.String({
          description: 'The name of the application to associate the token with.',
        }),
        voipToken: Type.Optional(
          Type.String({
            description:
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
