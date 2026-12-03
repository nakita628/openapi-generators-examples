import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SettingThresholdModelPatchSchema } from '../components'

export const thresholdSettingsHandler = new Hono()
  .get(
    '/threshold_settings',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/threshold_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/threshold_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/threshold_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', SettingThresholdModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
