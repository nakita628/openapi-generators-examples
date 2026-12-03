import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DeleteRemediationExceptions'),
    }),
  ),
  validator('json', DeleteRemediationExceptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
