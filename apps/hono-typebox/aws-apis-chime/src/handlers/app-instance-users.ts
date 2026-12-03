import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const appInstanceUsersHandler = new Hono()
  .post(
    '/app-instance-users',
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
        AppInstanceArn: Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
          description: 'The ARN of the <code>AppInstance</code> request.',
        }),
        AppInstanceUserId: Type.String({
          pattern: '[A-Za-z0-9]([A-Za-z0-9\\:\\-\\_\\.\\@]{0,62}[A-Za-z0-9])?',
          minLength: 1,
          maxLength: 64,
          description: 'The user ID of the <code>AppInstance</code>.',
        }),
        Name: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 100,
          description: "The user's name.",
        }),
        Metadata: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 0,
            maxLength: 1024,
            description: "The request's metadata. Limited to a 1KB string in UTF-8.",
          }),
        ),
        ClientRequestToken: Type.String({
          pattern: '[-_a-zA-Z0-9]*',
          minLength: 2,
          maxLength: 64,
          description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'Tags assigned to the <code>AppInstanceUser</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instance-users/:appInstanceUserArn',
    tbValidator(
      'param',
      Type.Object({
        appInstanceUserArn: Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
        }),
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
  .put(
    '/app-instance-users/:appInstanceUserArn',
    tbValidator(
      'param',
      Type.Object({
        appInstanceUserArn: Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
        }),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 100,
          description: 'The name of the <code>AppInstanceUser</code>.',
        }),
        Metadata: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 0,
            maxLength: 1024,
            description: 'The metadata of the <code>AppInstanceUser</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app-instance-users/:appInstanceUserArn',
    tbValidator(
      'param',
      Type.Object({
        appInstanceUserArn: Type.String({
          pattern:
            'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
          minLength: 5,
          maxLength: 1600,
        }),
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
