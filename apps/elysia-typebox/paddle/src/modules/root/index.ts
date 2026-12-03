import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  RootApiSchema,
  RootAuthTypeSchema,
  RootCallerSchema,
  RootCallerAccountSchema,
  RootContextSchema,
  RootEnvironmentSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    RootApi: RootApiSchema,
    RootAuthType: RootAuthTypeSchema,
    RootCaller: RootCallerSchema,
    RootCallerAccount: RootCallerAccountSchema,
    RootContext: RootContextSchema,
    RootEnvironment: RootEnvironmentSchema,
  })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: RootModel.getApiRootResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['API root'],
      summary: 'Get API root',
      description:
        "Returns information about the Paddle API and the caller making the request, including their account and permissions.\n\nAuthentication is optional. A request with no credentials still succeeds, with `caller.auth_type` and `caller.account` set to `null` and an empty `caller.permissions`. A request with an API key that isn't valid returns a `403` error, like any other operation. To check that an API key works, make sure `caller.account` isn't `null`.",
      operationId: 'get-api-root',
    },
  })
