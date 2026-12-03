import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectProtocolVersionSchema, QueryV1InvokeRequestSchema } from '../components'

export const queryV1QueryBackendServiceHandler = new Hono().post(
  '/query.v1.QueryBackendService/Invoke',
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
  tbValidator('json', QueryV1InvokeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
