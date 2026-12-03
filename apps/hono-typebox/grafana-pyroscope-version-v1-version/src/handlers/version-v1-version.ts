import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectProtocolVersionSchema, VersionV1VersionRequestSchema } from '../components'

export const versionV1VersionHandler = new Hono().post(
  '/version.v1.Version/Version',
  tbValidator(
    'header',
    Type.Object({
      'connect-protocol-version': ConnectProtocolVersionSchema,
      'connect-timeout-ms': Type.Optional(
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
    }),
  ),
  tbValidator('json', VersionV1VersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
