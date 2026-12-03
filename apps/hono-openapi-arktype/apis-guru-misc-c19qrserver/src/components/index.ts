import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CreateUserResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe("The user's password reset code"),
})
  .describe("The object that's returned when a user record is created.")
  .configure({ ref: 'createUserResponse' })

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const InvalidTokenSchema = type({ 'message?': 'string' })
  .describe('Invalid token')
  .configure({ ref: 'invalidToken' })

export type InvalidToken = typeof InvalidTokenSchema.infer

export const KeyFailureSchema = type({ 'message?': 'string' })
  .describe('Key Failure')
  .configure({ ref: 'keyFailure' })

export type KeyFailure = typeof KeyFailureSchema.infer

export const LoginResponseSchema = type({
  'admin?': type('boolean').describe('True if this user is an admin. False otherwise'),
  'login_id?': type('number.integer').describe('The login id for this user'),
  'name?': type('string').describe("This user's name"),
  'read_only?': type('boolean').describe(
    'True if this user has permissions to write to the database. False otherwise',
  ),
  'token?': type('string').describe('The API key that will be used to authenticate the user.'),
})
  .describe('Payload of successful login')
  .configure({ ref: 'loginResponse' })

export type LoginResponse = typeof LoginResponseSchema.infer

export const RequestPasswordResetResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe('The password reset code'),
})
  .describe('This object contains the password reset code for the user')
  .configure({ ref: 'requestPasswordResetResponse' })

export type RequestPasswordResetResponse = typeof RequestPasswordResetResponseSchema.infer

export const SigninSchema = type({
  'dt?': type('number').describe(
    'The original scan time in number of seconds since 1/1/1970 (GMT)',
  ),
  'email?': type('string').describe("The person's email"),
  'id?': type('number.integer').describe('The record id'),
  name: type('string').describe("The person's name"),
  phone: type('string').describe("The person's phone number"),
})
  .describe('Payload of signin object')
  .configure({ ref: 'signin' })

export type Signin = typeof SigninSchema.infer

export const SigninResponseSchema = type({ 'result?': 'number.integer >= 1 & number.integer <= 1' })
  .describe('Response when you successfully create a signin record')
  .configure({ ref: 'signinResponse' })

export type SigninResponse = typeof SigninResponseSchema.infer

export const UserRecordSchema = type({
  'admin?': type('boolean').describe(
    'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
  ),
  'email?': type('string').describe("The user's email address"),
  'id?': type('number.integer').describe("The id of the user's record"),
  'name?': type('string').describe("The user's name"),
  'read_only?': type('boolean').describe('Not used in this version of the API. For future use.'),
})
  .describe('A team member user record')
  .configure({ ref: 'userRecord' })

export type UserRecord = typeof UserRecordSchema.infer

export const SigninIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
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
      schema: resolver(
        type({
          'old_password?': type('string').describe('The old (current) password'),
          'password?': type('string').describe('The new password'),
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
      schema: resolver(
        type({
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
      ),
    },
  },
  description: 'Create User Payload',
  required: true,
}
export const LoginPayloadRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'email?': 'string', 'password?': 'string', 'source?': "'iOS' | 'android' | 'web'" }),
      ),
    },
  },
  description: 'The login payload',
  required: true,
}
export const PasswordResetPayloadRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'guid?': type('string').describe('The password reset code'),
          'password?': type('string').describe('The new password'),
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
      schema: resolver(
        type({ 'email?': type('string').describe('The user whose password you want to reset') }),
      ),
    },
  },
  description: 'Request Password Reset Payload',
  required: true,
}
export const SigninPayloadRequestBody = {
  content: { 'application/json': { schema: resolver(SigninSchema) } },
}

export const KeyFailureResponse = {
  content: { 'application/json': { schema: resolver(KeyFailureSchema) } },
  description: 'Key Failure',
}
export const SigninResponseResponse = {
  content: { 'application/json': { schema: resolver(SigninResponseSchema) } },
  description: "The response that's sent when you successfully create a signin",
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
  description: 'Unauthorized',
}
