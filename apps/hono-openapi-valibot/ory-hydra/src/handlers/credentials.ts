import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  CreateVerifiableCredentialRequestBodySchema,
  ErrorOAuth2Schema,
  VerifiableCredentialPrimingResponseSchema,
  VerifiableCredentialResponseSchema,
} from '../components'

export const credentialsHandler = new Hono().post(
  '/credentials',
  describeRoute({
    description:
      'This endpoint creates a verifiable credential that attests that the user\nauthenticated with the provided access token owns a certain public/private key\npair.\n\nMore information can be found at\nhttps://openid.net/specs/openid-connect-userinfo-vc-1_0.html.',
    operationId: 'createVerifiableCredential',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(VerifiableCredentialResponseSchema) } },
        description: 'verifiableCredentialResponse',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(VerifiableCredentialPrimingResponseSchema) },
        },
        description: 'verifiableCredentialPrimingResponse',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorOAuth2Schema) } },
        description: 'errorOAuth2',
      },
    },
    summary: 'Issues a Verifiable Credential',
    tags: ['oidc'],
  }),
  validator('json', CreateVerifiableCredentialRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
