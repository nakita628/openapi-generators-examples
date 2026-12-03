import { Elysia } from 'elysia'
import {
  DefaultErrorResponseEntitySchema,
  HrefSchema,
  IdealAuthLinkRequestSchema,
  IdealAuthLinkResponseSchema,
  IdealAuthenticateRequestSchema,
  IdealAuthenticateResponseSchema,
  InvalidFieldSchema,
  ProfileRegistrationRequestSchema,
  ProfileRegistrationResponseSchema,
} from '../../components/schemas'
import { IdealModel } from './model'

export const ideal = new Elysia()
  .model({
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Href: HrefSchema,
    IdealAuthLinkRequest: IdealAuthLinkRequestSchema,
    IdealAuthLinkResponse: IdealAuthLinkResponseSchema,
    IdealAuthenticateRequest: IdealAuthenticateRequestSchema,
    IdealAuthenticateResponse: IdealAuthenticateResponseSchema,
    InvalidField: InvalidFieldSchema,
    ProfileRegistrationRequest: ProfileRegistrationRequestSchema,
    ProfileRegistrationResponse: ProfileRegistrationResponseSchema,
  })
  .post('/ideal/profile/auth-link', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdealAuthLinkRequest',
    response: {
      200: 'IdealAuthLinkResponse',
      400: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['iDEAL profiles'],
      summary: 'Manage an iDEAL profile',
      description:
        'Manage an already registered iDEAL profile. Generates a redirection URL to manage the iDEAL profile linked to the account holder from the request.',
      operationId: 'post-ideal-profile-auth-link',
    },
  })
  .post('/ideal/profile/authenticate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdealAuthenticateRequest',
    response: {
      200: 'IdealAuthenticateResponse',
      400: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['iDEAL profiles'],
      summary: 'Authenticate iDEAL profile',
      description:
        'Generates an redirection URL to finish the authentication flow when requested by iDEAL. Before calling this endpoint, make sure that your user has completed multi-factor authentication.',
      operationId: 'post-ideal-profile-authenticate',
    },
  })
  .post('/ideal/profile/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProfileRegistrationRequest',
    response: {
      200: 'ProfileRegistrationResponse',
      400: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['iDEAL profiles'],
      summary: 'Register an iDEAL profile',
      description:
        'Register a new iDEAL profile. The profile is linked to the account holder and payment instruments included in the request. The user must be redirected to the URL in the response to finish their IDEAL profile registration.',
      operationId: 'post-ideal-profile-register',
    },
  })
