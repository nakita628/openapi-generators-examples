import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetDataCatalogOutputSchema,
  GetDataCatalogInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
  describeRoute({
    operationId: 'GetDataCatalog',
    description: 'Returns the specified data catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDataCatalogOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.GetDataCatalog'",
    }),
  ),
  validator('json', GetDataCatalogInputSchema),
  (c) => { throw new Error('Not implemented') },
)
