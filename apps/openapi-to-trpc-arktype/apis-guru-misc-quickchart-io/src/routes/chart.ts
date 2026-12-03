import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
    .input(
      type({
        'chart?': 'string',
        'width?': 'number.integer',
        'height?': 'number.integer',
        'format?': 'string',
        'backgroundColor?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(
      type({
        'backgroundColor?': type('string').describe('The background color of the chart.'),
        'chart?': type({}).describe('The chart configuration in JSON format.'),
        'format?': type('string').describe(
          "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
        ),
        'height?': type('number.integer').describe('The height of the chart in pixels.'),
        'width?': type('number.integer').describe('The width of the chart in pixels.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
