import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceExceptionSchema,
  EdgeMetricSchema,
  ModelSchema,
  EntityNameSchema,
  StringSchema,
  TimestampSchema,
  DeploymentModelsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sendHeartbeatHandler = new Hono().post(
  '/SendHeartbeat',
  describeRoute({
    operationId: 'SendHeartbeat',
    description: 'Use to get the current status of devices registered on SageMaker Edge Manager.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        AgentMetrics: Type.Optional(
          Type.Array(EdgeMetricSchema, {
            description:
              'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          }),
        ),
        Models: Type.Optional(
          Type.Array(ModelSchema, {
            description: 'Returns a list of models deployed on the the device.',
          }),
        ),
        AgentVersion: Type.String({
          pattern: '[a-zA-Z0-9\\ \\_\\.]+',
          minLength: 1,
          maxLength: 64,
          description: 'Returns the version of the agent.',
        }),
        DeviceName: Type.String({
          pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description: 'The unique name of the device.',
        }),
        DeviceFleetName: Type.String({
          pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description: 'The name of the fleet that the device belongs to.',
        }),
        DeploymentResult: Type.Optional(
          Type.Object(
            {
              DeploymentName: Type.Optional(
                Type.Intersect([
                  EntityNameSchema,
                  Type.Any({ description: 'The name and unique ID of the deployment.' }),
                ]),
              ),
              DeploymentStatus: Type.Optional(
                Type.Intersect([
                  EntityNameSchema,
                  Type.Any({ description: 'Returns the bucket error code.' }),
                ]),
              ),
              DeploymentStatusMessage: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'Returns the detailed error message.' }),
                ]),
              ),
              DeploymentStartTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description: 'The timestamp of when the deployment was started on the agent.',
                  }),
                ]),
              ),
              DeploymentEndTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description:
                      'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                  }),
                ]),
              ),
              DeploymentModels: Type.Optional(
                Type.Intersect([
                  DeploymentModelsSchema,
                  Type.Any({ description: 'Returns a list of models deployed on the agent.' }),
                ]),
              ),
            },
            {
              description:
                'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
