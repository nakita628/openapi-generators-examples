import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  DeleteLoggingConfigurationResponseSchema,
  DeleteLoggingConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729DeleteLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
  describeRoute({
    operationId: 'DeleteLoggingConfiguration',
    description: 'Deletes the <a>LoggingConfiguration</a> from the specified web ACL.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteLoggingConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '482': {
        description: 'WAFOptimisticLockException',
        content: { 'application/json': { schema: resolver(WAFOptimisticLockExceptionSchema) } },
      },
      '483': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSWAF_20190729.DeleteLoggingConfiguration'),
    }),
  ),
  validator('json', DeleteLoggingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
