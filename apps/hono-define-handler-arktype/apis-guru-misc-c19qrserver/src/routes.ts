import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreateUserResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe("The user's password reset code"),
}).describe("The object that's returned when a user record is created.")

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const InvalidTokenSchema = type({ 'message?': 'string' }).describe('Invalid token')

export type InvalidToken = typeof InvalidTokenSchema.infer

export const KeyFailureSchema = type({ 'message?': 'string' }).describe('Key Failure')

export type KeyFailure = typeof KeyFailureSchema.infer

export const LoginResponseSchema = type({
  'admin?': type('boolean').describe('True if this user is an admin. False otherwise'),
  'login_id?': type('number.integer').describe('The login id for this user'),
  'name?': type('string').describe("This user's name"),
  'read_only?': type('boolean').describe(
    'True if this user has permissions to write to the database. False otherwise',
  ),
  'token?': type('string').describe('The API key that will be used to authenticate the user.'),
}).describe('Payload of successful login')

export type LoginResponse = typeof LoginResponseSchema.infer

export const RequestPasswordResetResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe('The password reset code'),
}).describe('This object contains the password reset code for the user')

export type RequestPasswordResetResponse = typeof RequestPasswordResetResponseSchema.infer

export const SigninSchema = type({
  'dt?': type('number').describe(
    'The original scan time in number of seconds since 1/1/1970 (GMT)',
  ),
  'email?': type('string').describe("The person's email"),
  'id?': type('number.integer').describe('The record id'),
  name: type('string').describe("The person's name"),
  phone: type('string').describe("The person's phone number"),
}).describe('Payload of signin object')

export type Signin = typeof SigninSchema.infer

export const SigninResponseSchema = type({
  'result?': 'number.integer >= 1 & number.integer <= 1',
}).describe('Response when you successfully create a signin record')

export type SigninResponse = typeof SigninResponseSchema.infer

export const UserRecordSchema = type({
  'admin?': type('boolean').describe(
    'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
  ),
  'email?': type('string').describe("The user's email address"),
  'id?': type('number.integer').describe("The id of the user's record"),
  'name?': type('string').describe("The user's name"),
  'read_only?': type('boolean').describe('Not used in this version of the API. For future use.'),
}).describe('A team member user record')

export type UserRecord = typeof UserRecordSchema.infer

export const SigninIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const TokenHeaderSecurityScheme = {
  description: 'Token to authorize requests.',
  in: 'header',
  name: 'token',
  type: 'apiKey',
}

export const ChangePasswordPayloadRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'old_password?': type('string').describe('The old (current) password'),
        'password?': type('string').describe('The new password'),
      }),
    },
  },
  description: 'Change Password Payload',
  required: true,
}
export const CreateUserPayloadRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'admin?': type('boolean').describe(
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        ),
        'email?': type('string').describe(
          'The email address of the user record you want to create',
        ),
        'name?': type('string').describe('The name of the user record you want to create'),
        'read_only?': type('boolean').describe(
          'Not used in this version of the API. For future use.',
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
      schema: type({
        'email?': 'string',
        'password?': 'string',
        'source?': "'iOS' | 'android' | 'web'",
      }),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'guid?': type('string').describe('The password reset code'),
        'password?': type('string').describe('The new password'),
      }),
    },
  },
  description: 'Password Reset Payload',
  required: true,
}
export const RequestPasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'email?': type('string').describe('The user whose password you want to reset'),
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
  json: {
    '~standard': type({
      'old_password?': type('string').describe('The old (current) password'),
      'password?': type('string').describe('The new password'),
    })['~standard'],
  },
})

export const postLoginHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string',
      'password?': 'string',
      'source?': "'iOS' | 'android' | 'web'",
    })['~standard'],
  },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const postLogoutHandler = defineHandler({})

export const postRequestPasswordResetHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': type('string').describe('The user whose password you want to reset'),
    })['~standard'],
  },
  response: { '~standard': RequestPasswordResetResponseSchema['~standard'] },
})

export const postSigninHandler = defineHandler({
  json: { '~standard': SigninSchema['~standard'] },
  response: { '~standard': SigninResponseSchema['~standard'] },
})

export const getSigninSigninIdHandler = defineHandler({
  param: {
    '~standard': type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SigninSchema['~standard'] },
})

export const putSigninSigninIdHandler = defineHandler({
  param: {
    '~standard': type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SigninSchema['~standard'] },
  response: { '~standard': UserRecordSchema['~standard'] },
})

export const deleteSigninSigninIdHandler = defineHandler({
  param: {
    '~standard': type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getSigninsHandler = defineHandler({
  query: {
    '~standard': type({
      'less_than?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'return_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type(SigninSchema).array()['~standard'] },
})

export const postUserHandler = defineHandler({
  json: {
    '~standard': type({
      'admin?': type('boolean').describe(
        'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      ),
      'email?': type('string').describe('The email address of the user record you want to create'),
      'name?': type('string').describe('The name of the user record you want to create'),
      'read_only?': type('boolean').describe(
        'Not used in this version of the API. For future use.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const getUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserRecordSchema['~standard'] },
})

export const deleteUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  response: { '~standard': type(UserRecordSchema).array()['~standard'] },
})

export const postVerifyPasswordChangeHandler = defineHandler({
  json: {
    '~standard': type({
      'guid?': type('string').describe('The password reset code'),
      'password?': type('string').describe('The new password'),
    })['~standard'],
  },
})
