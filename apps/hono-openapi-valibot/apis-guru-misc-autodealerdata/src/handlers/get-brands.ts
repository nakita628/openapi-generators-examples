import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BrandRespSchema, HTTPValidationErrorSchema } from '../components'

export const getBrandsHandler = new Hono().get(
  '/getBrands',
  describeRoute({
    description:
      'Get vehicle brand names. \n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    operationId: 'getBrandNames_getBrands_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BrandRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Get a list of brand names',
    tags: ['Static Data', 'Starter Plan Or Greater'],
  }),
  validator('query', v.object({ jwt: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
