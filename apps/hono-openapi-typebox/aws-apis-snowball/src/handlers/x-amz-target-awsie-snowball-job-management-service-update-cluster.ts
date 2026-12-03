import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
  UpdateClusterResultSchema,
  UpdateClusterRequestSchema,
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

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
  describeRoute({
    operationId: 'UpdateCluster',
    description:
      "While a cluster's <code>ClusterState</code> value is in the <code>AwaitingQuorum</code> state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateClusterResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidJobStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'KMSRequestFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSRequestFailedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInputCombinationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'Ec2RequestFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Ec2RequestFailedExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSIESnowballJobManagementService.UpdateCluster'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
