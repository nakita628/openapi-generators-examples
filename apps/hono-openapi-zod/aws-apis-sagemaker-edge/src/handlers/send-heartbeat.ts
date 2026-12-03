import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceExceptionSchema,
  EdgeMetricSchema,
  ModelSchema,
  EntityNameSchema,
  StringSchema,
  TimestampSchema,
  DeploymentModelsSchema,
} from '../components'

export const sendHeartbeatHandler = new Hono().post(
  '/SendHeartbeat',
  describeRoute({
    operationId: 'SendHeartbeat',
    description: 'Use to get the current status of devices registered on SageMaker Edge Manager.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      AgentMetrics: z
        .array(EdgeMetricSchema)
        .meta({
          description:
            'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
        })
        .exactOptional(),
      Models: z
        .array(ModelSchema)
        .meta({ description: 'Returns a list of models deployed on the the device.' })
        .exactOptional(),
      AgentVersion: z
        .string()
        .regex(/[a-zA-Z0-9\ \_\.]+/)
        .min(1)
        .max(64)
        .meta({ description: 'Returns the version of the agent.' }),
      DeviceName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The unique name of the device.' }),
      DeviceFleetName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the fleet that the device belongs to.' }),
      DeploymentResult: z
        .object({
          DeploymentName: z
            .intersection(
              EntityNameSchema,
              z.any().meta({ description: 'The name and unique ID of the deployment.' }),
            )
            .exactOptional(),
          DeploymentStatus: z
            .intersection(
              EntityNameSchema,
              z.any().meta({ description: 'Returns the bucket error code.' }),
            )
            .exactOptional(),
          DeploymentStatusMessage: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'Returns the detailed error message.' }),
            )
            .exactOptional(),
          DeploymentStartTime: z
            .intersection(
              TimestampSchema,
              z
                .any()
                .meta({
                  description: 'The timestamp of when the deployment was started on the agent.',
                }),
            )
            .exactOptional(),
          DeploymentEndTime: z
            .intersection(
              TimestampSchema,
              z
                .any()
                .meta({
                  description:
                    'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                }),
            )
            .exactOptional(),
          DeploymentModels: z
            .intersection(
              DeploymentModelsSchema,
              z.any().meta({ description: 'Returns a list of models deployed on the agent.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
