import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UsersModel = {
  PutUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutUsersBody: t.Object({
    datasetArn: t.String({
      pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
      maxLength: 256,
      description:
        'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
    }),
    users: t.Array(UserSchema, { minItems: 1, maxItems: 10, description: 'A list of user data.' }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
