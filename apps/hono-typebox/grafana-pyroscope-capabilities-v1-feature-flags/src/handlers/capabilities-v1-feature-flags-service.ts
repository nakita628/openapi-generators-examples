import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  ConnectProtocolVersionSchema,
} from '../components'

export const capabilitiesV1FeatureFlagsServiceHandler = new Hono().post(
  '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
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
  tbValidator('json', CapabilitiesV1GetFeatureFlagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
