import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidResourceExceptionSchema,
  ListAPIKeysResponseSchema,
  ListAPIKeysRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729ListApiKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
  describeRoute({
    operationId: 'ListAPIKeys',
    description: "Retrieves a list of the API keys that you've defined for the specified scope. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAPIKeysResponseSchema) } },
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
      'x-amz-target': z.literal('AWSWAF_20190729.ListAPIKeys'),
    }),
  ),
  validator('json', ListAPIKeysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
