import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  UpdateDataCatalogOutputSchema,
  UpdateDataCatalogInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdateDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
  describeRoute({
    operationId: 'UpdateDataCatalog',
    description: 'Updates the data catalog that has the specified name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDataCatalogOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.UpdateDataCatalog'",
    }),
  ),
  validator('json', UpdateDataCatalogInputSchema),
  (c) => { throw new Error('Not implemented') },
)
