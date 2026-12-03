import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const activitiesHandler = new Hono().get(
  '/activities',
  tbValidator(
    'query',
    Type.Object({
      alt: Type.Optional(Type.Literal('json')),
      fields: Type.Optional(Type.String()),
      key: Type.Optional(Type.String()),
      oauth_token: Type.Optional(Type.String()),
      prettyPrint: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      quotaUser: Type.Optional(Type.String()),
      userIp: Type.Optional(Type.String()),
      'drive.ancestorId': Type.Optional(Type.String()),
      'drive.fileId': Type.Optional(Type.String()),
      groupingStrategy: Type.Optional(Type.Union([Type.Literal('driveUi'), Type.Literal('none')])),
      pageSize: Type.Optional(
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
      pageToken: Type.Optional(Type.String()),
      source: Type.Optional(Type.String()),
      userId: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
