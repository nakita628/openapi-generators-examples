import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.GetDataCatalog'),
    }),
  ),
  validator('json', GetDataCatalogInputSchema),
  (c) => { throw new Error('Not implemented') },
)
