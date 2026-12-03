import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeRemediationExceptionsResponseSchema,
  DescribeRemediationExceptionsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
  describeRoute({
    operationId: 'DescribeRemediationExceptions',
    description:
      '<p>Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. </p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> <p>When you specify the limit and the next token, you receive a paginated response. </p> <p>Limit and next token are not applicable if you request resources in batch. It is only applicable, when you request all resources.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeRemediationExceptionsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.DescribeRemediationExceptions'",
    }),
  ),
  validator('json', DescribeRemediationExceptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
