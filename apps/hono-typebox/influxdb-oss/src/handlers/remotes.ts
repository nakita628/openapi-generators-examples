import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
} from '../components'

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    tbValidator(
      'query',
      Type.Object({
        orgID: Type.String(),
        name: Type.Optional(Type.String()),
        remoteURL: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/remotes', tbValidator('json', RemoteConnectionCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/remotes/:remoteID',
    tbValidator('param', Type.Object({ remoteID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remotes/:remoteID',
    tbValidator('param', Type.Object({ remoteID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remotes/:remoteID',
    tbValidator('param', Type.Object({ remoteID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', RemoteConnectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
