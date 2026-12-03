import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  ListDatabasesOutputSchema,
  ListDatabasesInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListDatabases',
  describeRoute({
    operationId: 'ListDatabases',
    description: 'Lists the databases in the specified data catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDatabasesOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'MetadataException',
        content: { 'application/json': { schema: resolver(MetadataExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.ListDatabases'",
    }),
  ),
  validator('json', ListDatabasesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
