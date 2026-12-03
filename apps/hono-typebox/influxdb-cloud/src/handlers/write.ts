import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  tbValidator(
    'query',
    Type.Object({
      org: Type.String({ description: 'The organization name or ID.' }),
      orgID: Type.Optional(Type.String()),
      bucket: Type.String({ description: 'The bucket name or ID.' }),
      precision: Type.Optional(WritePrecisionSchema),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'zap-trace-span': Type.Optional(Type.String()),
      'content-encoding': Type.Optional(
        Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
          description:
            'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
          default: 'identity',
        }),
      ),
      'content-type': Type.Optional(
        Type.Union([Type.Literal('text/plain'), Type.Literal('text/plain; charset=utf-8')], {
          description:
            '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
          default: 'text/plain; charset=utf-8',
        }),
      ),
      'content-length': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      accept: Type.Optional(
        Type.Literal('application/json', {
          description: 'Error content type.',
          default: 'application/json',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
