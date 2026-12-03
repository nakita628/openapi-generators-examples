import { Elysia } from 'elysia'
import {
  AuthenticationSessionRequestSchema,
  AuthenticationSessionResponseSchema,
  DefaultErrorResponseEntitySchema,
  InvalidFieldSchema,
  PolicySchema,
  ProductTypeSchema,
  ResourceSchema,
  ResourceTypeSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    AuthenticationSessionRequest: AuthenticationSessionRequestSchema,
    AuthenticationSessionResponse: AuthenticationSessionResponseSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    InvalidField: InvalidFieldSchema,
    Policy: PolicySchema,
    ProductType: ProductTypeSchema,
    Resource: ResourceSchema,
    ResourceType: ResourceTypeSchema,
  })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticationSessionRequest',
    response: {
      200: 'AuthenticationSessionResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Session authentication'],
      summary: 'Create a session token',
      description:
        'Creates a session token that is required to integrate [components](https://docs.adyen.com/platforms/components-overview).\n\nThe response contains encrypted session data. The front end then uses the session data to make the required server-side calls for the component.\n\nTo create a token, you must meet specific requirements. These requirements vary depending on the type of component. For more information, see the documentation for [Onboarding](https://docs.adyen.com/platforms/onboard-users/components) and [Platform Experience](https://docs.adyen.com/platforms/build-user-dashboards) components.\n\n',
      operationId: 'post-sessions',
    },
  })
