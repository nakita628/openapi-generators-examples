import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserIdSchema,
  ResetUserPasswordResponseResponse,
  DeleteUserTotpResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  NotFoundUserTotpDeleteResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, firstTimeReset: Schema.Literals(['0', '1']) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
