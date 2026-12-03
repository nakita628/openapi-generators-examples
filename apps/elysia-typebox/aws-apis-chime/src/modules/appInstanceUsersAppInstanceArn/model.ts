import { t, type UnwrapSchema } from 'elysia'

export const AppInstanceUsersAppInstanceArnModel = {
  ListAppInstanceUsersQuery: t.Object({
    'app-instance-arn': t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAppInstanceUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AppInstanceUsersAppInstanceArnModel = {
  [k in keyof typeof AppInstanceUsersAppInstanceArnModel]: UnwrapSchema<
    (typeof AppInstanceUsersAppInstanceArnModel)[k]
  >
}
