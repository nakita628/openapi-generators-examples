import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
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
      month: Type.Integer({
        minimum: 1,
        maximum: 12,
        description: 'The month being requested, with a value of 1-12.',
      }),
      year: Type.Integer({
        minimum: 2018,
        maximum: 3000,
        description: 'The year being requested, in the format of YYYY.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
