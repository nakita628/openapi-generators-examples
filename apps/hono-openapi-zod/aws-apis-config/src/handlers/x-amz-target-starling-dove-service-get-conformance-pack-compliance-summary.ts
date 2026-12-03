import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetConformancePackComplianceSummaryResponseSchema,
  GetConformancePackComplianceSummaryRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    describeRoute({
      operationId: 'GetConformancePackComplianceSummary',
      description:
        'Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetConformancePackComplianceSummaryResponseSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchConformancePackException',
          content: {
            'application/json': { schema: resolver(NoSuchConformancePackExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('StarlingDoveService.GetConformancePackComplianceSummary'),
      }),
    ),
    validator('json', GetConformancePackComplianceSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
