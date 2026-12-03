import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/s/:token/preview',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file: Type.Optional(Type.String({ default: '' })),
        x: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        y: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        a: Type.Optional(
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
        mimeFallback: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-nc-preview': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    tbValidator(
      'json',
      Type.Object({
        t: Type.String({ description: 'Token of the share' }),
        password: Type.Optional(
          Type.Union([
            Type.String({ description: 'Password of the share', default: null }),
            Type.Null(),
          ]),
        ),
        dir: Type.Optional(
          Type.Union([
            Type.String({ description: 'Subdirectory to get info about', default: null }),
            Type.Null(),
          ]),
        ),
        depth: Type.Optional(
          Type.Integer({ description: 'Maximum depth to get info about', default: -1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
