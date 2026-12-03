import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.GetDecryptedAPIKey'),
    }),
  ),
  validator('json', GetDecryptedAPIKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
