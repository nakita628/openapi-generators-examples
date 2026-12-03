import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserIdSchema,
  ResetUserPasswordResponseResponse,
  DeleteUserTotpResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  NotFoundUserTotpDeleteResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    describeRoute({
      summary: 'Reset user password',
      operationId: 'resetUserPassword',
      tags: ['Users'],
      responses: {
        '200': ResetUserPasswordResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          firstTimeReset: Type.Union([Type.Literal('0'), Type.Literal('1')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    describeRoute({
      summary: 'Delete user TOTP',
      operationId: 'deleteUserTotp',
      tags: ['Users'],
      responses: {
        '200': DeleteUserTotpResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundUserTotpDeleteResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
