import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectProtocolVersionSchema, SegmentwriterV1PushRequestSchema } from '../components'

export const segmentwriterV1SegmentWriterServiceHandler = new Hono().post(
  '/segmentwriter.v1.SegmentWriterService/Push',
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
  tbValidator('json', SegmentwriterV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
