import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LoginResponseDtoSchema,
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyAuthenticationOptionsDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyRegistrationOptionsDtoSchema,
  PasskeyResponseDtoSchema,
  PasskeyUpdateDtoSchema,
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
              schema: resolver(toStandardSchemaV1(Type.Array(PasskeyResponseDtoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
            }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LoginResponseDtoSchema)) },
          },
          description: '',
        },
      },
      summary: 'Finish passkey authentication',
      tags: ['Passkeys'],
    }),
    validator('json', toStandardSchemaV1(PasskeyAuthenticationFinishDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(PasskeyAuthenticationOptionsDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PasskeyResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Finish passkey registration',
      tags: ['Passkeys'],
    }),
    validator('json', toStandardSchemaV1(PasskeyRegistrationFinishDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(PasskeyRegistrationOptionsDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PasskeyResponseDtoSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PasskeyResponseDtoSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PasskeyUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
