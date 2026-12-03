import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const channelsScopeAppInstanceUserModeratedChannelsHandler = new Hono().get(
  '/channels#scope=app-instance-user-moderated-channels',
  tbValidator(
    'query',
    Type.Object({
      'app-instance-user-arn': Type.Optional(
        Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
        }),
      ),
      'max-results': Type.Optional(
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
            (value) => Number(value) <= 50,
            () => 'must be <= 50',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'next-token': Type.Optional(Type.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
      scope: Type.Literal('app-instance-user-moderated-channels'),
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
      'x-amz-chime-bearer': Type.Optional(
        Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
