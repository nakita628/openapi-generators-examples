import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DiffSchema, SchemaSchema } from '../components'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    tbValidator(
      'query',
      Type.Object({
        export: Type.Optional(
          Type.Union([
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('yaml'),
          ]),
        ),
        includeCollections: Type.Optional(Type.Array(Type.String())),
        excludeCollections: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    tbValidator('json', Type.Object({ data: Type.Optional(DiffSchema) })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mode: Type.Optional(
          Type.Union([Type.Literal('merge'), Type.Literal('mirror')], { default: 'mirror' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(SchemaSchema) })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
