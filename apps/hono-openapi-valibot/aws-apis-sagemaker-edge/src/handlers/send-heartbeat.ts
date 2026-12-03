import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      AgentMetrics: v.optional(
        v.pipe(
          v.array(EdgeMetricSchema),
          v.description(
            'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          ),
        ),
      ),
      Models: v.optional(
        v.pipe(
          v.array(ModelSchema),
          v.description('Returns a list of models deployed on the the device.'),
        ),
      ),
      AgentVersion: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9\ \_\.]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Returns the version of the agent.'),
      ),
      DeviceName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The unique name of the device.'),
      ),
      DeviceFleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the fleet that the device belongs to.'),
      ),
      DeploymentResult: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DeploymentName: v.intersect([
                EntityNameSchema,
                v.pipe(v.any(), v.description('The name and unique ID of the deployment.')),
              ]),
              DeploymentStatus: v.intersect([
                EntityNameSchema,
                v.pipe(v.any(), v.description('Returns the bucket error code.')),
              ]),
              DeploymentStatusMessage: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('Returns the detailed error message.')),
              ]),
              DeploymentStartTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description('The timestamp of when the deployment was started on the agent.'),
                ),
              ]),
              DeploymentEndTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                  ),
                ),
              ]),
              DeploymentModels: v.intersect([
                DeploymentModelsSchema,
                v.pipe(v.any(), v.description('Returns a list of models deployed on the agent.')),
              ]),
            }),
          ),
          v.description(
            'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
