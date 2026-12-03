import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidResourceExceptionSchema,
  GetDecryptedAPIKeyResponseSchema,
  GetDecryptedAPIKeyRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729GetDecryptedApiKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
  describeRoute({
    operationId: 'GetDecryptedAPIKey',
    description:
      'Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDecryptedAPIKeyResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
      '483': {
        description: 'WAFInvalidResourceException',
        content: { 'application/json': { schema: resolver(WAFInvalidResourceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetDecryptedAPIKey'",
    }),
  ),
  validator('json', GetDecryptedAPIKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
