import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDeploymentJobResponseSchema,
  DeploymentApplicationConfigSchema,
  DeploymentTimeoutSchema,
  PercentageSchema,
  S3ObjectSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createDeploymentJobRouter = t.router({
  postCreateDeploymentJob: t.procedure
    .input(
      type({
        'deploymentConfig?': type({
          'concurrentDeploymentPercentage?': type(PercentageSchema).and(
            type('unknown').describe(
              'The percentage of robots receiving the deployment at the same time.',
            ),
          ),
          'failureThresholdPercentage?': type(PercentageSchema).and(
            type('unknown').describe(
              'The percentage of deployments that need to fail before stopping deployment.',
            ),
          ),
          'robotDeploymentTimeoutInSeconds?': type(DeploymentTimeoutSchema).and(
            type('unknown').describe(
              'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
            ),
          ),
          'downloadConditionFile?': type(S3ObjectSchema).and(
            type('unknown').describe('The download condition file.'),
          ),
        }).describe('Information about a deployment configuration.'),
        clientRequestToken: type('string')
          .and(/[a-zA-Z0-9_\-=]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        fleet: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the fleet to deploy.'),
        deploymentApplicationConfigs: type(type(DeploymentApplicationConfigSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The deployment application configuration.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A map that contains tag keys and tag values that are attached to the deployment job.',
        ),
      }),
    )
    .output(CreateDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
