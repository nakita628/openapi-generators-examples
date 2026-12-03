import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DimensionFilterListSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  SNSConfigurationSchema,
  UpdateAlertResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateAlertRouter = t.router({
  postUpdateAlert: t.procedure
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to update.'),
        'AlertDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the alert.'),
        'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        ),
        'Action?': type({
          'SNSConfiguration?': type(SNSConfigurationSchema).and(
            type('unknown').describe('A configuration for an Amazon SNS channel.'),
          ),
          'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
            type('unknown').describe('A configuration for an AWS Lambda channel.'),
          ),
        }).describe(
          'A configuration that specifies the action to perform when anomalies are detected.',
        ),
        'AlertFilters?': type({
          'MetricList?': type(MetricNameListSchema).and(
            type('unknown').describe('The list of measures that you want to get alerts for.'),
          ),
          'DimensionFilterList?': type(DimensionFilterListSchema).and(
            type('unknown').describe(
              'The list of DimensionFilter objects that are used for dimension-based filtering.',
            ),
          ),
        }).describe('The configuration of the alert filters.'),
      }),
    )
    .output(UpdateAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
