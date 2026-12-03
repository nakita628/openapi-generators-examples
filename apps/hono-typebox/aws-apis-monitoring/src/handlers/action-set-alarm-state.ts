import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionSetAlarmStateHandler = new Hono()
  .get(
    '/#Action=SetAlarmState',
    tbValidator(
      'query',
      Type.Object({
        AlarmName: Type.String({ minLength: 1, maxLength: 255 }),
        StateValue: Type.Union([
          Type.Literal('OK'),
          Type.Literal('ALARM'),
          Type.Literal('INSUFFICIENT_DATA'),
        ]),
        StateReason: Type.String({ minLength: 0, maxLength: 1023 }),
        StateReasonData: Type.Optional(Type.String({ minLength: 0, maxLength: 4000 })),
        Action: Type.Literal('SetAlarmState'),
        Version: Type.Literal('2010-08-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetAlarmState',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('SetAlarmState'), Version: Type.Literal('2010-08-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
