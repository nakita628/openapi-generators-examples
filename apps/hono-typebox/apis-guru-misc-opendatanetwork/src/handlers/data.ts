import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    tbValidator(
      'query',
      Type.Object({ entity_id: Type.String(), app_token: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/constraint/:variable',
    tbValidator('param', Type.Object({ variable: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        entity_id: Type.String(),
        constraint: Type.String(),
        app_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/map/new',
    tbValidator(
      'query',
      Type.Object({
        variable: Type.String(),
        entity_id: Type.String(),
        constraint: Type.Optional(Type.String()),
        app_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/values',
    tbValidator(
      'query',
      Type.Object({
        variable: Type.String(),
        entity_id: Type.Optional(Type.String()),
        forecast: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        describe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        format: Type.Optional(Type.Literal('google')),
        app_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
