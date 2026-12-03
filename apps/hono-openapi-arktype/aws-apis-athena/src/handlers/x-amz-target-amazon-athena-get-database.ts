import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetDatabaseOutputSchema,
  GetDatabaseInputSchema,
  MetadataExceptionSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetDatabase',
  describeRoute({
    operationId: 'GetDatabase',
    description: 'Returns a database object for the specified database and data catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDatabaseOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.GetDatabase'",
    }),
  ),
  validator('json', GetDatabaseInputSchema),
  (c) => { throw new Error('Not implemented') },
)
