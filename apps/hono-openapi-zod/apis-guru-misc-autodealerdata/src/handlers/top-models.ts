import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, TopModelRespSchema } from '../components'

export const topModelsHandler = new Hono().get(
  '/topModels',
  describeRoute({
    description:
      "Sales ranking of different models by region over the last 45 days. \nThe <strong>percentOfTopSales</strong> value is the percent of the top seller the model represents. \n\nFor example: a value of 80% means that model sold 8 vehicles for every 10 of the top model sold.\n\nThe other fields represent the model percent of X. The <strong>brandMarketShare</strong> field is that brand's market share of the region\nover the report's time interval.",
    operationId: 'getTopModels_topModels_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TopModelRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Top models in a given region',
    tags: ['Sales Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
