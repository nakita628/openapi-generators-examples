import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreateUserResponseSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    guid: z
      .string()
      .meta({
        description: "The user's password reset code",
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      })
      .exactOptional(),
  })
  .meta({ description: "The object that's returned when a user record is created." })

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Login Failed'] })
      .exactOptional(),
  })
  .meta({ description: 'Invalid token' })

export type InvalidToken = z.infer<typeof InvalidTokenSchema>

export const KeyFailureSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Key Failures'] })
      .exactOptional(),
  })
  .meta({ description: 'Key Failure' })

export type KeyFailure = z.infer<typeof KeyFailureSchema>

export const LoginResponseSchema = z
  .object({
    admin: z
      .boolean()
      .meta({ description: 'True if this user is an admin. False otherwise', examples: [false] })
      .exactOptional(),
    login_id: z
      .int()
      .meta({ description: 'The login id for this user', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "This user's name", examples: ['Firstname Lastname'] })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'True if this user has permissions to write to the database. False otherwise',
        examples: [false],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The API key that will be used to authenticate the user.',
        examples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of successful login' })

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    guid: z
      .string()
      .meta({
        description: 'The password reset code',
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      })
      .exactOptional(),
  })
  .meta({ description: 'This object contains the password reset code for the user' })

export type RequestPasswordResetResponse = z.infer<typeof RequestPasswordResetResponseSchema>

export const SigninSchema = z
  .object({
    dt: z
      .number()
      .meta({
        description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
        examples: [1593409124.23],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The person's email", examples: ['jqp@example.com'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The record id', examples: [125] })
      .exactOptional(),
    name: z.string().meta({ description: "The person's name", examples: ['John Q. Public'] }),
    phone: z
      .string()
      .meta({ description: "The person's phone number", examples: ['(111)222-3333'] }),
  })
  .meta({ description: 'Payload of signin object' })

export type Signin = z.infer<typeof SigninSchema>

export const SigninResponseSchema = z
  .object({
    result: z
      .int()
      .min(1)
      .max(1)
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'Response when you successfully create a signin record' })

export type SigninResponse = z.infer<typeof SigninResponseSchema>

export const UserRecordSchema = z
  .object({
    admin: z
      .boolean()
      .meta({
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        examples: [true],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: "The id of the user's record", examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The user's name", examples: ['John Doe'] })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'Not used in this version of the API. For future use.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A team member user record' })

export type UserRecord = z.infer<typeof UserRecordSchema>

export const SigninIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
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
      schema: z.object({
        old_password: z
          .string()
          .meta({ description: 'The old (current) password', examples: ['hunter3'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter4'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Change Password Payload',
  required: true,
}
export const CreateUserPayloadRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        admin: z
          .boolean()
          .meta({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Create User Payload',
  required: true,
}
export const LoginPayloadRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        email: z
          .string()
          .meta({ examples: ['aijaz@example.org'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['hunter2'] })
          .exactOptional(),
        source: z.enum(['iOS', 'android', 'web']).exactOptional(),
      }),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        guid: z
          .string()
          .meta({
            description: 'The password reset code',
            examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter3'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Password Reset Payload',
  required: true,
}
export const RequestPasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        email: z
          .string()
          .meta({
            description: 'The user whose password you want to reset',
            examples: ['user@example.com'],
          })
          .exactOptional(),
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
  json: z.object({
    old_password: z
      .string()
      .meta({ description: 'The old (current) password', examples: ['hunter3'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The new password', examples: ['hunter4'] })
      .exactOptional(),
  }),
})

export const postLoginHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({ examples: ['aijaz@example.org'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: ['hunter2'] })
      .exactOptional(),
    source: z.enum(['iOS', 'android', 'web']).exactOptional(),
  }),
  response: LoginResponseSchema,
})

export const postLogoutHandler = defineHandler({})

export const postRequestPasswordResetHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({
        description: 'The user whose password you want to reset',
        examples: ['user@example.com'],
      })
      .exactOptional(),
  }),
  response: RequestPasswordResetResponseSchema,
})

export const postSigninHandler = defineHandler({
  json: SigninSchema,
  response: SigninResponseSchema,
})

export const getSigninSigninIdHandler = defineHandler({
  param: z.object({
    signinId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  response: SigninSchema,
})

export const putSigninSigninIdHandler = defineHandler({
  param: z.object({
    signinId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  json: SigninSchema,
  response: UserRecordSchema,
})

export const deleteSigninSigninIdHandler = defineHandler({
  param: z.object({
    signinId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
})

export const getSigninsHandler = defineHandler({
  query: z.object({
    less_than: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    return_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(SigninSchema),
})

export const postUserHandler = defineHandler({
  json: z.object({
    admin: z
      .boolean()
      .meta({
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        examples: [true],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email address of the user record you want to create',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the user record you want to create',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'Not used in this version of the API. For future use.',
        examples: [false],
      })
      .exactOptional(),
  }),
  response: CreateUserResponseSchema,
})

export const getUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  response: UserRecordSchema,
})

export const deleteUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
})

export const getUsersHandler = defineHandler({ response: z.array(UserRecordSchema) })

export const postVerifyPasswordChangeHandler = defineHandler({
  json: z.object({
    guid: z
      .string()
      .meta({
        description: 'The password reset code',
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The new password', examples: ['hunter3'] })
      .exactOptional(),
  }),
})
