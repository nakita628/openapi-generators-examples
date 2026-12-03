import { Elysia } from 'elysia'
import {
  AccessTokenSchema,
  RegistrationRequestSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { RegisterModel } from './model'

export const register = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    RegistrationRequest: RegistrationRequestSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/register', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RegisterModel.registerQuery,
    body: 'RegistrationRequest',
    response: {
      200: RegisterModel.registerResponse200,
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['registration'],
      description:
        'Register a new user, creating them an account.\n\nRegistration, when successful, will return an array of access tokens so the user is\nimmediately signed in.\n\nIt returns Catalog and Commerce scoped tokens for both Account and Profile.\nThe Commerce ones are intended to allow the purchase of a subscription plan\nin the step after registration, without the user being prompted to enter\ntheir username and password again.\n\nAn email will also be sent with a link they need to click to confirm their\nemail address. This confirmation is done via the /verify-email endpoint.\n',
      operationId: 'register',
    },
  })
