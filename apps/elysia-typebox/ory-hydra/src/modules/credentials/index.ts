import { Elysia } from 'elysia'
import {
  CreateVerifiableCredentialRequestBodySchema,
  VerifiableCredentialProofSchema,
  ErrorOAuth2Schema,
  VerifiableCredentialPrimingResponseSchema,
  VerifiableCredentialResponseSchema,
} from '../../components/schemas'
import { CredentialsModel } from './model'

export const credentials = new Elysia()
  .model({
    CreateVerifiableCredentialRequestBody: CreateVerifiableCredentialRequestBodySchema,
    VerifiableCredentialProof: VerifiableCredentialProofSchema,
    ErrorOAuth2: ErrorOAuth2Schema,
    VerifiableCredentialPrimingResponse: VerifiableCredentialPrimingResponseSchema,
    VerifiableCredentialResponse: VerifiableCredentialResponseSchema,
  })
  .post('/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerifiableCredentialRequestBody',
    response: {
      200: 'VerifiableCredentialResponse',
      400: 'VerifiableCredentialPrimingResponse',
      default: 'ErrorOAuth2',
    },
    detail: {
      tags: ['oidc'],
      summary: 'Issues a Verifiable Credential',
      description:
        'This endpoint creates a verifiable credential that attests that the user\nauthenticated with the provided access token owns a certain public/private key\npair.\n\nMore information can be found at\nhttps://openid.net/specs/openid-connect-userinfo-vc-1_0.html.',
      operationId: 'createVerifiableCredential',
    },
  })
