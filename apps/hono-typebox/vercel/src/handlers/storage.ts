import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const storageHandler = new Hono()
  .get(
    '/storage/stores/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'skip-metadata': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'include-guides': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/stores/blob',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 70 }),
        region: Type.Optional(
          Type.Union([
            Type.Literal('arn1'),
            Type.Literal('bom1'),
            Type.Literal('cdg1'),
            Type.Literal('cle1'),
            Type.Literal('cpt1'),
            Type.Literal('dub1'),
            Type.Literal('dxb1'),
            Type.Literal('fra1'),
            Type.Literal('gru1'),
            Type.Literal('hkg1'),
            Type.Literal('hnd1'),
            Type.Literal('iad1'),
            Type.Literal('icn1'),
            Type.Literal('kix1'),
            Type.Literal('lhr1'),
            Type.Literal('pdx1'),
            Type.Literal('sfo1'),
            Type.Literal('sin1'),
            Type.Literal('syd1'),
            Type.Literal('yul1'),
          ]),
        ),
        access: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private')], { default: 'public' }),
        ),
        projectId: Type.Optional(Type.String({ maxLength: 50 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/stores/blob/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
