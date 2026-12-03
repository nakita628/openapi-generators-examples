import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidClusterStateFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  IncreaseReplicationFactorResponseSchema,
  IncreaseReplicationFactorRequestSchema,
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

export const xAmzTargetAmazonDaxv3IncreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
  describeRoute({
    operationId: 'IncreaseReplicationFactor',
    description: 'Adds one or more nodes to a DAX cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncreaseReplicationFactorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
        },
      },
      '481': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)),
          },
        },
      },
      '482': {
        description: 'InsufficientClusterCapacityFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidVPCNetworkStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
          },
        },
      },
      '484': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
          },
        },
      },
      '485': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.IncreaseReplicationFactor'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(IncreaseReplicationFactorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
