import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ResourceNameSchema, TagSchema } from '../components'

export const actionPutCompositeAlarmHandler = new Hono()
  .get(
    '/#Action=PutCompositeAlarm',
    tbValidator(
      'query',
      Type.Object({
        ActionsEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        AlarmActions: Type.Optional(Type.Array(ResourceNameSchema, { maxItems: 5 })),
        AlarmDescription: Type.Optional(Type.String({ minLength: 0, maxLength: 1024 })),
        AlarmName: Type.String({ minLength: 1, maxLength: 255 }),
        AlarmRule: Type.String({ minLength: 1, maxLength: 10240 }),
        InsufficientDataActions: Type.Optional(Type.Array(ResourceNameSchema, { maxItems: 5 })),
        OKActions: Type.Optional(Type.Array(ResourceNameSchema, { maxItems: 5 })),
        Tags: Type.Optional(Type.Array(TagSchema)),
        ActionsSuppressor: Type.Optional(Type.String({ minLength: 1, maxLength: 1600 })),
        ActionsSuppressorWaitPeriod: Type.Optional(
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
        ActionsSuppressorExtensionPeriod: Type.Optional(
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
        Action: Type.Literal('PutCompositeAlarm'),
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
    '/#Action=PutCompositeAlarm',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('PutCompositeAlarm'),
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
