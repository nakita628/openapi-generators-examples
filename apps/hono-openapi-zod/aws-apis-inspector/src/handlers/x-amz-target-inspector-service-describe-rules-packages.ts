import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('InspectorService.DescribeRulesPackages'),
    }),
  ),
  validator('json', DescribeRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
