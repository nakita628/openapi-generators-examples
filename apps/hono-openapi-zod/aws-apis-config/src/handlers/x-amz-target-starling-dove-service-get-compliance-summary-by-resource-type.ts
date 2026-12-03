import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('StarlingDoveService.GetComplianceSummaryByResourceType'),
      }),
    ),
    validator('json', GetComplianceSummaryByResourceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
