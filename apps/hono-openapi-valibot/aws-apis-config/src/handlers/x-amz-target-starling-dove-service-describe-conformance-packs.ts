import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConformancePacksResponseSchema,
  DescribeConformancePacksRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConformancePacksHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
  describeRoute({
    operationId: 'DescribeConformancePacks',
    description: 'Returns a list of one or more conformance packs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConformancePacksResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchConformancePackException',
        content: { 'application/json': { schema: resolver(NoSuchConformancePackExceptionSchema) } },
      },
      '481': {
        description: 'InvalidLimitException',
        content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('StarlingDoveService.DescribeConformancePacks'),
    }),
  ),
  validator('json', DescribeConformancePacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
