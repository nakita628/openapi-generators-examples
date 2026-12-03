import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  GetComplianceDetailsByResourceResponseSchema,
  GetComplianceDetailsByResourceRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
  describeRoute({
    operationId: 'GetComplianceDetailsByResource',
    description:
      'Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetComplianceDetailsByResourceResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.GetComplianceDetailsByResource'",
    }),
  ),
  validator('json', GetComplianceDetailsByResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
