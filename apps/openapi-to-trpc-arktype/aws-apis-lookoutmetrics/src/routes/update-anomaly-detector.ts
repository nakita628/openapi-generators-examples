import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FrequencySchema, UpdateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateAnomalyDetectorRouter = t.router({
  postUpdateAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to update.'),
        'KmsKeyArn?': type('string')
          .and(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
        'AnomalyDetectorDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The updated detector description.'),
        'AnomalyDetectorConfig?': type({
          'AnomalyDetectorFrequency?': type(FrequencySchema).and(
            type('unknown').describe(
              'The frequency at which the detector analyzes its source data.',
            ),
          ),
        }).describe("Contains information about a detector's configuration."),
      }),
    )
    .output(UpdateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
