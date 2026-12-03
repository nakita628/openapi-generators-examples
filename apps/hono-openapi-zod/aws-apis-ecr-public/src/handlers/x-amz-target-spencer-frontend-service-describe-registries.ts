import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  DescribeRegistriesResponseSchema,
  DescribeRegistriesRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceDescribeRegistriesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
  describeRoute({
    operationId: 'DescribeRegistries',
    description: 'Returns details for a public registry.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeRegistriesResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
      },
      '482': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('SpencerFrontendService.DescribeRegistries'),
    }),
  ),
  validator('json', DescribeRegistriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
