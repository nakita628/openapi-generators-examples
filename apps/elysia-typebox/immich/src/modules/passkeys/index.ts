import { Elysia, t } from 'elysia'
import {
  LoginResponseDtoSchema,
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyAuthenticationOptionsDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyRegistrationOptionsDtoSchema,
  PasskeyResponseDtoSchema,
  PasskeyUpdateDtoSchema,
} from '../../components/schemas'
import { PasskeysModel } from './model'

export const passkeys = new Elysia()
  .model({
    LoginResponseDto: LoginResponseDtoSchema,
    PasskeyAuthenticationFinishDto: PasskeyAuthenticationFinishDtoSchema,
    PasskeyAuthenticationOptionsDto: PasskeyAuthenticationOptionsDtoSchema,
    PasskeyRegistrationFinishDto: PasskeyRegistrationFinishDtoSchema,
    PasskeyRegistrationOptionsDto: PasskeyRegistrationOptionsDtoSchema,
    PasskeyResponseDto: PasskeyResponseDtoSchema,
    PasskeyUpdateDto: PasskeyUpdateDtoSchema,
  })
  .get('/passkeys', ({ query }) => { throw new Error('Not implemented') }, {
    query: PasskeysModel.searchPasskeysQuery,
    response: { 200: PasskeysModel.searchPasskeysResponse200 },
    detail: {
      tags: ['Passkeys'],
      summary: 'Search passkeys',
      description: 'Search the passkeys of the current user.',
      operationId: 'searchPasskeys',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/passkeys/authentication/finish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasskeyAuthenticationFinishDto',
    response: { 201: 'LoginResponseDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Finish passkey authentication',
      description: 'Verify the response from the authenticator and receive a session token.',
      operationId: 'finishAuthentication',
    },
  })
  .post('/passkeys/authentication/start', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PasskeyAuthenticationOptionsDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Start passkey authentication',
      description: 'Generate the options used by the browser to sign in with a passkey.',
      operationId: 'startAuthentication',
    },
  })
  .post('/passkeys/registration/finish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasskeyRegistrationFinishDto',
    response: { 201: 'PasskeyResponseDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Finish passkey registration',
      description:
        'Verify the response from the authenticator and save the new passkey for the current user.',
      operationId: 'finishRegistration',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/passkeys/registration/start', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PasskeyRegistrationOptionsDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Start passkey registration',
      description:
        'Generate the options used by the browser to create a new passkey for the current user.',
      operationId: 'startRegistration',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/passkeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PasskeysModel.getPasskeyParams,
    response: { 200: 'PasskeyResponseDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Retrieve a passkey',
      description: 'Retrieve a passkey by its ID. The current user must own this passkey.',
      operationId: 'getPasskey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/passkeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PasskeysModel.deletePasskeyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Passkeys'],
      summary: 'Delete a passkey',
      description: 'Delete a passkey by its ID. The current user must own this passkey.',
      operationId: 'deletePasskey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .patch('/passkeys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PasskeysModel.updatePasskeyParams,
    body: 'PasskeyUpdateDto',
    response: { 200: 'PasskeyResponseDto' },
    detail: {
      tags: ['Passkeys'],
      summary: 'Update a passkey',
      description:
        'Update the name of a passkey by its ID. The current user must own this passkey.',
      operationId: 'updatePasskey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
