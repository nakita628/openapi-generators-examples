import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.ListTableMetadata'),
    }),
  ),
  validator('json', ListTableMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
