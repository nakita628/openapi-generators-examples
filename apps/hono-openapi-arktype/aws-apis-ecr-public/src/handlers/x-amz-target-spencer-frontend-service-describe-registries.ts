import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'SpencerFrontendService.DescribeRegistries'",
    }),
  ),
  validator('json', DescribeRegistriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
