import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IncompatibleParametersErrorSchema,
  InvalidApiKeyErrorSchema,
  JsonResponseBaseSchema,
  MissingArgumentErrorSchema,
  RateLimitedErrorSchema,
  RealmDeactivatedErrorSchema,
  UserDeactivatedErrorSchema,
  UserNotAuthorizedErrorSchema,
} from '../../components/schemas'
import { RestErrorHandlingModel } from './model'

export const restErrorHandling = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IncompatibleParametersError: IncompatibleParametersErrorSchema,
    InvalidApiKeyError: InvalidApiKeyErrorSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    MissingArgumentError: MissingArgumentErrorSchema,
    RateLimitedError: RateLimitedErrorSchema,
    RealmDeactivatedError: RealmDeactivatedErrorSchema,
    UserDeactivatedError: UserDeactivatedErrorSchema,
    UserNotAuthorizedError: UserNotAuthorizedErrorSchema,
  })
  .post('/rest-error-handling', () => { throw new Error('Not implemented') }, {
    response: {
      400: RestErrorHandlingModel.restErrorHandlingResponse400,
      401: RestErrorHandlingModel.restErrorHandlingResponse401,
      429: RestErrorHandlingModel.restErrorHandlingResponse429,
    },
    detail: {
      tags: ['real_time_events'],
      summary: 'Error handling',
      description: 'Common error to many endpoints\n',
      operationId: 'rest-error-handling',
    },
  })
