import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const unarchiveWaveHandler = new Hono().post(
  '/UnarchiveWave',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      waveID: Type.String({
        pattern: '^wave-[0-9a-zA-Z]{17}$',
        minLength: 22,
        maxLength: 22,
        description: 'Wave ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
