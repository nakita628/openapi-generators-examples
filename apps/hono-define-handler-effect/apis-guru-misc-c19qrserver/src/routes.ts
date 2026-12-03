import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CreateUserResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  guid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's password reset code",
      jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
    }),
  ),
}).annotate({ description: "The object that's returned when a user record is created." })

export type CreateUserResponse = Schema.Schema.Type<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Login Failed'] })),
}).annotate({ description: 'Invalid token' })

export type InvalidToken = Schema.Schema.Type<typeof InvalidTokenSchema>

export const KeyFailureSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Key Failures'] })),
}).annotate({ description: 'Key Failure' })

export type KeyFailure = Schema.Schema.Type<typeof KeyFailureSchema>

export const LoginResponseSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this user is an admin. False otherwise',
      jsonSchemaExamples: [false],
    }),
  ),
  login_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The login id for this user',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "This user's name",
      jsonSchemaExamples: ['Firstname Lastname'],
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this user has permissions to write to the database. False otherwise',
      jsonSchemaExamples: [false],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API key that will be used to authenticate the user.',
      jsonSchemaExamples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'],
    }),
  ),
}).annotate({ description: 'Payload of successful login' })

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  guid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The password reset code',
      jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
    }),
  ),
}).annotate({ description: 'This object contains the password reset code for the user' })

export type RequestPasswordResetResponse = Schema.Schema.Type<
  typeof RequestPasswordResetResponseSchema
>

export const SigninSchema = Schema.Struct({
  dt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
      jsonSchemaExamples: [1593409124.23],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's email",
      jsonSchemaExamples: ['jqp@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The record id',
      jsonSchemaExamples: [125],
    }),
  ),
  name: Schema.String.annotate({
    description: "The person's name",
    jsonSchemaExamples: ['John Q. Public'],
  }),
  phone: Schema.String.annotate({
    description: "The person's phone number",
    jsonSchemaExamples: ['(111)222-3333'],
  }),
}).annotate({ description: 'Payload of signin object' })

export type Signin = Schema.Schema.Type<typeof SigninSchema>

export const SigninResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ description: 'Response when you successfully create a signin record' })

export type SigninResponse = Schema.Schema.Type<typeof SigninResponseSchema>

export const UserRecordSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The id of the user's record",
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's name", jsonSchemaExamples: ['John Doe'] }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Not used in this version of the API. For future use.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'A team member user record' })

export type UserRecord = Schema.Schema.Type<typeof UserRecordSchema>

export const SigninIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

export const TokenHeaderSecurityScheme = {
  description: 'Token to authorize requests.',
  in: 'header',
  name: 'token',
  type: 'apiKey',
}

export const ChangePasswordPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        old_password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The old (current) password',
            jsonSchemaExamples: ['hunter3'],
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new password',
            jsonSchemaExamples: ['hunter4'],
          }),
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
      schema: Schema.Struct({
        admin: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            jsonSchemaExamples: [true],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The email address of the user record you want to create',
            jsonSchemaExamples: ['user@example.com'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the user record you want to create',
            jsonSchemaExamples: ['Jane Doe'],
          }),
        ),
        read_only: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Not used in this version of the API. For future use.',
            jsonSchemaExamples: [false],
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
      schema: Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['aijaz@example.org'] }),
        ),
        password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter2'] })),
        source: Schema.optionalKey(Schema.Literals(['iOS', 'android', 'web'])),
      }),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        guid: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The password reset code',
            jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new password',
            jsonSchemaExamples: ['hunter3'],
          }),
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
      schema: Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The user whose password you want to reset',
            jsonSchemaExamples: ['user@example.com'],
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

export const postChangePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      old_password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The old (current) password',
          jsonSchemaExamples: ['hunter3'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new password',
          jsonSchemaExamples: ['hunter4'],
        }),
      ),
    }),
  ),
})

export const postLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['aijaz@example.org'] }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter2'] })),
      source: Schema.optionalKey(Schema.Literals(['iOS', 'android', 'web'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoginResponseSchema),
})

export const postLogoutHandler = defineHandler({})

export const postRequestPasswordResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The user whose password you want to reset',
          jsonSchemaExamples: ['user@example.com'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RequestPasswordResetResponseSchema),
})

export const postSigninHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SigninSchema),
  response: Schema.toStandardSchemaV1(SigninResponseSchema),
})

export const getSigninSigninIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SigninSchema),
})

export const putSigninSigninIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SigninSchema),
  response: Schema.toStandardSchemaV1(UserRecordSchema),
})

export const deleteSigninSigninIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
})

export const getSigninsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      less_than: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      return_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SigninSchema)),
})

export const postUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
          jsonSchemaExamples: [true],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email address of the user record you want to create',
          jsonSchemaExamples: ['user@example.com'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the user record you want to create',
          jsonSchemaExamples: ['Jane Doe'],
        }),
      ),
      read_only: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Not used in this version of the API. For future use.',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateUserResponseSchema),
})

export const getUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRecordSchema),
})

export const deleteUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserRecordSchema)),
})

export const postVerifyPasswordChangeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      guid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The password reset code',
          jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new password',
          jsonSchemaExamples: ['hunter3'],
        }),
      ),
    }),
  ),
})
