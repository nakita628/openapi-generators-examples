import { Elysia } from 'elysia'
import {
  BooleanSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  SetDefaultPermissionVersionResponseSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { SetdefaultpermissionversionModel } from './model'

export const setdefaultpermissionversion = new Elysia()
  .model({
    Boolean: BooleanSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SetDefaultPermissionVersionResponse: SetDefaultPermissionVersionResponseSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/setdefaultpermissionversion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SetdefaultpermissionversionModel.SetDefaultPermissionVersionHeaders,
    body: SetdefaultpermissionversionModel.SetDefaultPermissionVersionBody,
    response: {
      200: 'SetDefaultPermissionVersionResponse',
      480: 'InvalidParameterException',
      481: 'MalformedArnException',
      482: 'ServerInternalException',
      483: 'ServiceUnavailableException',
      484: 'UnknownResourceException',
      485: 'InvalidClientTokenException',
      486: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        'Designates the specified version number as the default version for the specified customer managed permission. New resource shares automatically use this new default permission. Existing resource shares continue to use their original permission version, but you can use <a>ReplacePermissionAssociations</a> to update them.',
      operationId: 'SetDefaultPermissionVersion',
    },
  })
