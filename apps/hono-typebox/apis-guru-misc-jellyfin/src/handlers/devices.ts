import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DeviceOptionsSchema } from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    tbValidator(
      'query',
      Type.Object({
        supportsSync: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        userId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    tbValidator('query', Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    tbValidator('query', Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    tbValidator('query', Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Devices/Options',
    tbValidator('query', Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
    tbValidator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
