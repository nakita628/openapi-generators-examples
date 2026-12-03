import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateClusterResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
          },
        },
      },
      '482': {
        description: 'InsufficientClusterCapacityFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
          },
        },
      },
      '483': {
        description: 'SubnetGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupNotFoundFaultSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterGroupStateFaultSchema)),
          },
        },
      },
      '485': {
        description: 'ParameterGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterGroupNotFoundFaultSchema)),
          },
        },
      },
      '486': {
        description: 'ClusterQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '487': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
          },
        },
      },
      '488': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidVPCNetworkStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
          },
        },
      },
      '490': {
        description: 'TagQuotaPerResourceExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
          },
        },
      },
      '491': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonDAXV3.CreateCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
