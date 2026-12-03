import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  ListTableMetadataOutputSchema,
  ListTableMetadataInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
  describeRoute({
    operationId: 'ListTableMetadata',
    description: 'Lists the metadata for the tables in the specified data catalog database.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTableMetadataOutputSchema) } },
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
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonAthena.ListTableMetadata'),
    }),
  ),
  validator('json', ListTableMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
