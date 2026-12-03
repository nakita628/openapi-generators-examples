import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('StarlingDoveService.GetComplianceSummaryByResourceType'),
      }),
    ),
    validator('json', GetComplianceSummaryByResourceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
