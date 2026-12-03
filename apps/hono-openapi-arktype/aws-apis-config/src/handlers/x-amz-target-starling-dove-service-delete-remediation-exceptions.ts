import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteRemediationExceptions'",
    }),
  ),
  validator('json', DeleteRemediationExceptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
