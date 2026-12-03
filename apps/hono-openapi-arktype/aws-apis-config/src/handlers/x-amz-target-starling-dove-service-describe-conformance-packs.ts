import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'StarlingDoveService.DescribeConformancePacks'",
    }),
  ),
  validator('json', DescribeConformancePacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
