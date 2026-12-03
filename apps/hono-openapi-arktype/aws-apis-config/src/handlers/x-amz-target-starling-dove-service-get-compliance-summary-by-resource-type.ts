import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  GetComplianceSummaryByResourceTypeResponseSchema,
  GetComplianceSummaryByResourceTypeRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    describeRoute({
      operationId: 'GetComplianceSummaryByResourceType',
      description:
        'Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetComplianceSummaryByResourceTypeResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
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
        'x-amz-target': "'StarlingDoveService.GetComplianceSummaryByResourceType'",
      }),
    ),
    validator('json', GetComplianceSummaryByResourceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
