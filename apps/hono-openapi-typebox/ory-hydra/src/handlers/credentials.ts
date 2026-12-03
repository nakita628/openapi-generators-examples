import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateVerifiableCredentialRequestBodySchema,
  ErrorOAuth2Schema,
  VerifiableCredentialPrimingResponseSchema,
  VerifiableCredentialResponseSchema,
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

export const credentialsHandler = new Hono().post(
  '/credentials',
  describeRoute({
    description:
      'This endpoint creates a verifiable credential that attests that the user\nauthenticated with the provided access token owns a certain public/private key\npair.\n\nMore information can be found at\nhttps://openid.net/specs/openid-connect-userinfo-vc-1_0.html.',
    operationId: 'createVerifiableCredential',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VerifiableCredentialResponseSchema)),
          },
        },
        description: 'verifiableCredentialResponse',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VerifiableCredentialPrimingResponseSchema)),
          },
        },
        description: 'verifiableCredentialPrimingResponse',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
        },
        description: 'errorOAuth2',
      },
    },
    summary: 'Issues a Verifiable Credential',
    tags: ['oidc'],
  }),
  validator('json', toStandardSchemaV1(CreateVerifiableCredentialRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
