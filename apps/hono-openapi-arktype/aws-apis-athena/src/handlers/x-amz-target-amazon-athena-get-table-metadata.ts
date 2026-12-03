import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  GetTableMetadataOutputSchema,
  GetTableMetadataInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
  describeRoute({
    operationId: 'GetTableMetadata',
    description: 'Returns table metadata for the specified catalog, database, and table.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTableMetadataOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.GetTableMetadata'",
    }),
  ),
  validator('json', GetTableMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
