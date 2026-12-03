import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectProtocolVersionSchema,
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1SetSettingsRequestSchema,
} from '../components'

export const settingsV1SettingsServiceHandler = new Hono()
  .post(
    '/settings.v1.SettingsService/Delete',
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
    tbValidator('json', SettingsV1DeleteSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Get',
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
    tbValidator('json', SettingsV1GetSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Set',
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
    tbValidator('json', SettingsV1SetSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
