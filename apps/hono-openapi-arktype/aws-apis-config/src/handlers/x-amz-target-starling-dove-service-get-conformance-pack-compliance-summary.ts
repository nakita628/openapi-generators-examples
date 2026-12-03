import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'x-amz-target': "'StarlingDoveService.GetConformancePackComplianceSummary'",
      }),
    ),
    validator('json', GetConformancePackComplianceSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
