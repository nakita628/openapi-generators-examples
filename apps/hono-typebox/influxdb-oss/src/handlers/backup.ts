import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const backupHandler = new Hono()
  .get(
    '/backup/kv',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/metadata',
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'accept-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
            default: 'identity',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/shards/:shardID',
    tbValidator(
      'param',
      Type.Object({
        shardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ since: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'accept-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
            default: 'identity',
          }),
        ),
        'gzip-compression-level': Type.Optional(
          Type.Union([
            Type.Literal('none'),
            Type.Literal('default'),
            Type.Literal('speedy'),
            Type.Literal('full'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
