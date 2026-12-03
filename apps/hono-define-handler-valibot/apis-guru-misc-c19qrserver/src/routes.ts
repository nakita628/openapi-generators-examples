import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description("The user's email address"),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      guid: v.pipe(
        v.string(),
        v.description("The user's password reset code"),
        v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
      ),
    }),
  ),
  v.description("The object that's returned when a user record is created."),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Login Failed'] })) })),
  v.description('Invalid token'),
)

export type InvalidToken = v.InferOutput<typeof InvalidTokenSchema>

export const KeyFailureSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Key Failures'] })) })),
  v.description('Key Failure'),
)

export type KeyFailure = v.InferOutput<typeof KeyFailureSchema>

export const LoginResponseSchema = v.pipe(
  v.partial(
    v.object({
      admin: v.pipe(
        v.boolean(),
        v.description('True if this user is an admin. False otherwise'),
        v.metadata({ examples: [false] }),
      ),
      login_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The login id for this user'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("This user's name"),
        v.metadata({ examples: ['Firstname Lastname'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description(
          'True if this user has permissions to write to the database. False otherwise',
        ),
        v.metadata({ examples: [false] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('The API key that will be used to authenticate the user.'),
        v.metadata({ examples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'] }),
      ),
    }),
  ),
  v.description('Payload of successful login'),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description("The user's email address"),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      guid: v.pipe(
        v.string(),
        v.description('The password reset code'),
        v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
      ),
    }),
  ),
  v.description('This object contains the password reset code for the user'),
)

export type RequestPasswordResetResponse = v.InferOutput<typeof RequestPasswordResetResponseSchema>

export const SigninSchema = v.pipe(
  v.object({
    dt: v.optional(
      v.pipe(
        v.number(),
        v.description('The original scan time in number of seconds since 1/1/1970 (GMT)'),
        v.metadata({ examples: [1593409124.23] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description("The person's email"),
        v.metadata({ examples: ['jqp@example.com'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The record id'),
        v.metadata({ examples: [125] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description("The person's name"),
      v.metadata({ examples: ['John Q. Public'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The person's phone number"),
      v.metadata({ examples: ['(111)222-3333'] }),
    ),
  }),
  v.description('Payload of signin object'),
)

export type Signin = v.InferOutput<typeof SigninSchema>

export const SigninResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1)),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('Response when you successfully create a signin record'),
)

export type SigninResponse = v.InferOutput<typeof SigninResponseSchema>

export const UserRecordSchema = v.pipe(
  v.partial(
    v.object({
      admin: v.pipe(
        v.boolean(),
        v.description(
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(
        v.string(),
        v.description("The user's email address"),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The id of the user's record"),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The user's name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description('Not used in this version of the API. For future use.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('A team member user record'),
)

export type UserRecord = v.InferOutput<typeof UserRecordSchema>

export const SigninIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const TokenHeaderSecurityScheme = {
  description: 'Token to authorize requests.',
  in: 'header',
  name: 'token',
  type: 'apiKey',
}

export const ChangePasswordPayloadRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          old_password: v.pipe(
            v.string(),
            v.description('The old (current) password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter4'] }),
          ),
        }),
      ),
    },
  },
  description: 'Change Password Payload',
  required: true,
}
export const CreateUserPayloadRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          admin: v.pipe(
            v.boolean(),
            v.description(
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email address of the user record you want to create'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the user record you want to create'),
            v.metadata({ examples: ['Jane Doe'] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description('Not used in this version of the API. For future use.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    },
  },
  description: 'Create User Payload',
  required: true,
}
export const LoginPayloadRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
          source: v.picklist(['iOS', 'android', 'web']),
        }),
      ),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          guid: v.pipe(
            v.string(),
            v.description('The password reset code'),
            v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
        }),
      ),
    },
  },
  description: 'Password Reset Payload',
  required: true,
}
export const RequestPasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The user whose password you want to reset'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
        }),
      ),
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
  json: v.partial(
    v.object({
      old_password: v.pipe(
        v.string(),
        v.description('The old (current) password'),
        v.metadata({ examples: ['hunter3'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('The new password'),
        v.metadata({ examples: ['hunter4'] }),
      ),
    }),
  ),
})

export const postLoginHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
      source: v.picklist(['iOS', 'android', 'web']),
    }),
  ),
  response: LoginResponseSchema,
})

export const postLogoutHandler = defineHandler({})

export const postRequestPasswordResetHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The user whose password you want to reset'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    }),
  ),
  response: RequestPasswordResetResponseSchema,
})

export const postSigninHandler = defineHandler({
  json: SigninSchema,
  response: SigninResponseSchema,
})

export const getSigninSigninIdHandler = defineHandler({
  param: v.object({
    signinId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: SigninSchema,
})

export const putSigninSigninIdHandler = defineHandler({
  param: v.object({
    signinId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: SigninSchema,
  response: UserRecordSchema,
})

export const deleteSigninSigninIdHandler = defineHandler({
  param: v.object({
    signinId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSigninsHandler = defineHandler({
  query: v.object({
    less_than: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    return_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(SigninSchema),
})

export const postUserHandler = defineHandler({
  json: v.partial(
    v.object({
      admin: v.pipe(
        v.boolean(),
        v.description(
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email address of the user record you want to create'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the user record you want to create'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description('Not used in this version of the API. For future use.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  response: CreateUserResponseSchema,
})

export const getUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: UserRecordSchema,
})

export const deleteUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getUsersHandler = defineHandler({ response: v.array(UserRecordSchema) })

export const postVerifyPasswordChangeHandler = defineHandler({
  json: v.partial(
    v.object({
      guid: v.pipe(
        v.string(),
        v.description('The password reset code'),
        v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('The new password'),
        v.metadata({ examples: ['hunter3'] }),
      ),
    }),
  ),
})
