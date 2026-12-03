import { Type, Codec, type Static } from 'typebox'

export const CreateUserResponseSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: "The user's email address", examples: ['user@example.com'] }),
    ),
    guid: Type.Optional(
      Type.String({
        description: "The user's password reset code",
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      }),
    ),
  },
  { description: "The object that's returned when a user record is created." },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Login Failed'] })) },
  { description: 'Invalid token' },
)

export type InvalidToken = Static<typeof InvalidTokenSchema>

export const KeyFailureSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Key Failures'] })) },
  { description: 'Key Failure' },
)

export type KeyFailure = Static<typeof KeyFailureSchema>

export const LoginResponseSchema = Type.Object(
  {
    admin: Type.Optional(
      Type.Boolean({
        description: 'True if this user is an admin. False otherwise',
        examples: [false],
      }),
    ),
    login_id: Type.Optional(
      Type.Integer({ description: 'The login id for this user', examples: [1] }),
    ),
    name: Type.Optional(
      Type.String({ description: "This user's name", examples: ['Firstname Lastname'] }),
    ),
    read_only: Type.Optional(
      Type.Boolean({
        description: 'True if this user has permissions to write to the database. False otherwise',
        examples: [false],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The API key that will be used to authenticate the user.',
        examples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'],
      }),
    ),
  },
  { description: 'Payload of successful login' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: "The user's email address", examples: ['user@example.com'] }),
    ),
    guid: Type.Optional(
      Type.String({
        description: 'The password reset code',
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      }),
    ),
  },
  { description: 'This object contains the password reset code for the user' },
)

export type RequestPasswordResetResponse = Static<typeof RequestPasswordResetResponseSchema>

export const SigninSchema = Type.Object(
  {
    dt: Type.Optional(
      Type.Number({
        description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
        examples: [1593409124.23],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: "The person's email", examples: ['jqp@example.com'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The record id', examples: [125] })),
    name: Type.String({ description: "The person's name", examples: ['John Q. Public'] }),
    phone: Type.String({ description: "The person's phone number", examples: ['(111)222-3333'] }),
  },
  { description: 'Payload of signin object' },
)

export type Signin = Static<typeof SigninSchema>

export const SigninResponseSchema = Type.Object(
  { result: Type.Optional(Type.Integer({ minimum: 1, maximum: 1, examples: [1] })) },
  { description: 'Response when you successfully create a signin record' },
)

export type SigninResponse = Static<typeof SigninResponseSchema>

export const UserRecordSchema = Type.Object(
  {
    admin: Type.Optional(
      Type.Boolean({
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        examples: [true],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: "The user's email address", examples: ['user@example.com'] }),
    ),
    id: Type.Optional(Type.Integer({ description: "The id of the user's record", examples: [1] })),
    name: Type.Optional(Type.String({ description: "The user's name", examples: ['John Doe'] })),
    read_only: Type.Optional(
      Type.Boolean({
        description: 'Not used in this version of the API. For future use.',
        examples: [false],
      }),
    ),
  },
  { description: 'A team member user record' },
)

export type UserRecord = Static<typeof UserRecordSchema>

export const SigninIdParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))

export const TokenHeaderSecurityScheme = {
  description: 'Token to authorize requests.',
  in: 'header',
  name: 'token',
  type: 'apiKey',
}

export const ChangePasswordPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object({
        old_password: Type.Optional(
          Type.String({ description: 'The old (current) password', examples: ['hunter3'] }),
        ),
        password: Type.Optional(
          Type.String({ description: 'The new password', examples: ['hunter4'] }),
        ),
      }),
    },
  },
  description: 'Change Password Payload',
  required: true,
}
export const CreateUserPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object({
        admin: Type.Optional(
          Type.Boolean({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          }),
        ),
        email: Type.Optional(
          Type.String({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          }),
        ),
        read_only: Type.Optional(
          Type.Boolean({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          }),
        ),
      }),
    },
  },
  description: 'Create User Payload',
  required: true,
}
export const LoginPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object({
        email: Type.Optional(Type.String({ examples: ['aijaz@example.org'] })),
        password: Type.Optional(Type.String({ examples: ['hunter2'] })),
        source: Type.Optional(
          Type.Union([Type.Literal('iOS'), Type.Literal('android'), Type.Literal('web')]),
        ),
      }),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object({
        guid: Type.Optional(
          Type.String({
            description: 'The password reset code',
            examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          }),
        ),
        password: Type.Optional(
          Type.String({ description: 'The new password', examples: ['hunter3'] }),
        ),
      }),
    },
  },
  description: 'Password Reset Payload',
  required: true,
}
export const RequestPasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object({
        email: Type.Optional(
          Type.String({
            description: 'The user whose password you want to reset',
            examples: ['user@example.com'],
          }),
        ),
      }),
    },
  },
  description: 'Request Password Reset Payload',
  required: true,
}
export const SigninPayloadRequestBody = {
  content: { 'application/json': { schema: SigninSchema } },
}

export const KeyFailureResponse = {
  content: { 'application/json': { schema: KeyFailureSchema } },
  description: 'Key Failure',
}
export const SigninResponseResponse = {
  content: { 'application/json': { schema: SigninResponseSchema } },
  description: "The response that's sent when you successfully create a signin",
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: InvalidTokenSchema } },
  description: 'Unauthorized',
}
