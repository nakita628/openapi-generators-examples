import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  describeRoute({
    description:
      'Identify outliers (single and repetitive spikes, seasonality, masked outliers, trend and level jumps, amongst other topics) and use for cleansing of the history stream prior to forecast claculation. Depending on math model used, this approach often improves results dramatically, as it removes disturbances.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.array(TimeSeriesOutliersResponseSchema)) },
          'text/json': { schema: resolver(z.array(TimeSeriesOutliersResponseSchema)) },
          'text/plain': { schema: resolver(z.array(TimeSeriesOutliersResponseSchema)) },
        },
        description: 'Success',
      },
    },
    summary: 'Get outlier',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
  }),
  validator('header', z.object({ token: z.string().exactOptional() })),
  validator('json', OutliersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
