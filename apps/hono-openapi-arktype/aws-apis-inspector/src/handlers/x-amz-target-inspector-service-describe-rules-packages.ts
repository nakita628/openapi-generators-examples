import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeRulesPackagesResponseSchema,
  DescribeRulesPackagesRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
  describeRoute({
    operationId: 'DescribeRulesPackages',
    description:
      'Describes the rules packages that are specified by the ARNs of the rules packages.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeRulesPackagesResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': "'InspectorService.DescribeRulesPackages'",
    }),
  ),
  validator('json', DescribeRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
