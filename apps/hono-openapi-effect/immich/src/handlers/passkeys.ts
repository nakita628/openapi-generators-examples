import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LoginResponseDtoSchema,
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyAuthenticationOptionsDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyRegistrationOptionsDtoSchema,
  PasskeyResponseDtoSchema,
  PasskeyUpdateDtoSchema,
} from '../components'

export const passkeysHandler = new Hono()
  .get(
    '/passkeys',
    describeRoute({
      description: 'Search the passkeys of the current user.',
      operationId: 'searchPasskeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PasskeyResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search passkeys',
      tags: ['Passkeys'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/authentication/finish',
    describeRoute({
      description: 'Verify the response from the authenticator and receive a session token.',
      operationId: 'finishAuthentication',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Finish passkey authentication',
      tags: ['Passkeys'],
    }),
    validator('json', Schema.toStandardSchemaV1(PasskeyAuthenticationFinishDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/authentication/start',
    describeRoute({
      description: 'Generate the options used by the browser to sign in with a passkey.',
      operationId: 'startAuthentication',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasskeyAuthenticationOptionsDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Start passkey authentication',
      tags: ['Passkeys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/registration/finish',
    describeRoute({
      description:
        'Verify the response from the authenticator and save the new passkey for the current user.',
      operationId: 'finishRegistration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasskeyResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Finish passkey registration',
      tags: ['Passkeys'],
    }),
    validator('json', Schema.toStandardSchemaV1(PasskeyRegistrationFinishDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/registration/start',
    describeRoute({
      description:
        'Generate the options used by the browser to create a new passkey for the current user.',
      operationId: 'startRegistration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasskeyRegistrationOptionsDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Start passkey registration',
      tags: ['Passkeys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/passkeys/:id',
    describeRoute({
      description: 'Retrieve a passkey by its ID. The current user must own this passkey.',
      operationId: 'getPasskey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasskeyResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a passkey',
      tags: ['Passkeys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/passkeys/:id',
    describeRoute({
      description: 'Delete a passkey by its ID. The current user must own this passkey.',
      operationId: 'deletePasskey',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a passkey',
      tags: ['Passkeys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/passkeys/:id',
    describeRoute({
      description:
        'Update the name of a passkey by its ID. The current user must own this passkey.',
      operationId: 'updatePasskey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasskeyResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a passkey',
      tags: ['Passkeys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PasskeyUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
