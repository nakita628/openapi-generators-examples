import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bucketNotificationHandler = new Hono()
  .get(
    '/:Bucket#notification',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ notification: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#notification',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ notification: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-skip-destination-validation': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
