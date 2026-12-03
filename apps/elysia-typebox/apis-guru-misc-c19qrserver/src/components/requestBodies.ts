import { t } from 'elysia'
import { SigninSchema } from './schemas'

export const ChangePasswordPayloadRequestBodySchema = t.Object(
  {
    old_password: t.Optional(
      t.String({ example: 'hunter3', description: 'The old (current) password' }),
    ),
    password: t.Optional(t.String({ example: 'hunter4', description: 'The new password' })),
  },
  { title: 'Sample' },
)

export const CreateUserPayloadRequestBodySchema = t.Object(
  {
    admin: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description: 'The email address of the user record you want to create',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Jane Doe',
        description: 'The name of the user record you want to create',
      }),
    ),
    read_only: t.Optional(
      t.Boolean({
        example: false,
        description: 'Not used in this version of the API. For future use.',
      }),
    ),
  },
  { title: 'Sample' },
)

export const LoginPayloadRequestBodySchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'aijaz@example.org' })),
    password: t.Optional(t.String({ example: 'hunter2' })),
    source: t.Optional(t.UnionEnum(['iOS', 'android', 'web'], { default: undefined })),
  },
  { title: 'Sample' },
)

export const PasswordResetPayloadRequestBodySchema = t.Object(
  {
    guid: t.Optional(
      t.String({
        example: 'd5e53b3a-ffc1-4436-b085-04aaed5ec861',
        description: 'The password reset code',
      }),
    ),
    password: t.Optional(t.String({ example: 'hunter3', description: 'The new password' })),
  },
  { title: 'Sample' },
)

export const RequestPasswordResetPayloadRequestBodySchema = t.Object(
  {
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description: 'The user whose password you want to reset',
      }),
    ),
  },
  { title: 'Sample' },
)

export const SigninPayloadRequestBodySchema = SigninSchema
