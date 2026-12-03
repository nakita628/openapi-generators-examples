import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteRemediationExceptionsResponseSchema,
  DeleteRemediationExceptionsRequestSchema,
  NoSuchRemediationExceptionExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
  describeRoute({
    operationId: 'DeleteRemediationExceptions',
    description:
      '<p>Deletes one or more remediation exceptions mentioned in the resource keys.</p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteRemediationExceptionsResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchRemediationExceptionException',
        content: {
          'application/json': { schema: resolver(NoSuchRemediationExceptionExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteRemediationExceptions'),
    }),
  ),
  validator('json', DeleteRemediationExceptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
