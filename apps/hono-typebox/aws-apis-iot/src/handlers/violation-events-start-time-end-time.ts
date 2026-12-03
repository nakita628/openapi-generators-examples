import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const violationEventsStartTimeEndTimeHandler = new Hono().get(
  '/violation-events#startTime&endTime',
  tbValidator(
    'query',
    Type.Object({
      startTime: Type.String({ format: 'date-time' }),
      endTime: Type.String({ format: 'date-time' }),
      thingName: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      securityProfileName: Type.Optional(
        Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      ),
      behaviorCriteriaType: Type.Optional(
        Type.Union([
          Type.Literal('STATIC'),
          Type.Literal('STATISTICAL'),
          Type.Literal('MACHINE_LEARNING'),
        ]),
      ),
      listSuppressedAlerts: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      verificationState: Type.Optional(
        Type.Union([
          Type.Literal('FALSE_POSITIVE'),
          Type.Literal('BENIGN_POSITIVE'),
          Type.Literal('TRUE_POSITIVE'),
          Type.Literal('UNKNOWN'),
        ]),
      ),
      nextToken: Type.Optional(Type.String()),
      maxResults: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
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
