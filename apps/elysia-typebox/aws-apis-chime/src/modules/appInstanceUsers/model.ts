import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const AppInstanceUsersModel = {
  CreateAppInstanceUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppInstanceUserBody: t.Object({
    AppInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the <code>AppInstance</code> request.',
    }),
    AppInstanceUserId: t.String({
      pattern: '[A-Za-z0-9]([A-Za-z0-9\\:\\-\\_\\.\\@]{0,62}[A-Za-z0-9])?',
      minLength: 1,
      maxLength: 64,
      description: 'The user ID of the <code>AppInstance</code>.',
    }),
    Name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 100,
      description: "The user's name.",
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: "The request's metadata. Limited to a 1KB string in UTF-8.",
      }),
    ),
    ClientRequestToken: t.String({
      pattern: '[-_a-zA-Z0-9]*',
      minLength: 2,
      maxLength: 64,
      description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Tags assigned to the <code>AppInstanceUser</code>.',
      }),
    ),
  }),
  DescribeAppInstanceUserParams: t.Object({
    appInstanceUserArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeAppInstanceUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppInstanceUserParams: t.Object({
    appInstanceUserArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  UpdateAppInstanceUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppInstanceUserBody: t.Object({
    Name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 100,
      description: 'The name of the <code>AppInstanceUser</code>.',
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The metadata of the <code>AppInstanceUser</code>.',
      }),
    ),
  }),
  DeleteAppInstanceUserParams: t.Object({
    appInstanceUserArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteAppInstanceUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AppInstanceUsersModel = {
  [k in keyof typeof AppInstanceUsersModel]: UnwrapSchema<(typeof AppInstanceUsersModel)[k]>
}
