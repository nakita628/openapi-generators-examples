import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateClusterResponseSchema,
  CreateClusterRequestSchema,
  ClusterAlreadyExistsFaultSchema,
  InvalidClusterStateFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  SubnetGroupNotFoundFaultSchema,
  InvalidParameterGroupStateFaultSchema,
  ParameterGroupNotFoundFaultSchema,
  ClusterQuotaForCustomerExceededFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  TagQuotaPerResourceExceededSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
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

export const xAmzTargetAmazonDaxv3CreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
  describeRoute({
    operationId: 'CreateCluster',
    description:
      'Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateClusterResponseSchema)) },
        },
      },
      '480': {
        description: 'ClusterAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)),
          },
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
        description: 'SubnetGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SubnetGroupNotFoundFaultSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterGroupStateFaultSchema)),
          },
        },
      },
      '485': {
        description: 'ParameterGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterGroupNotFoundFaultSchema)),
          },
        },
      },
      '486': {
        description: 'ClusterQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '487': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
          },
        },
      },
      '488': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidVPCNetworkStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
          },
        },
      },
      '490': {
        description: 'TagQuotaPerResourceExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
          },
        },
      },
      '491': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.CreateCluster'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
