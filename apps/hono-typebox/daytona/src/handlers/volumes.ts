import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', CreateVolumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:volumeId',
    tbValidator('param', Type.Object({ volumeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeId',
    tbValidator('param', Type.Object({ volumeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/by-name/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
