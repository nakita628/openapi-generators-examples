import { t } from 'elysia'

export const CreateUserResponseSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'user@example.com', description: "The user's email address" }),
    ),
    guid: t.Optional(
      t.String({
        example: 'd5e53b3a-ffc1-4436-b085-04aaed5ec861',
        description: "The user's password reset code",
      }),
    ),
  },
  {
    title: "The object that's returned when a user record is created.",
    description: "The object that's returned when a user record is created.",
  },
)

export const InvalidTokenSchema = t.Object(
  { message: t.Optional(t.String({ example: 'Login Failed' })) },
  { title: 'Invalid Token', description: 'Invalid token' },
)

export const KeyFailureSchema = t.Object(
  { message: t.Optional(t.String({ example: 'Key Failures' })) },
  { title: 'Key Failure', description: 'Key Failure' },
)

export const LoginResponseSchema = t.Object(
  {
    admin: t.Optional(
      t.Boolean({ example: false, description: 'True if this user is an admin. False otherwise' }),
    ),
    login_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The login id for this user',
      }),
    ),
    name: t.Optional(t.String({ example: 'Firstname Lastname', description: "This user's name" })),
    read_only: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if this user has permissions to write to the database. False otherwise',
      }),
    ),
    token: t.Optional(
      t.String({
        example: 'dc19b0b2-c0e3-821b-821a-d49e8c428479',
        description: 'The API key that will be used to authenticate the user.',
      }),
    ),
  },
  { title: 'Login Response', description: 'Payload of successful login' },
)

export const RequestPasswordResetResponseSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'user@example.com', description: "The user's email address" }),
    ),
    guid: t.Optional(
      t.String({
        example: 'd5e53b3a-ffc1-4436-b085-04aaed5ec861',
        description: 'The password reset code',
      }),
    ),
  },
  {
    title: 'Request Password Reset Response',
    description: 'This object contains the password reset code for the user',
  },
)

export const SigninSchema = t.Object(
  {
    dt: t.Optional(
      t.Number({
        example: 1593409124.23,
        description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
      }),
    ),
    email: t.Optional(t.String({ example: 'jqp@example.com', description: "The person's email" })),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 125, description: 'The record id' }),
    ),
    name: t.String({ example: 'John Q. Public', description: "The person's name" }),
    phone: t.String({ example: '(111)222-3333', description: "The person's phone number" }),
  },
  { title: 'Signin Object', description: 'Payload of signin object' },
)

export const SigninResponseSchema = t.Object(
  { result: t.Optional(t.Integer({ minimum: 1, maximum: 1, example: 1 })) },
  {
    title: 'Signin Response',
    description: 'Response when you successfully create a signin record',
  },
)

export const UserRecordSchema = t.Object(
  {
    admin: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'user@example.com', description: "The user's email address" }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: "The id of the user's record",
      }),
    ),
    name: t.Optional(t.String({ example: 'John Doe', description: "The user's name" })),
    read_only: t.Optional(
      t.Boolean({
        example: false,
        description: 'Not used in this version of the API. For future use.',
      }),
    ),
  },
  { title: 'A team member user record', description: 'A team member user record' },
)
