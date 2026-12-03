import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  loginResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTokenResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changePasswordResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changePasswordResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changePasswordResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validatePasswordResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validatePasswordResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  sendResetPasswordEmailResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  sendResetPasswordEmailResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  sendResetPasswordEmailResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
