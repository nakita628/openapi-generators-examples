import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConformancePackComplianceResponseSchema,
  DescribeConformancePackComplianceRequestSchema,
  NoSuchConfigRuleInConformancePackExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    describeRoute({
      operationId: 'DescribeConformancePackCompliance',
      description:
        '<p>Returns compliance details for each rule in that conformance pack.</p> <note> <p>You must provide exact rule names.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeConformancePackComplianceResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'NoSuchConfigRuleInConformancePackException',
          content: {
            'application/json': {
              schema: resolver(NoSuchConfigRuleInConformancePackExceptionSchema),
            },
          },
        },
        '484': {
          description: 'NoSuchConformancePackException',
          content: {
            'application/json': { schema: resolver(NoSuchConformancePackExceptionSchema) },
          },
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeConformancePackCompliance'),
      }),
    ),
    validator('json', DescribeConformancePackComplianceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
