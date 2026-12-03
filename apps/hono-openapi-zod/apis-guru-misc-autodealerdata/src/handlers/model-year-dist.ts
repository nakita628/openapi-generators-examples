import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, ModelYearDistRespSchema } from '../components'

export const modelYearDistHandler = new Hono().get(
  '/modelYearDist',
  describeRoute({
    description:
      'Market share of used vehicles over the last 45 days by model and year. All values are relative to vehicles of the same model.\nFor example: a percentOfMarket value of 25, year of 2017, and modelName of Camry means that 25% of used Camrys on the market \nin the given region over the last 45 days were from the 2017 model year.',
    operationId: 'getModelUsedDist_modelYearDist_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelYearDistRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Used market share of model year by model',
    tags: ['Sales Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      modelName: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
