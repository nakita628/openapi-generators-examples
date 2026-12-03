import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListEngineVersionsOutputSchema,
  ListEngineVersionsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListEngineVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
  describeRoute({
    operationId: 'ListEngineVersions',
    description:
      'Returns a list of engine versions that are available to choose from, including the Auto option.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEngineVersionsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonAthena.ListEngineVersions'",
    }),
  ),
  validator('json', ListEngineVersionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
