import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeploymentModelsSchema,
  EdgeMetricSchema,
  EntityNameSchema,
  ModelSchema,
  StringSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const SendHeartbeatRouter = t.router({
  postSendHeartbeat: t.procedure
    .input(
      type({
        'AgentMetrics?': type(EdgeMetricSchema)
          .array()
          .describe(
            'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          ),
        'Models?': type(ModelSchema)
          .array()
          .describe('Returns a list of models deployed on the the device.'),
        AgentVersion: type('string')
          .and(/[a-zA-Z0-9\ \_\.]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Returns the version of the agent.'),
        DeviceName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The unique name of the device.'),
        DeviceFleetName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the fleet that the device belongs to.'),
        'DeploymentResult?': type({
          'DeploymentName?': type(EntityNameSchema).and(
            type('unknown').describe('The name and unique ID of the deployment.'),
          ),
          'DeploymentStatus?': type(EntityNameSchema).and(
            type('unknown').describe('Returns the bucket error code.'),
          ),
          'DeploymentStatusMessage?': type(StringSchema).and(
            type('unknown').describe('Returns the detailed error message.'),
          ),
          'DeploymentStartTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The timestamp of when the deployment was started on the agent.',
            ),
          ),
          'DeploymentEndTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The timestamp of when the deployment was ended, and the agent got the deployment results.',
            ),
          ),
          'DeploymentModels?': type(DeploymentModelsSchema).and(
            type('unknown').describe('Returns a list of models deployed on the agent.'),
          ),
        }).describe(
          'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
