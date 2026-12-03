import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  DescribeRepositoriesResponseSchema,
  DescribeRepositoriesRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceDescribeRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
  describeRoute({
    operationId: 'DescribeRepositories',
    description: 'Describes repositories that are in a public registry.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeRepositoriesResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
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
      'x-amz-target': "'SpencerFrontendService.DescribeRepositories'",
    }),
  ),
  validator('json', DescribeRepositoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
